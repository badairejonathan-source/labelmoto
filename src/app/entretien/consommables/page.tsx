import type { Metadata } from "next";
import UnifiedCatalogue, { type Params as UnifiedParams } from "@/app/dev/consommables-scooters-2027/catalogue-view";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Consommables moto : pièces et entretien | LabelMoto",
  robots: { index: false, follow: false },
};

type Params = UnifiedParams;

// Catalogue documentaire : prix indicatifs et compatibilites a verifier.
export default function ConsommablesPage({ searchParams }: { searchParams: Promise<Params> }) {
  if(process.env.NODE_ENV === "development") return <UnifiedCatalogue searchParams={searchParams} unified />;
  notFound();
}
