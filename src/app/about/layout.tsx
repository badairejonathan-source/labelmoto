import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "À propos de Label Moto";
const description = "Découvrez la mission de Label Moto, annuaire indépendant et plateforme de ressources pour les motards en France.";
const url = 'https://labelmoto.fr/about';
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Label Moto', type: 'website', locale: 'fr_FR', images: ['/images/og-image.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.webp'] },
};
export default function Layout({ children }: { children: ReactNode }) { return children; }
