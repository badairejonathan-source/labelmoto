import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'fr_FR', siteName: 'Label Moto', url: '/',
    title: "Label Moto : l'annuaire national des motards",
    description: "Trouvez un pro de confiance et gérez l'entretien de votre moto facilement partout en France.",
    images: [{ url: '/images/og-image.webp', width: 1200, height: 630, alt: 'Label Moto - L’annuaire national des professionnels moto en France' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Label Moto : l'annuaire de référence pour les motards",
    description: 'L’annuaire national complet : entretien, conseils et professionnels de confiance.',
    images: ['/images/og-image.webp'],
  },
};

import HomepageRoad from '@/components/app/homepage-road';

export default function HomePage() {
  return <HomepageRoad />;
}