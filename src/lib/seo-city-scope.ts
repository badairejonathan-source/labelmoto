import fs from 'fs';
import path from 'path';
import type { CityData } from '@/app/lib/cities';
import { getDepartmentByCode } from '@/app/lib/departments';
import { professionalMatchesCategory } from '@/app/lib/professional-categories';
import { isFrenchSeoPro, matchesForeignSeoCountry } from '@/app/lib/seo-country';
import type { SeoPro } from '@/lib/seo-pros';

export type CityCoordinates = { lat: number; lng: number };
let coordinates: Record<string, CityCoordinates> | undefined;

function validCoordinate(lat: unknown, lng: unknown): boolean {
  return typeof lat === 'number' && typeof lng === 'number' &&
    Number.isFinite(lat) && Number.isFinite(lng) &&
    Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
}

export function getCityCoordinates(slug: string): CityCoordinates | null {
  if (!coordinates) {
    const file = path.join(process.cwd(), 'src/app/lib/cities-coords.json');
    coordinates = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, CityCoordinates>;
  }
  const coord = coordinates[slug];
  return coord && validCoordinate(coord.lat, coord.lng) ? coord : null;
}

function distanceKm(a: CityCoordinates, pro: SeoPro): number {
  const lat = pro.latitude as number;
  const lng = pro.longitude as number;
  const rad = Math.PI / 180;
  const v = Math.sin((lat - a.lat) * rad / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(lat * rad) *
    Math.sin((lng - a.lng) * rad / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, v))));
}

function parisGarage(pro: SeoPro): boolean {
  const source = {
    title: pro.title, category: pro.category,
    appSection: pro.appSection, collection: 'concessions' as const,
  };
  if (professionalMatchesCategory(source, 'ateliers-mecaniciens') ||
      professionalMatchesCategory(source, 'concessionnaires-revendeurs')) return true;
  const normalize = (raw: unknown) => String(raw || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const cat = normalize(pro.category);
  const title = normalize(pro.title);
  const brands = Array.isArray(pro.brands) ? pro.brands.filter(Boolean) : [];
  return (cat === 'concession' && (brands.length > 0 || /(moto|scoot|2 roues|deux roues)/.test(title))) ||
    (cat === 'magasin' && /(moto|scoot)/.test(title)) ||
    (cat === 'atelier de mecanique automobile' && brands.length > 0 &&
      /(moto|scoot|harley|workshop|2 roues|deux roues)/.test(title));
}

/** Source unique pour villes et villes+marques. Pas de lecture Firestore. */
export function scopeCitySeoPros(
  city: CityData,
  allPros: SeoPro[],
  coord: CityCoordinates | null = getCityCoordinates(city.slug),
): SeoPro[] {
  let candidates = allPros.filter(pro =>
    validCoordinate(pro.latitude, pro.longitude) &&
    (city.foreignCountry ? matchesForeignSeoCountry(pro, city.foreignCountry) : (isFrenchSeoPro(pro) && Boolean(getDepartmentByCode(pro.departement)))) &&
    // Réunion : la rubrique existante présente les professionnels moto au sens large.
    (city.departement === '974' || pro.collection === 'concessions') &&
    (city.slug !== 'paris' || (pro.departement === '75' && parisGarage(pro)))
  );

  if (city.departement === '974') {
    candidates = candidates.filter(pro =>
      pro.departement === '974' && !/automobile/i.test(String(pro.category || '')));
    if (!coord) return [];
  }

  if (!coord) {
    // Jamais de repli sur le pseudo-département 00 pour une ville étrangère.
    if (city.foreignCountry) return [];
    return candidates.filter(pro => pro.departement === city.departement);
  }

  const distances = candidates.map(pro => ({ pro, km: distanceKm(coord, pro) }));
  if (city.slug === 'paris') {
    return distances.sort((a, b) => a.km - b.km).map(item => item.pro);
  }
  const radius = city.departement === '974' ? 10 : 25;
  let nearby = distances.filter(item => item.km <= radius);
  if (city.departement !== '974' && nearby.length < 5) {
    nearby = distances.filter(item => item.km <= 50);
  }
  return nearby.sort((a, b) => a.km - b.km).map(item => item.pro);
}
