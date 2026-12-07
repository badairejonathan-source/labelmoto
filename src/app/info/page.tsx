import type { Metadata } from 'next';
import InfoClient from './info-client';

// This metadata belongs to /info only, never to its child routes.
const title = 'Guides et conseils moto';
const description = 'Retrouve les guides Label Moto : conseils d’achat, entretien, équipements, permis A2 et événements moto.';
const url = 'https://labelmoto.fr/info';
export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        title, description, url, siteName: 'Label Moto',
        type: 'website', locale: 'fr_FR',
        images: [{ url: '/images/og-image.webp', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.webp'] },
};

export default function Page() {
    return <InfoClient />;
}
