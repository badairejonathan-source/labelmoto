import 'server-only';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { validEmail } from '@/lib/support-abuse-guard';

export const fixedDomains = ['drshare.online', 'partagepro.online'];
export type BlockEntry = { kind: 'domain' | 'email'; value: string };
const TTL = 60_000;
let cache: { expires: number; entries: BlockEntry[] } | undefined;
let pending: Promise<BlockEntry[]> | undefined;
let generation = 0;
const normalize = (s: string) => s.normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/[\u3002\uFF61]/g, '.').trim().toLowerCase();
export function parseBlockEntry(kind: unknown, input: unknown): BlockEntry | null {
  if ((kind !== 'email' && kind !== 'domain') || typeof input !== 'string' || input.length > 254) return null;
  const value = normalize(input);
  if (kind === 'email') return validEmail(value) ? {kind,value} : null;
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value)) return null;
  if (fixedDomains.includes(value)) return null;
  return {kind,value};
}
const key = (e: BlockEntry) => e.kind + ':' + e.value;
function decode(data: unknown): BlockEntry[] {
  if (data === undefined) return [];
  if (!Array.isArray(data) || data.length > 100) throw Error('BLOCKLIST_INVALID');
  const entries = data.map(item => parseBlockEntry(item?.kind, item?.value));
  if (entries.some(item => !item)) throw Error('BLOCKLIST_INVALID');
  return entries as BlockEntry[];
}
function settingsRef() { return getAdminFirestore().collection('support_security').doc('blocklist'); }
export async function readBlocklist(fresh = false): Promise<BlockEntry[]> {
  if (fresh) return decode((await settingsRef().get()).data()?.entries);
  if (cache && cache.expires > Date.now()) return cache.entries;
  if (pending) return pending;
  const start = generation;
  const request = settingsRef().get().then(doc => {
    const entries = decode(doc.data()?.entries);
    if (start === generation) cache = { expires: Date.now() + TTL, entries };
    return entries;
  });
  pending = request;
  try { return await request; } finally { if (pending === request) pending = undefined; }
}
export async function changeBlocklist(action: 'add' | 'remove', entry: BlockEntry): Promise<BlockEntry[]> {
  const db = getAdminFirestore();
  const ref = db.collection('support_security').doc('blocklist');
  const entries = await db.runTransaction(async tx => {
    const current = decode((await tx.get(ref)).data()?.entries);
    const next = current.filter(item => key(item) !== key(entry));
    if (action === 'add') next.push(entry);
    if (next.length > 100) throw Error('BLOCKLIST_FULL');
    if (JSON.stringify(current) !== JSON.stringify(next)) tx.set(ref, {entries:next});
    return next;
  });
  generation++; pending = undefined;
  cache = {expires: Date.now() + TTL, entries};
  return entries;
}
export function matchesBlocklist(entries: BlockEntry[], emails: string[], texts: string[]): boolean {
  const normalizedEmails = emails.map(normalize);
  const normalizedTexts = [...emails, ...texts].map(normalize);
  return entries.some(entry => {
    if (entry.kind === 'email') return normalizedEmails.includes(entry.value);
    const escaped = entry.value.replace(/\./g, '\\.');
    const regex = new RegExp('(?:^|[^a-z0-9.-])(?:[a-z0-9-]+\\.)*' + escaped + '(?=$|[^a-z0-9.-]|\\.(?:$|[^a-z0-9.-]))', 'i');
    return normalizedTexts.some(text => regex.test(text));
  });
}
