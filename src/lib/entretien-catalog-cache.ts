import 'server-only';
import { unstable_cache } from 'next/cache';
import { getAdminFirestore } from '@/lib/firebase-admin';

export interface SheetModel {
  id: string;
  slug: string;
  label: string;
  displacementCc: number | null;
  category?: string;
}

export interface BrandGroup {
  name: string;
  models: SheetModel[];
}

async function loadCatalog(): Promise<BrandGroup[]> {
  try {
    const db = getAdminFirestore();
    const snap = await db.collection('motorcycle_sheets').where('status', '==', 'published').get();

    const brands: Record<string, SheetModel[]> = {};

    snap.docs.forEach(doc => {
      if (doc.id === 'cfmoto-800mt-touring-2025-plus') {
        return;
      }

      const d = doc.data();

      // Les brouillons ne doivent jamais apparaitre dans le catalogue public.
      if (d.status !== 'published') {
        return;
      }

      const brandName = d.brand || 'AUTRE';

      if (!brands[brandName]) {
        brands[brandName] = [];
      }

      const rawDisplacement =
        Number(d.technical_sheet?.displacement_cc);

      brands[brandName].push({
        id: doc.id,
        slug: typeof d.slug === 'string' && d.slug ? d.slug : doc.id,
        category: d.category || '',
        label:
          d.display_title ||
          d.model ||
          doc.id,
        displacementCc:
          Number.isFinite(rawDisplacement) &&
          rawDisplacement > 0
            ? rawDisplacement
            : null,
      });
    });

    return Object.entries(brands)
      .map(([name, models]) => ({
        name,

        // Petite cylindree en haut, gros moteur en bas.
        // Une fiche sans cylindree verifiee reste en fin de liste.
        models: models.sort((a, b) => {
          const aCc =
            a.displacementCc ??
            Number.POSITIVE_INFINITY;

          const bCc =
            b.displacementCc ??
            Number.POSITIVE_INFINITY;

          return (
            aCc - bCc ||
            a.label.localeCompare(
              b.label,
              'fr'
            )
          );
        }),
      }))
      .sort((a, b) =>
        a.name.localeCompare(
          b.name,
          'fr'
        )
      );
  } catch (err) {
    console.error('[entretien] getCatalog error:', err);
    throw err;
  }
}

// One shared data cache for the catalogue and individual sheets.
export const getEntretienCatalog = unstable_cache(
  loadCatalog,
  ['labelmoto-entretien-catalog-v1', process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '', process.env.FIRESTORE_EMULATOR_HOST || 'production'],
  { revalidate: 3600, tags: ['entretien-catalog'] }
);
