import { notFound } from "next/navigation";

import type { Metadata } from "next";
import Image from "next/image";
import { getMotorcycleProductImage } from "@/data/motorcycle-product-images";
import catalogData from "@/data/consommables-catalogue-draft.json";
import CatalogueOffresV9 from "@/components/app/labelmoto-catalogue-offres-v9";
import { OffresReference } from "@/components/app/labelmoto-offres-v9";
import PreviewFilters from "@/components/app/consommables-preview-filters";
import MaterielEntretienVisuels from "@/components/app/materiel-entretien-visuels"; /* LABELMOTO_MATERIEL_VISUELS_V1 */

export const metadata: Metadata = {
  title: "Previsualisation catalogue consommables",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Fitment = {
  motoId: string;
  part?: string | null;
  specification?: string | null;
  replacementInterval?: string | null;
  observedPrice?: string | null;
  sourceType?: string | null;
  sourceNote?: string | null;
  note?: string | null;
  fitmentStatus?: string | null;
};

type Product = {
  id: string;
  brand: string;
  reference: string;
  publicationStatus: string;
  verificationStatus: string;
  compatibleMotorcycles: Fitment[];
  family?: "Consommable" | "Accessoire" | "Prestation";
  category?: string;
  modelName?: string;
  productKind?: string;
  recordType?: "documented_specification" | "reference_from_sheet_pending_review";
  compatibilityNote?: string;
  standardNote?: string;
  sourceUrl?: string;
  articleSource?: string;
};

const products = catalogData as unknown as Product[];
const referenceCount = products.filter(product => product.recordType !== "documented_specification").length;
const documentationCount = products.length - referenceCount;
const productFamily = (product: Product) => product.family || "Consommable";
function categoryOf(part: string | null | undefined) {
  const p = String(part || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (p.includes("filtre") && p.includes("huile")) return "Filtres à huile";
  if (p.includes("filtre") && p.includes("air")) return "Filtres à air";
  if (p.includes("bougie")) return "Bougies";
  if (p.includes("plaquette") && p.includes("avant")) return "Plaquettes avant";
  if (p.includes("plaquette") && p.includes("arriere")) return "Plaquettes arrière";
  if (p.includes("kit")) return "Kits d'entretien";
  return "Autres";
}

const motos = [...new Set(
  products.flatMap(p => p.compatibleMotorcycles.map(m => m.motoId))
)].sort();

const motorcycleLinks: Record<string, { name: string; modelId: string }> = {
  "cfmoto-125nk": {
    "name": "CFMOTO 125NK",
    "modelId": "cfmoto-125nk-2026-plus"
  },
  "cfmoto-300nk": {
    "name": "CFMOTO 300NK",
    "modelId": "cfmoto-300nk-2020-plus"
  },
  "cfmoto-450sr": {
    "name": "CFMOTO 450SR",
    "modelId": "cfmoto-450sr-2023-plus"
  },
  "cfmoto-675sr-r": {
    "name": "CFMOTO 675SR-R",
    "modelId": "cfmoto-675sr-r-2025-plus"
  },
  "cfmoto-800mt-sport-explore": {
    "name": "CFMOTO 800MT Sport/Explore",
    "modelId": "cfmoto-800mt-sport-explore-2023-plus"
  },
  "cfmoto-800mt-touring": {
    "name": "CFMOTO 800MT Touring",
    "modelId": "cfmoto-800mt-touring-2025-plus"
  },
  "cfmoto-800mt-x": {
    "name": "CFMOTO 800MT-X",
    "modelId": "cfmoto-800mt-x-2025-plus"
  },
  "cfmoto-800nk": {
    "name": "CFMOTO 800NK",
    "modelId": "cfmoto-800nk-2024-plus"
  },
  "kove-450-rally": {
    "name": "Kove 450 Rally",
    "modelId": "kove-450-rally-2024-plus"
  },
  "kove-625x-pro": {
    "name": "Kove 625X Pro",
    "modelId": "kove-625x-pro-2026-plus"
  },
  "kove-800x-pro": {
    "name": "Kove 800X Pro",
    "modelId": "kove-800x-pro-2024-plus"
  },
  "kove-nk-125r": {
    "name": "Kove NK 125R",
    "modelId": "kove-nk-125r-2026-plus"
  },
  "voge-525dsx": {
    "name": "Voge 525DSX",
    "modelId": "voge-ds525x-2024-plus"
  },
  "voge-900dsx": {
    "name": "Voge 900DSX",
    "modelId": "voge-ds900x-2025-plus"
  },
  "voge-ds625x": {
    "name": "Voge DS625X",
    "modelId": "voge-ds625x-2025-plus"
  },
  "voge-ds800x-rally": {
    "name": "Voge DS800X Rally",
    "modelId": "voge-ds800x-rally-2025-plus"
  },
  "voge-r125": {
    "name": "Voge R125",
    "modelId": "voge-r125-2025-plus"
  },
  "voge-r625": {
    "name": "Voge R625",
    "modelId": "voge-r625-2025-plus"
  },
  "zontes-703-rr": {
    "name": "Zontes 703 RR",
    "modelId": "zontes-703-rr-2025-plus"
  },
  "zontes-703-f": {
    "name": "Zontes 703 F",
    "modelId": "zontes-703-f-2025-plus"
  }
};

function displayMoto(id: string) {
  return motorcycleLinks[id]?.name ?? id.replace(/-/g, " ").toUpperCase();
}

// Correspondances de visuels uniquement : aucun lien vers une fiche non vérifiée.
// Les 20 autres modèles conservent les IDs de motorcycleLinks, déjà utilisés par la prévisualisation.
const imageOnlyModelIds: Record<string, string> = {
  "cfmoto-450mt": "cfmoto-450mt-2024-plus",
  "cfmoto-450nk": "cfmoto-450nk-2023-plus",
  "cfmoto-700cl-x": "cfmoto-700clx-2021-plus",
  "honda-cbr500r-draft": "honda-cbr500r-2022-plus",
  "honda-nx500-draft": "honda-nx500-2024-plus",
  "kove-350rr": "kove-350rr-2026-plus",
  "kove-450rr": "kove-450rr-2026-plus",
  "kove-510x": "kove-510x-2025-plus",
  "zontes-703-t": "zontes-703-t-2025-plus",
};

function photoForMoto(motoId: string): string | null {
  // La fiche Touring renvoie vers Sport/Explore ; ne pas montrer une Explore comme Touring.
  // La CB500F brouillon n'a pas de visuel spécifique confirmé dans le registre.
  if (motoId === "cfmoto-800mt-touring" || motoId === "honda-cb500f-draft") return null;
  const modelId = imageOnlyModelIds[motoId] || motorcycleLinks[motoId]?.modelId;
  return modelId ? getMotorcycleProductImage({ modelId }) : null;
}

const partTitles: Record<string, string> = {
  "Filtres à huile": "Filtre à huile",
  "Filtres à air": "Filtre à air",
  "Bougies": "Bougie",
  "Plaquettes avant": "Plaquettes de frein avant",
  "Plaquettes arrière": "Plaquettes de frein arrière",
  "Kits d'entretien": "Kit d'entretien",
};

function productTitle(product: Product, parts: string[]): string {
  if (product.modelName?.trim()) return product.modelName.trim();
  if (parts.length === 1 && parts[0] !== "Autres") {
    return `${partTitles[parts[0]] || parts[0]}${product.brand ? ` · ${product.brand}` : ""}`;
  }
  return product.reference || product.brand || "Consommable";
}

// Les commentaires de contrôle interne restent dans le JSON, jamais présentés bruts.
function publicReviewNotice(note: string | null | undefined): string | null {
  const n = note?.trim() || "";
  if (n.startsWith("ALERTE OEM")) return "Références d’origine divergentes selon les versions : vérifier le montage avec le VIN.";
  if (n.startsWith("ALERTE CONTENU KIT")) return "Composition du kit à confirmer auprès du vendeur pour cette moto.";
  if (n.startsWith("ALERTE AFFECTATION")) return "Affectation au modèle français non confirmée : vérifier la préconisation constructeur.";
  if (n.startsWith("ALERTE TARIF")) return "Tarifs vendeurs contradictoires : aucun prix fiable retenu pour cette association.";
  return null;
}

// Source externe déjà documentée dans le catalogue ; ne valide pas le montage.
function sourceLinkFromNote(note: string | null | undefined): string | null {
  const urlText = note?.match(/https:\/\/[^\s;,)\]"']+/)?.[0]?.replace(/\.+$/, "");
  if (!urlText) return null;
  try {
    const url = new URL(urlText);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

// LABELMOTO_CATALOGUE_V4_DETAILS : qualification du champ source_type V2 (non validation).
const sourceLabels: Record<string,string> = {
  official_fr: "Document constructeur France cité dans la fiche",
  official_eu: "Document constructeur Europe cité dans la fiche",
  official_other_market: "Document constructeur hors France cité dans la fiche",
  technical_documentation: "Documentation technique citée dans la fiche",
  multiple_sources: "Plusieurs sources citées dans la fiche",
  observed: "Donnée observée (non officielle)",
  estimate: "Estimation LabelMoto (non officielle)",
  to_confirm: "Source à confirmer",
};

type Params = {
  brand?: string | string[];
  category?: string | string[];
  moto?: string | string[];
  page?: string | string[];
  produit?: string | string[];
};

function param(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

export default async function CataloguePreview({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const params = await searchParams;
  const requestedProduct = param(params.produit);
  const category = param(params.category);
  const moto = param(params.moto);
  const brand = param(params.brand);
  const selectedMoto = motos.includes(moto) && (!brand || moto.startsWith(brand + "-")) ? moto : "";
  const selectedMotoImage = selectedMoto ? photoForMoto(selectedMoto) : null;
  const selectedMotoFiche = selectedMoto && selectedMoto !== "cfmoto-800mt-touring"
    ? motorcycleLinks[selectedMoto] : null;
  const motoCategories = selectedMoto
    ? [...new Set(products
        .filter(p => p.compatibleMotorcycles.some(f => f.motoId === selectedMoto))
        .flatMap(p => p.category ? [p.category] :
          p.compatibleMotorcycles.filter(f => f.motoId === selectedMoto).map(f => categoryOf(f.part))))]
        .sort((a, b) => a.localeCompare(b, "fr"))
    : [];
  // La sélection d'un modèle valide est obligatoire : jamais de catalogue générique.
  // Une ancienne catégorie dans l'URL ne doit pas masquer les résultats d'une autre moto.
  const selectedCategory = selectedMoto && motoCategories.includes(category) ? category : "";

  const filtered = products.filter(product => {
    if (!selectedMoto) return false;
    const relevantFitments = (product.compatibleMotorcycles || [])
      .filter(f => f.motoId === selectedMoto);
    if (relevantFitments.length === 0) return false;

    const relevantCategories = product.category
      ? [product.category]
      : [...new Set(relevantFitments.map(f => categoryOf(f.part)))];
    return !selectedCategory || relevantCategories.includes(selectedCategory);
  }).sort((a, b) => Number(a.recordType === "documented_specification") - Number(b.recordType === "documented_specification"));
  const referenceResults = filtered.filter(p => p.recordType !== "documented_specification").length;
  const documentationResults = filtered.length - referenceResults;

  const perPage = 12;
  const rawPage = Number(param(params.page));
  const requestedPage = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(requestedPage, totalPages);
  const visibleProducts = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  // Une pagination unique ; les deux ensembles restent distincts dans les résultats.
  const visibleReferences = visibleProducts.filter(p => p.recordType !== "documented_specification");
  const visibleDocumentation = visibleProducts.filter(p => p.recordType === "documented_specification");
  const pageHref = (nextPage: number) => {
    const url = new URLSearchParams();
    if (selectedCategory) url.set("category", selectedCategory);
    if (brand) url.set("brand", brand);
    if (selectedMoto) url.set("moto", selectedMoto);
    url.set("page", String(nextPage));
    return "?" + url.toString();
  };
  const categoryHref = (nextCategory: string) => {
    const url = new URLSearchParams(pageHref(1).split("?")[1]);
    if (nextCategory) url.set("category", nextCategory);
    else url.delete("category");
    return "?" + url.toString();
  };

  // V6.20 : une seule carte pour les references et les reperes documentaires.
  const renderProductCard = (product: Product) => {
    const familyLabel = productFamily(product);
    const isDocumentation = product.recordType === "documented_specification";
    const hasFitments = product.compatibleMotorcycles.length > 0;
    const visibleFitments = product.compatibleMotorcycles.filter(f => f.motoId === selectedMoto);
    const parts = product.category
      ? [product.category]
      : [...new Set(visibleFitments.map(f => categoryOf(f.part)))];
    const previewFitment = visibleFitments.length === 1 ? visibleFitments[0] : undefined;

    // LABELMOTO_CATALOGUE_V5_ACCORDIONS : présentation compacte, données V4 préservées.
    // LABELMOTO_CATALOGUE_V51_DESKTOP : colonnes indépendantes et association unique directe dès sm, mobile inchangé.
    return (
      <details key={product.id}
        className="group min-w-0 self-start overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm open:border-orange-200">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-orange-600 [&::-webkit-details-marker]:hidden sm:p-5">
          <div className="min-w-0 flex-1">
            <p className={`text-[11px] font-bold uppercase tracking-wide ${isDocumentation ? "text-zinc-600" : "text-orange-600"}`}>
              {isDocumentation ? "Entretien · repère V2" : `${product.brand} · ${familyLabel}`}
            </p>
            <h3 className="mt-1 break-words text-base font-bold leading-snug text-zinc-900">
              {isDocumentation ? (previewFitment?.part || productTitle(product, parts)) : productTitle(product, parts)}
            </h3>
            {!isDocumentation && product.reference && productTitle(product, parts) !== product.reference && (
              <p className="mt-1 break-all text-xs text-zinc-500">Réf. {product.reference}</p>
            )}
            <p className="mt-1 text-xs leading-relaxed text-zinc-600">
              {parts.join(" — ")}
              {product.productKind && !product.recordType && ` · ${product.productKind}`}
            </p>
            {/* V6.14 : prix observable sans ouvrir la carte et contexte de la moto sélectionnée. */}
            {previewFitment && (
              <div className="mt-2">
                <p className="text-xs font-semibold text-zinc-800">{displayMoto(previewFitment.motoId)}</p>
                {previewFitment.specification?.trim() && (
                  <p className="mt-1 line-clamp-2 break-words text-xs leading-relaxed text-zinc-600">
                    {previewFitment.specification.trim()}
                  </p>
                )}
                {previewFitment.observedPrice?.trim() && (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-800">
                    <span className="font-semibold">{isDocumentation ? "Indication de coût / tarif V2 : " : familyLabel === "Prestation" ? "Tarif observé de prestation : " : "Prix vendeur observé (unité indiquée) : "}</span>{previewFitment.observedPrice.trim()}
                    <span className="text-zinc-500">{isDocumentation ? " · non assimilable à un prix de pièce" : " · à vérifier"}</span>
                  </p>
                )}
              </div>
            )}
            {!previewFitment && visibleFitments.some(f => Boolean(f.observedPrice?.trim())) && (
              <p className="mt-2 text-xs text-zinc-600">
                Prix consultables selon la moto · ouvrir la fiche
              </p>
            )}
            <p className="mt-2 text-xs font-medium text-amber-700">
              {isDocumentation ? "Repère documentaire à confirmer" : "Montage à vérifier"}
            </p>
          </div>
          <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl font-normal leading-none text-orange-700 transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-zinc-100 px-4 pb-5 pt-4 sm:px-5">
        <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {familyLabel === "Prestation"
            ? "Conditions et prestataire à confirmer avant commande."
            : product.recordType === "documented_specification"
            ? "Informations d’entretien issues de la fiche V2 : montant, quantité et périodicité à interpréter selon la prestation. Ce bloc ne correspond pas nécessairement à un produit achetable."
            : "Référence et compatibilité à vérifier avant toute utilisation."}
        </div>

        {hasFitments ? (
          <>
            <details open={visibleFitments.length === 1} className={`group/motos mt-4 rounded-xl border border-zinc-200 bg-zinc-50/60 ${visibleFitments.length === 1 ? "sm:border-0 sm:bg-transparent" : ""}`}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-3 text-sm font-semibold text-zinc-800 [&::-webkit-details-marker]:hidden ${visibleFitments.length === 1 ? "sm:hidden" : ""}`}>
                <span>{visibleFitments.length} {visibleFitments.length > 1 ? "motos mentionnées dans les fiches" : "moto mentionnée dans la fiche"}</span>
                <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-50 text-lg leading-none text-orange-700 transition-transform group-open/motos:rotate-45">+</span>
              </summary>
              <ul className={`space-y-2 border-t border-zinc-200 px-3 py-3 ${visibleFitments.length === 1 ? "sm:border-t-0 sm:p-0" : ""}`}>
              {visibleFitments.map((m, i) => (
                <li key={m.motoId + "-" + i}
                  className="rounded-lg bg-zinc-50 p-3 text-sm">
                  <span className="font-medium">{displayMoto(m.motoId)}</span>
                  {motorcycleLinks[m.motoId] && m.motoId !== "cfmoto-800mt-touring" && (
                    <a
                      href={"/fiches/" + motorcycleLinks[m.motoId].modelId}
                      className="mt-2 block text-xs font-semibold text-orange-700 underline"
                    >
                      Consulter la fiche technique
                    </a>
                  )}
                  {m.specification?.trim() && (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                      <span className="font-semibold">Spécification relevée : </span>{m.specification}
                    </p>
                  )}
                  {m.replacementInterval?.trim() && (
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      <span className="font-semibold">Périodicité mentionnée : </span>{m.replacementInterval}
                    </p>
                  )}
                  {m.observedPrice?.trim() && (
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      <span className="font-semibold">{product.recordType === "documented_specification"
                        ? "Indication de coût / tarif issue de la fiche V2 (non commerciale) : "
                        : familyLabel === "Prestation" ? "Tarif de prestation observé, à recontrôler : " : "Prix de référence vendeur observé, à recontrôler : "}</span>{m.observedPrice}
                    </p>
                  )}
                  {publicReviewNotice(m.note) ? (
                    <p className="mt-2 text-xs leading-relaxed text-amber-800">
                      <span className="font-semibold">Attention : </span>{publicReviewNotice(m.note)}
                    </p>
                  ) : m.note?.trim() ? (
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      <span className="font-semibold">Précision documentaire : </span>{m.note}
                    </p>
                  ) : null}
                  {m.sourceType?.trim() && (
                    <p className="mt-2 text-xs text-zinc-500">
                      Provenance déclarée : {sourceLabels[m.sourceType] || "à vérifier"}
                    </p>
                  )}
                  {sourceLinkFromNote(m.sourceNote) && (
                    <a
                      href={sourceLinkFromNote(m.sourceNote)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-orange-700 underline"
                    >
                      Consulter la source documentaire
                    </a>
                  )}
                  {!m.specification?.trim() && !m.replacementInterval?.trim() && !m.observedPrice?.trim() && !m.note?.trim() && (
                    <p className="mt-2 text-xs italic text-zinc-500">
                      Précisions techniques absentes de cette ligne de consommables V2.
                    </p>
                  )}
                </li>
              ))}
              </ul>
            </details>
          </>
        ) : (
          <div className="mt-4 text-sm text-zinc-600">
            <h3 className="font-semibold text-zinc-800">
              {familyLabel === "Prestation" ? "Périmètre de la prestation" : "Compatibilité à confirmer"}
            </h3>
            <p className="mt-1">
              {product.compatibilityNote || "Aucune compatibilité moto validée à ce stade."}
            </p>
            {product.standardNote && (
              <p className="mt-2 text-xs">{product.standardNote}</p>
            )}
          </div>
        )}

        {!isDocumentation && familyLabel !== "Prestation" && <OffresReference reference={product.reference} context={product.brand} toutes />}
        {product.sourceUrl?.startsWith("https://") && (
          <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer"
            className="mt-4 block text-xs font-semibold text-orange-700 underline">
            Consulter la source (à recontrôler)
          </a>
        )}
        {product.articleSource && (
          <a href={"/info/" + product.articleSource}
            className="mt-2 block text-xs text-zinc-600 underline">
            Voir notre guide Première moto · exemple documentaire
          </a>
        )}
        </div>
      </details>
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f7f7] px-4 py-10 text-zinc-900">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-600">
            Label Moto — Catalogue documentaire
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Consommables & accessoires moto
          </h1>
          <p className="mt-3 max-w-3xl text-zinc-600">
            Recherchez les références et les repères d’entretien associés à votre moto.
            Catalogue documentaire, sans vente ni compatibilité certifiée.
          </p>
          <p className="mt-2 text-sm font-semibold text-amber-700">
            Prix indicatifs et compatibilités à vérifier avant toute commande.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-3xl font-bold">{products.length}</p>
            <p className="text-sm text-zinc-500">Entrées documentées (fiches V2 incluses)</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-3xl font-bold">{motos.length}</p>
            <p className="text-sm text-zinc-500">Identifiants moto associés</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-3xl font-bold">{selectedMoto ? filtered.length : "—"}</p>
            <p className="text-sm text-zinc-500">{selectedMoto ? "Résultats pour cette moto" : "Choisissez une moto"}</p>
          </div>
        </div>

        <p className="mb-3 text-sm text-zinc-600">
          <span className="font-semibold text-zinc-900">{referenceCount}</span> références, accessoires et prestations en étude
          {" · "}
          <span className="font-semibold text-zinc-900">{documentationCount}</span> repères d’entretien V2 distincts.
        </p>

        <PreviewFilters
          categories={motoCategories}
          motorcycles={motos.map(id => ({
            id,
            name: displayMoto(id),
            brand: id.split("-")[0]
          }))}
          initialCategory={selectedCategory}
          initialBrand={brand}
          initialMoto={selectedMoto}
        />

        {selectedMoto && (
          <section aria-label="Moto sélectionnée" className="mb-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="grid gap-4 p-4 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-center sm:gap-6 sm:p-6">
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-zinc-50 sm:h-44">
                {selectedMotoImage ? (
                  <Image
                    src={selectedMotoImage}
                    alt={`Photo de ${displayMoto(selectedMoto)} issue du registre LabelMoto`}
                    width={520}
                    height={390}
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="h-full w-full object-contain p-2"
                    priority
                  />
                ) : (
                  <span className="max-w-40 text-center text-xs leading-relaxed text-zinc-500">
                    Visuel de cette version non confirmé
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wide text-orange-600">Votre moto</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900">{displayMoto(selectedMoto)}</h2>
                <p className="mt-2 text-sm text-zinc-600">
                  {referenceResults} {referenceResults > 1 ? "références identifiées" : "référence identifiée"} et {documentationResults} {documentationResults > 1 ? "repères d’entretien V2" : "repère d’entretien V2"} avec les filtres actuels.
                  Les repères V2 ne sont pas des produits commercialement validés. Compatibilités à confirmer.
                </p>
                {selectedMotoFiche && (
                  <a href={`/fiches/${selectedMotoFiche.modelId}`}
                    className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
                    Voir la fiche technique de cette moto
                  </a>
                )}
                {selectedMoto === "cfmoto-800mt-touring" && (
                  <p className="mt-2 text-xs text-amber-800">
                    La fiche Touring renvoie actuellement vers Sport/Explore : aucun visuel Touring attribué automatiquement.
                  </p>
                )}
              </div>
            </div>
            {motoCategories.length > 0 && (
              <nav aria-label="Catégories pour cette moto" className="border-t border-zinc-100 px-4 py-4 sm:px-6">
                <p className="mb-2 text-xs font-semibold text-zinc-600">Explorer les catégories de consommables et d’entretien</p>
                <div className="flex flex-wrap gap-2">
                  {["", ...motoCategories].map(item => (
                    <a key={item || "toutes"} href={categoryHref(item)}
                      aria-current={selectedCategory === item ? "page" : undefined}
                      className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors ${selectedCategory === item
                        ? "border-orange-600 bg-orange-600 text-white"
                        : "border-zinc-200 bg-white text-zinc-700 hover:border-orange-300 hover:bg-orange-50"}`}>
                      {item || "Toutes les catégories"}
                    </a>
                  ))}
                </div>
              </nav>
            )}
          </section>
        )}

        {process.env.NODE_ENV === "development" && (!selectedMoto || requestedProduct) && <CatalogueOffresV9 key={requestedProduct} initial={requestedProduct} />}
        {process.env.NODE_ENV === "development" && selectedMoto && !requestedProduct && <a href="/entretien/consommables#offres-marchandes" className="mb-5 inline-block text-sm font-bold text-sky-700 underline">Comparer toutes les offres par référence (sans filtre moto)</a>}
        {!selectedMoto ? (
          <section aria-label="Choisir une moto" className="rounded-2xl border border-zinc-200 bg-white px-5 py-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-zinc-900">Choisissez votre moto pour afficher ses consommables.</p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
              Sélectionnez une marque et un modèle ci-dessus. Vous retrouverez ses références identifiées et ses repères d’entretien V2, filtrables par catégorie.
            </p>
          </section>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center">
            <p>Aucune référence ni repère d’entretien disponible pour cette moto avec les filtres actuels.</p>
            {selectedCategory && (
              <a href={categoryHref("")} className="mt-3 inline-block text-sm font-semibold text-orange-700 underline">
                Voir toutes les catégories de cette moto
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {visibleReferences.length > 0 && (
              <section aria-labelledby="catalogue-references-title">
                <div className="mb-3">
                  <h2 id="catalogue-references-title" className="text-xl font-bold tracking-tight text-zinc-900">
                    Pièces et références
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {referenceResults} {referenceResults > 1 ? "références" : "référence"} pour cette moto avec les filtres actuels. Prix vendeurs indicatifs et montages à confirmer.
                  </p>
                </div>
                <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleReferences.map(renderProductCard)}
                </div>
              </section>
            )}
            {visibleDocumentation.length > 0 && (
              <section aria-labelledby="catalogue-entretien-title">
                <div className="mb-3">
                  <h2 id="catalogue-entretien-title" className="text-xl font-bold tracking-tight text-zinc-900">
                    Entretien de votre moto
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {documentationResults} {documentationResults > 1 ? "repères" : "repère"} issus des fiches V2 : intervalles, quantités et indications tarifaires. Il ne s’agit pas de références de pièces validées.
                  </p>
                </div>
                <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleDocumentation.map(renderProductCard)}
                </div>
              </section>
            )}
          </div>
        )}

        {filtered.length > 0 && (
          <nav aria-label="Pagination du catalogue" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">
            <p className="text-zinc-600">
              {((currentPage - 1) * perPage) + 1}–{Math.min(currentPage * perPage, filtered.length)} sur {filtered.length} résultats · Page {currentPage}/{totalPages}
            </p>
            <div className="flex gap-2">
              {currentPage > 1 ? (
                <a href={pageHref(currentPage - 1)} className="rounded-lg border border-zinc-200 px-3 py-2 font-semibold text-zinc-800 hover:bg-orange-50">Précédent</a>
              ) : null}
              {currentPage < totalPages ? (
                <a href={pageHref(currentPage + 1)} className="rounded-lg border border-orange-200 px-3 py-2 font-semibold text-orange-700 hover:bg-orange-50">Suivant</a>
              ) : null}
            </div>
          </nav>
        )}

        <MaterielEntretienVisuels />

        <footer className="mt-10 border-t pt-5 text-xs text-zinc-500">
          Catalogue documentaire. Aucune vente en ligne.
          Consommables issus des fiches V2 ; autres références étudiées en complément du guide Première moto.
          Aucune compatibilité ni référence n'est certifiée par LabelMoto à ce stade.
        </footer>
      </div>
    </main>
  );
}
