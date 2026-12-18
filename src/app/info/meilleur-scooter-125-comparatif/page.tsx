import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleShell from './article-shell';
import './article.css';
const title = 'Meilleur scooter 125 en 2027 : comparatif de 27 modèles';
const description = 'Compare 27 scooters 125 pour 2027 selon leur prix, leur entretien sur 30 000 km, leur équipement et les retours de propriétaires. Choisis selon ton usage.';
const url = 'https://labelmoto.fr/info/meilleur-scooter-125-comparatif';
export const metadata: Metadata = {
  title: { absolute: `${title} | Label Moto` }, description,
  alternates: { canonical: url },
  robots: { index: SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV === 'production', follow: SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV === 'production' },
  openGraph: {
    title, description, url,
    siteName: 'Label Moto',
    type: 'article',
    locale: 'fr_FR',
    images: [{
      url: 'https://labelmoto.fr/images/comparatif-scooters-125-2027.webp',
      width: 1536,
      height: 878,
      alt: 'Illustration de scooters 125 sur une grille de depart pour le comparatif LabelMoto 2027.',
      type: 'image/webp',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title, description,
    images: ['https://labelmoto.fr/images/comparatif-scooters-125-2027.webp'],
  },
};
export default function Page() {
  // La publication reste protegee par le drapeau commun.
  if (!SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV !== 'development') notFound();
  const blogPostingLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    image: 'https://labelmoto.fr/images/comparatif-scooters-125-2027.webp',
    description,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: 'Label Moto',
      url: 'https://labelmoto.fr',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Label Moto',
      url: 'https://labelmoto.fr',
    },
    articleSection: 'Guides & Conseils',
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
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingLd).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c') }} />
      <ArticleShell />
    </>
  );
}
