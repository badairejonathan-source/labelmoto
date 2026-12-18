import type { Metadata } from 'next';
import CatalogueOffresV9 from '@/components/app/labelmoto-catalogue-offres-v9';
import { notFound } from 'next/navigation';
export const metadata: Metadata = { title: 'Offres marchandes V9 — aperçu local', robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ produit?: string | string[] }> }) {
  if (process.env.NODE_ENV !== 'development') notFound();
  const params=await searchParams;
  return <CatalogueOffresV9 initial={typeof params.produit==='string'?params.produit:''}/>;
}
