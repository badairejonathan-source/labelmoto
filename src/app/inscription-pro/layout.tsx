import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Indexation interdite ; ne remplace pas les contrôles d'accès.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) { return children; }
