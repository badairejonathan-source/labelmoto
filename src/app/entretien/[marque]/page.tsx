import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { CITIES } from '@/app/lib/cities';

interface PageProps {
  params: Promise<{ marque: string }>;
}

import { BRAND_META } from '@/app/lib/entretien-brand-meta';

export async function generateStaticParams() {
  return Object.keys(BRAND_META).map(marque => ({ marque }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { marque } = await params;
  const meta = BRAND_META[marque];
  if (!meta) return { title: 'Page introuvable | LabelMoto' };
  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    alternates: { canonical: `https://labelmoto.fr/entretien/${marque}` },
    openGraph: {
      title: meta.metaTitle,
      description: meta.metaDescription,
      url: `https://labelmoto.fr/entretien/${marque}`,
      siteName: 'LabelMoto',
      locale: 'fr_FR',
      type: 'website',
    },
  };
}

/**
 * Extrait la puissance en chevaux depuis une fiche.
 * Retourne null si aucune valeur exploitable n'est trouvée.
 */
function extractHp(ts: any): number | null {
  if (!ts) return null;

  // 1. Champ numérique direct
  if (typeof ts.max_power_hp === 'number' && ts.max_power_hp > 0) {
    return ts.max_power_hp;
  }

  // 2. Conversion depuis les kW
  if (typeof ts.max_power_kw === 'number' && ts.max_power_kw > 0) {
    return ts.max_power_kw * 1.36;
  }

  // 3. Extraction depuis le texte, ex. "54,0 kW (73,4 ch) à 8 750 tr/min"
  //    ou "Puissance bridée : 35 kW (47,5 ch) / non bridée : 70 kW (95 ch)"
  //    On retient la valeur la plus élevée (version pleine puissance).
  const txt = typeof ts.power === 'string' ? ts.power : '';
  if (txt) {
    const hpMatches = [...txt.matchAll(/(\d+[,.]?\d*)\s*ch/gi)];
    if (hpMatches.length) {
      const values = hpMatches.map(m => parseFloat(m[1].replace(',', '.')));
      const max = Math.max(...values);
      if (!isNaN(max) && max > 0) return max;
    }
    const kwMatches = [...txt.matchAll(/(\d+[,.]?\d*)\s*kW/gi)];
    if (kwMatches.length) {
      const values = kwMatches.map(m => parseFloat(m[1].replace(',', '.')));
      const max = Math.max(...values);
      if (!isNaN(max) && max > 0) return max * 1.36;
    }
  }

  return null;
}

async function getFiches(brandFirestoreValue: string) {
  try {
    const db = getAdminFirestore();
    const snap = await db.collection('motorcycle_sheets')
      .where('brand', '==', brandFirestoreValue)
      .get();

    return snap.docs
      .filter(
        doc =>
          doc.data()?.status === 'published'
      )
      .map(doc => {
      const d = doc.data();
      return {
        id: doc.id,
        label: d.display_title || d.model || doc.id,
        category: d.category || '',
        hp: extractHp(d.technical_sheet),
      };
    }).sort((a, b) => {
      // Puissance croissante ; les fiches sans puissance passent en dernier
      if (a.hp !== null && b.hp !== null) {
        if (a.hp !== b.hp) return a.hp - b.hp;
        return a.label.localeCompare(b.label, 'fr');
      }
      if (a.hp !== null) return -1;
      if (b.hp !== null) return 1;
      return a.label.localeCompare(b.label, 'fr');
    });
  } catch (err) {
    console.error('[entretien/marque]', err);
    return [];
  }
}

const jsonLd = (meta: typeof BRAND_META[string], fiches: { id: string; label: string }[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: meta.h1,
      description: meta.metaDescription,
      url: `https://labelmoto.fr/entretien/${meta.name.toLowerCase()}`,
    },
    {
      '@type': 'FAQPage',
      mainEntity: meta.faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
});

export default async function EntretienMarquePage({ params }: PageProps) {
  const { marque } = await params;
  const meta = BRAND_META[marque];
  if (!meta) notFound();

  const fiches = await getFiches(meta.firestoreValue);
  const hondaSections = marque === 'honda'
    ? [
        { title: 'Motos', models: fiches.filter(fiche => !/scooter/i.test(fiche.category)) },
        { title: 'Scooters', models: fiches.filter(fiche => /scooter/i.test(fiche.category)) },
      ].filter(section => section.models.length > 0)
    : [{ title: '', models: fiches }];

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(meta, fiches)) }} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-brand/5 to-brand/10 border-b">
        <div className="max-w-5xl mx-auto px-4 py-10 md:py-14">
          <nav className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-brand">Accueil</Link>
            <span>›</span>
            <Link href="/entretien" className="hover:text-brand">Entretien</Link>
            <span>›</span>
            <span className="text-foreground">{meta.name}</span>
          </nav>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-foreground mb-3">
            {meta.h1}
          </h1>
          <div className="flex gap-4 flex-wrap mt-4">
            <div className="bg-white rounded-full px-4 py-2 shadow-sm border text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              📅 Révision tous les <span className="text-brand">{meta.intervalle}</span>
            </div>
            <div className="bg-white rounded-full px-4 py-2 shadow-sm border text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              💶 Budget <span className="text-brand">{meta.cout}</span>
            </div>
            <div className="bg-white rounded-full px-4 py-2 shadow-sm border text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              📋 <span className="text-brand">{fiches.length} modèles</span> disponibles
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">

        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border space-y-3">
          {meta.intro.map((p, i) => (
            <p key={i} className="text-sm md:text-base text-muted-foreground leading-relaxed">{p}</p>
          ))}
        </div>

        {/* Fiches */}
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight mb-6">
            Fiches entretien {meta.name} disponibles
          </h2>
          {hondaSections.map(section => (
            <div key={section.title || 'models'} className="mb-7">
              {section.title && (
                <h3 className="mb-3 border-b pb-2 text-sm font-black uppercase tracking-widest text-brand">{section.title}</h3>
              )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {section.models.map(fiche => (
              <Link
                key={fiche.id}
                href={`/fiches/${fiche.id}`}
                className="flex items-center justify-between p-5 bg-white border rounded-2xl hover:border-brand hover:shadow-lg transition-all group"
              >
                <div>
                  <span className="font-black text-sm group-hover:text-brand transition-colors block">
                    {fiche.label}
                  </span>
                  {fiche.category && (
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                      {fiche.category}
                    </span>
                  )}
                </div>
                <svg className="h-4 w-4 text-muted-foreground group-hover:text-brand flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
            </div>
          ))}
        </div>

        {/* CTA vers concessionnaires */}
        <div className="bg-brand/5 rounded-3xl p-6 md:p-8 border border-brand/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-black text-sm uppercase tracking-tight mb-1">Besoin de faire réviser votre {meta.name} ?</p>
            <p className="text-sm text-muted-foreground">Trouvez un concessionnaire agréé {meta.name} près de chez vous.</p>
          </div>
          <Link
            href={`/marque/${marque}`}
            className="shrink-0 bg-brand text-white font-black uppercase text-xs tracking-widest px-6 py-3 rounded-full hover:bg-brand/90 transition-colors"
          >
            Concessionnaires {meta.name} →
          </Link>
        </div>

        {/* Villes */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border">
          <h2 className="text-xl font-black uppercase tracking-tight mb-4">Trouver un concessionnaire {meta.name} par ville</h2>
          <div className="flex flex-wrap gap-2">
            {CITIES.slice(0, 16).map(city => (
              <Link key={city.slug} href={`/garages-moto/${city.slug}`} className="px-3 py-1.5 bg-muted/30 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-brand/10 hover:text-brand transition-colors">
                {city.name}
              </Link>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border">
          <h2 className="text-xl font-black uppercase tracking-tight mb-6">
            Questions fréquentes — entretien {meta.name}
          </h2>
          <div className="space-y-6">
            {meta.faq.map((item, i) => (
              <div key={i}>
                <h3 className="font-black text-sm uppercase tracking-tight mb-2 text-brand">{item.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Autres marques */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border">
          <h2 className="text-xl font-black uppercase tracking-tight mb-4">Entretien par marque</h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(BRAND_META).filter(([k]) => k !== marque).map(([k, b]) => (
              <Link key={k} href={`/entretien/${k}`} className="px-3 py-1.5 bg-muted/30 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-brand/10 hover:text-brand transition-colors">
                {b.name}
              </Link>
            ))}
            <Link href="/entretien" className="px-3 py-1.5 bg-muted/30 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-brand/10 hover:text-brand transition-colors">
              Toutes les marques
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
