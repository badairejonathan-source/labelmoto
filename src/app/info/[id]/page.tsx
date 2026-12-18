import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { legacyFicheTarget } from '@/lib/seo-legacy-article-targets';
import { cache } from 'react';
import ArticleClient from '@/components/app/article-client';
import { getAdminFirestore } from '@/lib/firebase-admin';

const getArticleRaw = cache(async (id: string) => {
  try {
    const db = getAdminFirestore();
    const doc = await db.collection('articles').doc(id).get();
    if (!doc.exists) return null;

    return doc.data() ?? null;
  } catch (error) {
    // Ne jamais transformer une panne de lecture en redirection permanente.
    if (legacyFicheTarget(id)) throw error;
    return null;
  }
});

const getArticleData = cache(async (id: string) => {
  const data = await getArticleRaw(id);
  if (!data) return null;

  return JSON.parse(JSON.stringify(data));
});

async function getArticleSeo(id: string) {
  const data = await getArticleRaw(id);
  if (!data) return null;

  return {
    title: data?.seo?.meta_title || data?.display_title || data?.title || null,
    description: data?.seo?.meta_description || null,
    keywords: data?.seo?.keywords || [],
    image: data?.image || data?.cover_image || null,
    publishedAt: data?.timestamps?.publishedAt || data?.updatedAt || null,
    updatedAt: data?.updatedAt || null,
    category: data?.category || 'Conseils moto',
  };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const seo = await getArticleSeo(id);

  const title = seo?.title
    ? `${seo.title} | Label Moto`
    : `${id.replace(/-/g, ' ').charAt(0).toUpperCase() + id.replace(/-/g, ' ').slice(1)} | Label Moto`;

  const description = seo?.description
    || `Découvrez notre guide pratique sur ${id.replace(/-/g, ' ')}. Conseils d'experts pour tous les motards.`;

  const image = seo?.image || 'https://labelmoto.fr/images/og-image.webp';

  return {
    title: { absolute: title },
    description,
    keywords: seo?.keywords?.join(', ') || 'moto, conseil moto, guide moto, entretien moto',
    alternates: {
      canonical: `https://labelmoto.fr/info/${id}`,
    },
    openGraph: {
      title,
      description,
      url: `https://labelmoto.fr/info/${id}`,
      siteName: 'LabelMoto',
      locale: 'fr_FR',
      type: 'article',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const seo = await getArticleSeo(id);
  const initialArticle = await getArticleData(id);

  if (!seo && !initialArticle) {
    const target = legacyFicheTarget(id);
    if (target) permanentRedirect(target);
    notFound();
  }

  const title = seo?.title || id.replace(/-/g, ' ');
  const description = seo?.description || '';
  const image = seo?.image || 'https://labelmoto.fr/images/og-image.webp';
  const url = `https://labelmoto.fr/info/${id}`;

  // Conversion timestamp Firestore → ISO string
  function toIso(ts: any): string | null {
    if (!ts) return null;
    if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
    if (typeof ts === 'string') return ts;
    return null;
  }

  const publishedIso = toIso(seo?.publishedAt) || new Date().toISOString();
  const updatedIso = toIso(seo?.updatedAt) || publishedIso;

  const blogPostingLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image,
    url,
    datePublished: publishedIso,
    dateModified: updatedIso,
    author: {
      '@type': 'Organization',
      name: 'Label Moto',
      url: 'https://labelmoto.fr',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Label Moto',
      url: 'https://labelmoto.fr',
      logo: {
        '@type': 'ImageObject',
        url: 'https://labelmoto.fr/images/logo-moto.webp',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    keywords: seo?.keywords?.join(', ') || '',
    articleSection: seo?.category || 'Conseils moto',
    inLanguage: 'fr-FR',
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://labelmoto.fr' },
      { '@type': 'ListItem', position: 2, name: 'Guides & Conseils', item: 'https://labelmoto.fr/info' },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <ArticleClient id={id} initialArticle={initialArticle} />
      {id === 'meilleur-scooter-125-2026-comparatif-complet' &&
        (SCOOTERS_2027_PUBLICATION || process.env.NODE_ENV === 'development') && (
        <aside aria-label="Comparatif actualisé" className="mx-auto max-w-4xl px-4 pb-28 pt-5 lg:pb-8">
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
            <p className="text-sm font-semibold text-foreground">Tu recherches les modèles les plus récents ?</p>
            <Link href="/info/meilleur-scooter-125-comparatif" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline underline-offset-4">
              Consulte notre comparatif des 27 scooters 125 en 2027
            </Link>
          </div>
        </aside>
      )}
    </>
  );
}
