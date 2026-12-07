import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Mentions légales";
const description = "Consultez les mentions légales de Label Moto et les informations relatives à la plateforme.";
const url = 'https://labelmoto.fr/legal';
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Label Moto', type: 'website', locale: 'fr_FR', images: ['/images/og-image.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.webp'] },
};
export default function Layout({ children }: { children: ReactNode }) { return children; }
