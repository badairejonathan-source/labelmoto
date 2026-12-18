import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';

import { MetadataRoute } from 'next';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { getAllCitySlugs, FOREIGN_CITIES } from '@/app/lib/cities';
import { getAllDepartmentSlugs } from '@/app/lib/departments';
import { getAllBrandSlugs } from '@/app/lib/brands';
import { loadSeoPros } from '@/lib/seo-pros';
import { createSitemapContentCache } from '@/lib/seo-sitemap-cache';
import { getAllProfessionalCategorySlugs } from '@/app/lib/professional-categories';
import { COUNTRIES } from '@/app/lib/countries';
import { matchesForeignSeoCountry } from '@/app/lib/seo-country';
import { scopeCitySeoPros } from '@/lib/seo-city-scope';
import { BRAND_META } from '@/app/lib/entretien-brand-meta';

function validLastModified(raw: unknown): Date | undefined {
  if (!raw) return undefined;
  try {
    const d = typeof (raw as { toDate?: unknown }).toDate === 'function'
      ? (raw as { toDate: () => Date }).toDate()
      : raw instanceof Date ? raw : typeof raw === 'string' ? new Date(raw) : undefined;
    return d && Number.isFinite(d.getTime()) && d.getTime() <= Date.now() ? d : undefined;
  } catch { return undefined; }
}

// Sitemap dynamique : index distant frais, sans fallback obsolete.
export const dynamic = 'force-dynamic';

const loadCatalogueUrls = createSitemapContentCache(async (): Promise<{
  articleUrls: MetadataRoute.Sitemap;
  motoUrls: MetadataRoute.Sitemap;
}> => {
  const baseUrl = 'https://labelmoto.fr';
  const db = getAdminFirestore();
  // Deux requêtes existantes, coalescées par instance, cache 60 s.
  // Un échec ne doit jamais produire un sitemap incomplet en HTTP 200.
  const [articlesResult, motoResult] = await Promise.allSettled([
    db.collection('articles').get(),
    db.collection('motorcycle_sheets').where('status', '==', 'published').get(),
  ]);
  if (articlesResult.status === 'rejected') throw articlesResult.reason;
  if (motoResult.status === 'rejected') throw motoResult.reason;
  const articlesSnap = articlesResult.value;
  const motoSnap = motoResult.value;
  const articleUrls: MetadataRoute.Sitemap = articlesSnap.docs.map(doc => ({
    url: `${baseUrl}/info/${doc.id}`,
    lastModified: validLastModified(doc.data().updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  const motoUrls: MetadataRoute.Sitemap = motoSnap.docs.map(doc => {
    const data = doc.data();
    const slug = typeof data.slug === 'string' && data.slug ? data.slug : doc.id;
    return {
      url: `${baseUrl}/fiches/${slug}`,
      lastModified: validLastModified(data.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    };
  }).filter(entry => ![
    `${baseUrl}/fiches/suzuki-vstrom-650-2017-plus`,
    `${baseUrl}/fiches/cfmoto-800mt-touring-2025-plus`,
  ].includes(entry.url));
  return { articleUrls, motoUrls };
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://labelmoto.fr';

  const seoPros = await loadSeoPros({ fresh: true });

  const concessionUrls: MetadataRoute.Sitemap = seoPros
    .filter(pro => ['concessions', 'associations', 'relais'].includes(pro.collection))
    .map(pro => ({
      url: `${baseUrl}/concessions/${pro.slug || pro.id}`,
      lastModified: validLastModified(pro.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  const creatorUrls: MetadataRoute.Sitemap = Array.from(
    new Map(
      seoPros
        .filter(pro => pro.collection === 'creators')
        .map(pro => {
          const entry = {
            url: `${baseUrl}/creators/${pro.slug || pro.id}`,
            lastModified: validLastModified(pro.updatedAt),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
          };
          return [entry.url, entry] as const;
        })
    ).values()
  );

  const brandUrls: MetadataRoute.Sitemap = Array.from(
    new Set([...getAllBrandSlugs(), 'multimarque'])
  ).map(slug => ({
    url: `${baseUrl}/marque/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const { articleUrls, motoUrls } =
    process.env.NODE_ENV === 'production' && !process.env.FIRESTORE_EMULATOR_HOST
      ? await loadCatalogueUrls()
      : { articleUrls: [], motoUrls: [] };

  const staticPages: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/contact',
    '/legal',
    '/map',
    '/entretien',
    '/info',
    '/info/entretien-moto-10-verifications',
    '/selection',
    '/terms',
    '/privacy',
    '/accessibility',
    '/garage-moto',
    '/associations',
    '/relais-motards',
    '/metiers',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const cityUrls: MetadataRoute.Sitemap =
    [...getAllCitySlugs(), ...FOREIGN_CITIES.filter(city => scopeCitySeoPros(city, seoPros).length > 0).map(city => city.slug)].map(slug => ({
      url: `${baseUrl}/garages-moto/${slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  const deptUrls: MetadataRoute.Sitemap =
    getAllDepartmentSlugs().filter(slug => slug !== 'paris').map(slug => ({
      url:
        `${baseUrl}/garages-moto/departement/${slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  // Les routes sont issues des référentiels déjà utilisés par leurs pages.
  const directoryUrls: MetadataRoute.Sitemap = [
    ...getAllProfessionalCategorySlugs().map(slug => `${baseUrl}/metiers/${slug}`),
    ...COUNTRIES.filter(country => country.filterType !== 'departement' && seoPros.some(pro => ['concessions', 'associations', 'relais'].includes(pro.collection) && matchesForeignSeoCountry(pro, country.code))).map(country => `${baseUrl}/pros-moto/${country.slug}`),
    ...Object.keys(BRAND_META).map(slug => `${baseUrl}/entretien/${slug}`),
  ].map(url => ({ url, changeFrequency: 'weekly' as const, priority: 0.7 }));

  const entries = [
    ...directoryUrls,
    ...staticPages,
    ...cityUrls,
    ...deptUrls,
    ...concessionUrls,
    ...creatorUrls,
    ...brandUrls,
    ...articleUrls.filter(entry => entry.url !== `${baseUrl}/info/meilleur-scooter-125-comparatif` && !(SCOOTERS_2027_PUBLICATION && entry.url === `${baseUrl}/info/meilleur-scooter-125-2026-comparatif-complet`)),
    ...(SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV === 'production' && !process.env.FIRESTORE_EMULATOR_HOST ? [{
      url: `${baseUrl}/info/meilleur-scooter-125-comparatif`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }] : []),
    ...motoUrls,
  ];
  return Array.from(new Map(entries.map(entry => [entry.url, entry])).values());
}
