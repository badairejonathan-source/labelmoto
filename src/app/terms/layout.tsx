import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Conditions d’utilisation";
const description = "Consultez les conditions d’utilisation de la plateforme Label Moto.";
const url = 'https://labelmoto.fr/terms';
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Label Moto', type: 'website', locale: 'fr_FR', images: ['/images/og-image.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.webp'] },
};
export default function Layout({ children }: { children: ReactNode }) { return children; }
