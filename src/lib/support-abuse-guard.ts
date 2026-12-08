import { createHash } from 'node:crypto';

const blocked = /(?:^|[^a-z0-9.-])(?:[a-z0-9-]+\.)*(?:drshare\.online|partagepro\.online)(?=$|[^a-z0-9.-]|\.(?:$|[^a-z0-9.-]))/i;
export function hasBlockedDomain(...values: string[]): boolean {
  return values.some(value => {
    const normalized = value.normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/[\u3002\uFF61]/g, '.');
    return blocked.test(normalized);
  });
}
export function validEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@<>;,\x00-\x1f\x7f]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(email);
}
// Instance-local defense in depth, not a distributed quota.
const buckets = new Map<string, { count: number; expires: number }>();
const MAX_BUCKETS = 5000;
export function takeQuota(scope: string, value: string, max: number, windowMs: number, now = Date.now()): boolean {
  const key = createHash('sha256').update(scope + '\0' + value).digest('hex');
  const current = buckets.get(key);
  if (current && current.expires > now) {
    if (current.count >= max) return false;
    current.count += 1;
    return true;
  }
  if (current) buckets.delete(key);
  if (buckets.size >= MAX_BUCKETS) {
    for (const [k, v] of buckets) if (v.expires <= now) buckets.delete(k);
    if (buckets.size >= MAX_BUCKETS) return false;
  }
  buckets.set(key, { count: 1, expires: now + windowMs });
  return true;
}
export async function readSupportBody(request: Request): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('BODY_INVALID');
  const max = 80 * 1024;
  if (Number(request.headers.get('content-length')) > max) throw new Error('BODY_TOO_LARGE');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('BODY_INVALID');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > max) { await reader.cancel(); throw new Error('BODY_TOO_LARGE'); }
      chunks.push(value);
    }
    const result: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!result || typeof result !== 'object' || Array.isArray(result)) throw new Error('BODY_INVALID');
    return result as Record<string, unknown>;
  } finally { reader.releaseLock(); }
}
export function validFields(body: Record<string, unknown>, limits: Record<string, number>): boolean {
  return Object.entries(limits).every(([key, max]) => typeof body[key] === 'string' && (body[key] as string).length <= max);
}
