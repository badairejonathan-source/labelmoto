import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CataloguePreview, { type Params } from "./catalogue-view";

export const metadata: Metadata = {
  title: "Catalogue consommables — contrôle scooters 2027",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function Page({ searchParams }: { searchParams: Promise<Params> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  return <CataloguePreview searchParams={searchParams} />;
}
