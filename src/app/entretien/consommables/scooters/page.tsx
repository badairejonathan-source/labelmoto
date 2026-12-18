import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SCOOTERS_2027_PUBLICATION } from "@/lib/scooters-2027-publication";
import { type Params } from "@/app/dev/consommables-scooters-2027/catalogue-view";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Consommables scooters 125 : pieces et entretien | LabelMoto",
  robots: { index: false, follow: false },
};
export default async function Page({ searchParams }: { searchParams: Promise<Params> }) {
  if(process.env.NODE_ENV==="development"){
    const params=await searchParams;
    const target=new URLSearchParams();
    for(const key of ["brand","category","moto","q","produit","revendeur"] as const){
      const v=params[key];if(typeof v==="string"&&v)target.set(key,v);
    }
    target.set("vehicule","scooter");
    redirect("/entretien/consommables?"+target.toString());
  }
  if (!SCOOTERS_2027_PUBLICATION) notFound();
  notFound();

}
