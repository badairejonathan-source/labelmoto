import { getDepartmentByCode } from '@/app/lib/departments';

/** Interpréter uniquement des valeurs existantes, jamais écrire un pays/département en base. */
const aliases: Record<string, string> = {
  fr: 'france', fra: 'france', france: 'france',
  reunion: 'france', 'la reunion': 'france', guadeloupe: 'france',
  martinique: 'france', guyane: 'france', mayotte: 'france',
  es: 'espagne', esp: 'espagne', espagne: 'espagne', espana: 'espagne', spain: 'espagne',
  ch: 'suisse', che: 'suisse', suisse: 'suisse', schweiz: 'suisse',
  switzerland: 'suisse', svizzera: 'suisse',
  be: 'belgique', bel: 'belgique', belgique: 'belgique', belgium: 'belgique', belgie: 'belgique',
  it: 'italie', ita: 'italie', italie: 'italie', italia: 'italie', italy: 'italie',
  de: 'allemagne', deu: 'allemagne', allemagne: 'allemagne', deutschland: 'allemagne', germany: 'allemagne',
  lu: 'luxembourg', lux: 'luxembourg', luxembourg: 'luxembourg',
  mc: 'monaco', monaco: 'monaco', ad: 'andorre', andorre: 'andorre', andorra: 'andorre',
  gb: 'royaume-uni', uk: 'royaume-uni', 'royaume-uni': 'royaume-uni', 'united kingdom': 'royaume-uni',
  pt: 'portugal', portugal: 'portugal', nl: 'pays-bas', 'pays-bas': 'pays-bas', netherlands: 'pays-bas',
};
function normalize(raw: unknown): string {
  return String(raw ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .trim().toLowerCase();
}
type ProCountryData = { country?: unknown; address?: unknown; departement?: unknown };

function lookupCountry(value: unknown): string {
  const key = normalize(value);
  return Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : '';
}

function getExplicitCountries(pro: ProCountryData): [string, string] {
  const country = lookupCountry(pro.country);
  const parts = String(pro.address || '').split(',');
  // Uniquement un dernier segment explicite, jamais les premiers chiffres du CP.
  const addressCountry = parts.length > 1 ? lookupCountry(parts[parts.length - 1]) : '';
  return [country, addressCountry];
}

export function isFrenchSeoPro(pro: ProCountryData): boolean {
  const [country, addressCountry] = getExplicitCountries(pro);
  if ([country, addressCountry].some(c => c && c !== 'france')) return false;
  if (String(pro.departement || '').trim() === '00') return false;
  if (country === 'france' || addressCountry === 'france') return true;
  // Anciennes fiches : le département existant est une indication, pas une correction.
  if (normalize(pro.country)) return false;
  const dept = String(pro.departement || '').trim().toUpperCase();
  return Boolean(getDepartmentByCode(dept)) || dept === '20';
}

export function matchesForeignSeoCountry(pro: ProCountryData, target: string): boolean {
  const [country, addressCountry] = getExplicitCountries(pro);
  const expected = lookupCountry(target);
  if (!expected || expected === 'france') return false;
  if (country && addressCountry && country !== addressCountry) return false;
  return (country || addressCountry) === expected;
}

const isoCodes: Record<string, string> = {
  france: 'FR', espagne: 'ES', suisse: 'CH', belgique: 'BE', italie: 'IT',
  allemagne: 'DE', luxembourg: 'LU', monaco: 'MC', andorre: 'AD',
  'royaume-uni': 'GB', portugal: 'PT', 'pays-bas': 'NL',
};

/** Pas de FR par défaut pour un pays inconnu ou des informations contradictoires. */
export function getSeoCountryCode(pro: ProCountryData): string | undefined {
  const [country, addressCountry] = getExplicitCountries(pro);
  if (country && addressCountry && country !== addressCountry) return undefined;
  const key = country || addressCountry;
  if (key) return isoCodes[key];
  return isFrenchSeoPro(pro) ? 'FR' : undefined;
}
