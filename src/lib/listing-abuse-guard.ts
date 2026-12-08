import 'server-only';
import { hasBlockedDomain, takeQuota, validEmail } from '@/lib/support-abuse-guard';
import { matchesBlocklist, readBlocklist } from '@/lib/support-blocklist';

// Limite locale par instance, commune aux demandes pro et createur.
export async function checkListingAbuse(uid: string, email: string, data: object): Promise<string | null> {
  if (!uid || !validEmail(email)) return 'Votre session ou votre adresse e-mail est invalide.';
  const texts = Object.values(data).filter((value): value is string => typeof value === 'string');
  if (hasBlockedDomain(email, ...texts)) return 'Votre demande contient une adresse ou un lien non autorisé.';
  if (!takeQuota('listing-submissions-v1e', uid, 10, 60 * 60 * 1000)) {
    return 'Trop de demandes envoyées. Réessayez dans une heure.';
  }
  try {
    const entries = await readBlocklist();
    if (matchesBlocklist(entries, [email], texts)) return 'Votre demande contient une adresse ou un lien non autorisé.';
  } catch {
    return 'La vérification de sécurité est indisponible. Réessayez dans quelques instants.';
  }
  return null;
}
