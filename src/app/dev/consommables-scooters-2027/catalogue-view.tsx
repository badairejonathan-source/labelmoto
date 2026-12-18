import { getV27CatalogueEntries } from '@/lib/scooter-consumables-v27';
import { associationsDocumentaires, offresDocumentaires } from '@/lib/labelmoto-offres-v9';
import { resolveCentralOffer } from '@/lib/labelmoto-prix-fiches-v10';

import Image from "next/image";
import { getMotorcycleProductImage } from "@/data/motorcycle-product-images";
import tyreData from "@/data/consommables-scooters-2027/pneus-releves.json";
import catalogData from "@/data/consommables-scooters-2027/catalogue.json";
import modelData from "@/data/consommables-scooters-2027/modeles.json";
import observationData from "@/data/consommables-scooters-2027/observations.json";
import mountData from "@/data/consommables-scooters-2027/montages.json";
import mediaData from "@/data/consommables-scooters-2027/medias.json";
import photoData from "@/data/consommables-scooters-2027/photos-modeles.json";
import { filterCatalogue, type Product, type Mount, type Observation } from "./catalogue-logic";
import PreviewFilters from "./filters";
import { OffresReference, OffresProduit } from "@/components/app/labelmoto-offres-v9";
import { produitsParReference, produitsMarchands, titreProduit, type ProduitMarchand } from "@/lib/labelmoto-offres-v9"; // LABELMOTO_OFFRES_V9_RACCORD_FINAL
import { rangePrix } from "@/lib/labelmoto-prix-fiches-v10";
import FiltresUnifies from "@/components/app/consommables-filtres-unifies-v10";
import MaterielEntretienVisuels from "@/components/app/materiel-entretien-visuels"; /* LABELMOTO_MATERIEL_VISUELS_V1 */

const allProducts = [...(catalogData as unknown as Product[]), ...(tyreData.products as unknown as Product[])];
type TyreOffer = {label:string;price:string;url:string;context:string;note:string};
const tyreSpecs = tyreData.specs as unknown as Record<string,Record<string,{dimensions:string[];warning:string|null;minimum:string|null}>>;
const models = modelData as Record<string,string>;
const scooterNames = Object.fromEntries(Object.entries(models).map(([name,id]) => [id,name]));
const scooterIds = new Set(Object.values(models));
const observations = observationData as unknown as Observation[];
const obsById = new Map(observations.map(o => [o.id,o]));
const mounts = mountData as unknown as Mount[];
const media = mediaData as Record<string,string>;
const scooterPhotos = photoData as Record<string,string>;
const money = (n: unknown) => typeof n === "number" && Number.isFinite(n) ? n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"}) : typeof n === "string" && n.trim() ? n : "Non documenté";
const isMoney = (n: unknown) => (typeof n === "number" && Number.isFinite(n)) || (typeof n === "string" && n.trim().length > 0);
const safeLink = (u: unknown) => typeof u === "string" && /^https?:\/\//i.test(u) ? u : null;
const sourceNames: Record<string,string> = {"givi.fr":"Givi","givi.it":"Givi","shad.es":"SHAD","shad.fr":"SHAD","shad.co.uk":"SHAD","honda.fr":"Honda","honda.co.uk":"Honda","honda.com":"Honda","hondamotopub.com":"Honda — manuels","hondanews.eu":"Honda — presse","yamaha-motor.eu":"Yamaha","yamaha-motor.com":"Yamaha","piaggio.com":"Piaggio","piaggiogroup.com":"Piaggio Group","aprilia.com":"Aprilia","zontes.fr":"Zontes","zontesstore.fr":"Zontes Store","vogefrance.fr":"Voge France","vogeglobal.com":"Voge","qjmotor.fr":"QJMotor France","qjmotor.es":"QJMotor Espagne","symfrance.com":"SYM France","sym.be":"SYM Belgique","sym.com.es":"SYM Espagne","kymco.fr":"Kymco France","kymco.es":"Kymco Espagne","kymco.nl":"Kymco Pays-Bas","tvsmotor.com":"TVS Motor","orcal-motor.fr":"Orcal","globalsuzuki.com":"Suzuki","suzuki.fr":"Suzuki France","tucanourbano.com":"Tucano Urbano","michelin.fr":"Michelin","michelin.com":"Michelin","pirelli.com":"Pirelli","dunlop.eu":"Dunlop","motoblouz.com":"Motoblouz","dafy-moto.com":"Dafy Moto","la-becanerie.com":"La Bécanerie","speedway.fr":"Speedway","cardy.fr":"Cardy","maxxess.fr":"Maxxess","azmotors.fr":"AZ Motors","unobike.com":"Unobike","acmotos.com":"AC Moto","antilock.fr":"Antilock","allopneus.com":"Allopneus","centralepneus.fr":"Centrale Pneus","xlpneus.com":"XL Pneus","oponeo.fr":"Oponeo","neomatic.fr":"Neomatic","team-menduni.com":"Team Menduni","lamaisonduscooter.fr":"La Maison du Scooter","pieces-honda-moto.com":"Pièces Honda Moto","pieces-yam.com":"Pièces Yam","pieces-origine-sym.fr":"Pièces Origine SYM","pieces-kymco.com":"Pièces Kymco","louis-moto.fr":"Louis Moto","louis-moto.com":"Louis Moto","louis.eu":"Louis","tech2roo.com":"Tech2Roo","moraco.fr":"Moraco","all-batteries.fr":"All Batteries","forza125shop.com":"Forza 125 Shop","manualslib.com":"ManualsLib","manualslib.fr":"ManualsLib","scribd.com":"Scribd","leboncoin.fr":"Leboncoin","lacentrale.fr":"La Centrale","lerepairedesmotards.com":"Le Repaire des Motards","moto-net.com":"Moto-Net","team-bhp.com":"Team-BHP","jdpower.com":"J.D. Power","bennetts.co.uk":"Bennetts","autocarindia.com":"Autocar India","1000ps.com":"1000PS","rappel.conso.gouv.fr":"RappelConso","labelmoto.fr":"Label Moto","gorgolis.gr":"Gorgolis"};
function sourceName(url: string): string { try { const host=new URL(url).hostname.toLowerCase().replace(/^www\./, ""); const key=Object.keys(sourceNames).find(k=>host===k||host.endsWith("."+k)); return key?sourceNames[key]:host; } catch { return "Site source"; } }
const b32WrongPriceSource = "https://www.unobike.com/fr/support-arriere-givi-monolock-pour-yamaha-nmax-125-2025-62441.html";
function sourceAnchor(u: unknown, title: string) { const href=safeLink(u); return href ? <a href={href} target="_blank" rel="noopener noreferrer" className="mt-1 block break-words text-xs font-semibold text-orange-700 underline">{sourceName(href)} — {title}</a> : null; }
function renderMount(m: Mount) {
 const d=m.data;
 return <div key={m.observationId} className="mt-2 rounded-lg border border-zinc-200 bg-white p-3 text-sm">
 <p className="font-semibold">{d.reference ? `Support ${d.reference}` : d.description || "Montage à documenter"}</p>
 <p className="text-xs text-zinc-600">Millésimes relevés : {d.years || "non précisés"}. Compatibilité 2027 non confirmée.</p>
 {d.case_id && <p>Top case {d.case_id} : {money(d.case_price)}</p>}
 {isMoney(d.support_price) && <p>Support : {money(d.support_price)}</p>}
 {isMoney(d.support_offer) && <p>Promotion support relevée : {money(d.support_offer)} (à recontrôler)</p>}
 {d.plate && <p>{d.plate}{isMoney(d.plate_extra_price) && d.plate_extra_price !== 0 ? ` · ${money(d.plate_extra_price)}` : ""}</p>}
 {isMoney(d.total) && <p className="font-semibold text-sky-800">Total relevé hors pose : {money(d.total)}</p>}
 {d.note && <p className="text-xs text-zinc-600">{d.note}</p>}{d.other && <p className="text-xs text-zinc-600">{d.other}</p>}
 <OffresReference reference={d.reference} context={d.description} toutes />
 {sourceAnchor(d.compatibility_source,"Compatibilité du montage")}{sourceAnchor(d.price_source,"Prix du support")}{d.case_source === b32WrongPriceSource ? <p className="text-xs text-amber-800">Prix du top case à recontrôler, source tarifaire non confirmée.</p> : sourceAnchor(d.case_source,"Prix du top case")}{sourceAnchor(d.source,"Documentation")}
 </div>;
}
function renderObservation(id: string | undefined) {
 const o=id ? obsById.get(id) : undefined;
 if(!o) return null;
 const raw=o.raw.observation || o.raw;
 return <details className="mt-2 text-xs text-zinc-600"><summary className="cursor-pointer font-semibold text-orange-700">Relevé source et contexte</summary>
 {raw.status && <p>Statut d’origine : {raw.status}</p>}{raw.years && <p>Millésimes relevés : {raw.years}</p>}{raw.date && <p>Date du relevé : {raw.date}</p>}
 {raw.reference_oem && <p>Référence d’origine relevée : {raw.reference_oem}</p>}
 {isMoney(raw.price) && <p>Tarif brut relevé, nature et unité à vérifier : {money(raw.price)}</p>}
 {isMoney(raw.offer) && <p>Offre relevée, à recontrôler : {money(raw.offer)}</p>}
 {raw.contents && <p>{raw.contents}</p>}{raw.note && <p>{raw.note}</p>}
 {sourceAnchor(raw.source,"Consulter la source du relevé")}
 {Array.isArray(raw.offers) && raw.offers.length > 0 && <ul className="mt-2 space-y-2">{raw.offers.map((offer,i)=><li key={i} className="rounded border border-zinc-200 p-2"><p className="font-semibold">{offer.seller || offer.description || "Offre documentée"} — {money(offer.price)}</p>{offer.note && <p>{offer.note}</p>}{offer.date && <p>{offer.date}</p>}{sourceAnchor(offer.url || offer.source,"Source du prix")}</li>)}</ul>}
 </details>;
}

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

const allMotos = [...new Set(
  allProducts.flatMap(p => p.compatibleMotorcycles.map(m => m.motoId))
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
  },
  "honda-pcx-125": {
    "name": "Honda PCX",
    "modelId": "honda-pcx-125-2026"
  },
  "honda-forza-125": {
    "name": "Honda Forza",
    "modelId": "honda-forza-125-2026"
  },
  "yamaha-nmax-125": {
    "name": "Yamaha NMAX",
    "modelId": "yamaha-nmax-125-2026"
  },
  "yamaha-xmax-125": {
    "name": "Yamaha XMAX",
    "modelId": "yamaha-xmax-125-2026"
  },
  "yamaha-rayzr-125": {
    "name": "Yamaha RayZR",
    "modelId": "yamaha-rayzr"
  },
  "piaggio-medley-125": {
    "name": "Piaggio Medley",
    "modelId": "piaggio-medley-125-2026"
  },
  "aprilia-sr-gt-125": {
    "name": "Aprilia SR GT",
    "modelId": "aprilia-sr-gt"
  },
  "zontes-125-x": {
    "name": "Zontes 125 X",
    "modelId": "zontes-125-x"
  },
  "voge-sr1-125": {
    "name": "Voge SR1",
    "modelId": "voge-sr1"
  },
  "voge-sr16-125": {
    "name": "Voge SR16",
    "modelId": "voge-sr16"
  },
  "voge-sr1-adv-125": {
    "name": "Voge SR1 ADV",
    "modelId": "voge-sr1-adv"
  },
  "qjmotor-fort-n-125": {
    "name": "QJMotor Fort N",
    "modelId": "qjmotor-fort-n"
  },
  "qjmotor-atr-125": {
    "name": "QJMotor ATR",
    "modelId": "qjmotor-atr"
  },
  "qjmotor-ltr-125": {
    "name": "QJMotor LTR",
    "modelId": "qjmotor-ltr"
  },
  "sym-jet-x-125": {
    "name": "SYM Jet X",
    "modelId": "sym-jet-x"
  },
  "sym-adx-125": {
    "name": "SYM ADX",
    "modelId": "sym-adx"
  },
  "kymco-sky-town-125": {
    "name": "Kymco Sky Town",
    "modelId": "kymco-sky-town"
  },
  "kymco-downtown-gt-125": {
    "name": "Kymco Downtown GT",
    "modelId": "kymco-downtown-gt"
  },
  "tvs-jupiter-125": {
    "name": "TVS Jupiter",
    "modelId": "tvs-jupiter"
  },
  "tvs-ntorq-125": {
    "name": "TVS NTORQ",
    "modelId": "tvs-ntorq"
  },
  "orcal-vorei-125": {
    "name": "Orcal Vorei",
    "modelId": "orcal-vorei"
  },
  "orcal-arios-plus-125": {
    "name": "Orcal Arios+",
    "modelId": "orcal-arios"
  },
  "honda-sh125i": {
    "name": "Honda SH125i",
    "modelId": "honda-sh125i-2026"
  },
  "honda-sh-mode-125": {
    "name": "Honda SH Mode",
    "modelId": "honda-sh-mode"
  },
  "piaggio-liberty-125": {
    "name": "Piaggio Liberty",
    "modelId": "piaggio-liberty"
  },
  "honda-adv-125": {
    "name": "Honda ADV125",
    "modelId": "honda-adv125-2027"
  },
  "suzuki-burgman-street-125": {
    "name": "Suzuki Burgman Street",
    "modelId": "suzuki-burgman-street"
  }
};

function displayMoto(id: string) {
  return scooterNames[id] ?? motorcycleLinks[id]?.name ?? id.replace(/-/g, " ").toUpperCase();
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
  if (scooterPhotos[motoId]) return media[scooterPhotos[motoId]] || null;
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

export type Params = {
  brand?: string | string[];
  category?: string | string[];
  moto?: string | string[];
  page?: string | string[];
  vehicule?: string | string[];
  q?: string | string[];
  produit?: string | string[];
  revendeur?: string | string[];
};

function param(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

const cleanSearch=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function familyCategory(value:string):string {
  const c=cleanSearch(value);
  if(/pneu/.test(c)) return "Pneus";
  if(/frein|plaquette|disque/.test(c)) return "Freinage";
  if(/filtr|crepin/.test(c)) return "Filtration";
  if(/bougie|allumage/.test(c)) return "Allumage";
  if(/batterie|chargeur/.test(c)) return "Batterie et électricité";
  if(/huile|vidange/.test(c)) return "Huiles et lubrifiants";
  if(/refroidissement/.test(c)) return "Refroidissement";
  if(/courroie|galet|variateur|transmission|embrayage|chaine/.test(c)) return "Transmission";
  if(/bagag|top case|porte paquet/.test(c)) return "Bagagerie";
  if(/tablier|manchon|hiver|poignee chauffante/.test(c)) return "Protection hiver";
  if(/pare brise|bulle/.test(c)) return "Bulles et pare-brise";
  if(/support telephone/.test(c)) return "Supports téléphone";
  if(/antivol|gravage/.test(c)) return "Antivols";
  if(/outillage/.test(c)) return "Outillage";
  if(/nettoyage|entretien/.test(c)) return "Entretien";
  return "Autres accessoires et consommables";
}
function catalogCategory(p:Product):string {
  return familyCategory(p.category || categoryOf(p.compatibleMotorcycles[0]?.part));
}
function catalogMatches(p:Product, fitments=p.compatibleMotorcycles):ProduitMarchand[] {
  if(p.recordType==="documented_specification" || p.family==="Prestation")return [];
  const matches=p.productKind==="pneu_releve"
    ? fitments.flatMap(f=>produitsParReference(f.specification, `${p.brand||""} ${p.modelName||""}`).filter(v=>v.reference===null&&v.categorie==="pneumatiques"))
    : [...produitsParReference(p.reference,`${p.brand||""} ${p.modelName||""}`),...fitments.flatMap(f=>produitsParReference(f.specification,`${p.brand||""} ${p.modelName||""}`))];
  return [...new Map(matches.map(v=>[v.id,v])).values()];
}
const knownMarchandIds=new Set(allProducts.flatMap(p=>catalogMatches(p)).map(p=>p.id));
const categoriesV10=[...new Set([...allProducts.map(catalogCategory),...produitsMarchands.map(p=>familyCategory(p.categorie))])].sort((a,b)=>a.localeCompare(b,"fr"));
const dealersV10=[...new Set(produitsMarchands.flatMap(p=>p.offres.map(o=>o.revendeur)))].sort((a,b)=>a.localeCompare(b,"fr"));
export default async function CataloguePreview({
  searchParams,
  publicScooters = false,
  unified = false,
}: {
  searchParams: Promise<Params>;
  publicScooters?: boolean;
  unified?: boolean;
}) {
  const motos = publicScooters ? allMotos.filter(id => scooterIds.has(id)) : allMotos;
  const products = publicScooters ? allProducts.filter(p => p.scope === "universal_conditional" || p.compatibleMotorcycles.some(f => scooterIds.has(f.motoId))) : allProducts;
  const referenceCount = products.filter(p => p.recordType !== "documented_specification").length;
  const documentationCount = products.length - referenceCount;
  const params = await searchParams;
  const category = param(params.category);
  const moto = param(params.moto);
  const brand = param(params.brand) || (motos.includes(moto) ? moto.split("-")[0] : "");
  const legacy = filterCatalogue(products, scooterIds, motos, {moto,brand,category}, categoryOf);
  const vehicle=param(params.vehicule)==="scooter"?"scooter":param(params.vehicule)==="moto"?"moto":"";
  const q=param(params.q).slice(0,200), requestedProduct=param(params.produit), dealer=param(params.revendeur);
  const validVehicle=(id:string)=>!vehicle||(vehicle==="scooter"?scooterIds.has(id):!scooterIds.has(id));
  const selectedMoto=unified?(motos.includes(moto)&&validVehicle(moto)&&(!brand||moto.startsWith(brand+"-"))?moto:""):legacy.selectedMoto;
  const selectedCategory=unified?(categoriesV10.includes(category)?category:category?familyCategory(category):""):legacy.selectedCategory;
  const motoCategories=legacy.motoCategories;
  const relevantFitments=(p:Product)=>p.compatibleMotorcycles.filter(f=>validVehicle(f.motoId)&&(!brand||f.motoId.startsWith(brand+"-"))&&(!selectedMoto||f.motoId===selectedMoto));
  const matchesText=(s:string)=>!q||cleanSearch(s).includes(cleanSearch(q));
  const selectedOffers=(p:ProduitMarchand)=>!dealer||p.offres.some(o=>o.revendeur===dealer);
  const relevantOffers=(p:Product)=>catalogMatches(p,relevantFitments(p)).filter(o=>(!requestedProduct||o.id===requestedProduct)&&selectedOffers(o));
  const filteredUnified=products.filter(p=>{
    const fitments=relevantFitments(p);
    if(p.scope!=="universal_conditional" && (vehicle||brand||selectedMoto)&&!fitments.length)return false;
    if(selectedCategory&&catalogCategory(p)!==selectedCategory)return false;
    const offers=relevantOffers(p);
    if((dealer||requestedProduct)&&!offers.length)return false;
    return matchesText([`${p.brand} ${p.reference} ${p.modelName||""} ${p.category||""}`,...fitments.map(f=>`${f.part||""} ${f.specification||""} ${displayMoto(f.motoId)}`),...offers.map(titreProduit)].join(" "));
  }).sort((a,b)=>Number(a.recordType==="documented_specification")-Number(b.recordType==="documented_specification"));
  const standalone=unified?produitsMarchands.filter(p=>{
    // Aucun montage inféré : les familles générales restent des produits sans affectation précise.
    const generalEquipment=["outillage","entretien","nettoyage","antivol","support_telephone","support_telephone_accessoire","chargeur_batterie"].includes(p.categorie);
    if(knownMarchandIds.has(p.id)||((selectedMoto||vehicle||brand)&&!generalEquipment))return false;
    return (!requestedProduct||p.id===requestedProduct)&&selectedOffers(p)&&(!selectedCategory||familyCategory(p.categorie)===selectedCategory)&&matchesText(`${titreProduit(p)} ${p.reference||""} ${p.id}`);
  }):[];
  const filtered=unified?filteredUnified:legacy.filtered;
  const universals=unified?[]:legacy.universals;
  const selectedMotoImage = selectedMoto ? photoForMoto(selectedMoto) : null;
  const selectedMotoFiche = selectedMoto && selectedMoto !== "cfmoto-800mt-touring" ? motorcycleLinks[selectedMoto] : null;
  const selectedMounts = mounts.filter(m => m.modelId === selectedMoto);
  const tyreView = scooterIds.has(selectedMoto) && ["Pneus", "Pneus avant", "Pneus arrière"].includes(selectedCategory);
  const referenceResults = filtered.filter(p => p.recordType !== "documented_specification").length;
  const documentationResults = filtered.length - referenceResults;
  const displayFiltered = tyreView ? filtered.filter(p => p.recordType !== "documented_specification") : filtered;
  const perPage=12;
  const combined = [
    ...displayFiltered.filter(p=>p.recordType!=="documented_specification").map(p=>({kind:"catalogue" as const,p})),
    ...standalone.map(p=>({kind:"marchand" as const,p})),
    ...displayFiltered.filter(p=>p.recordType==="documented_specification").map(p=>({kind:"catalogue" as const,p})),
  ];
  const rawPage=Number(param(params.page)), requestedPage=Number.isSafeInteger(rawPage)&&rawPage>0?rawPage:1;
  const totalCount=unified?combined.length:displayFiltered.length;
  const totalPages=Math.max(1,Math.ceil(totalCount/perPage)), currentPage=Math.min(requestedPage,totalPages);
  const visibleProducts=displayFiltered.slice((currentPage-1)*perPage,currentPage*perPage);
  const visibleCombined=combined.slice((currentPage-1)*perPage,currentPage*perPage);
  const visibleReferences=visibleProducts.filter(p=>p.recordType!=="documented_specification");
  const visibleDocumentation=visibleProducts.filter(p=>p.recordType==="documented_specification");
  const pageHref=(nextPage:number)=>{
    const url=new URLSearchParams();
    if(selectedCategory)url.set("category",selectedCategory);
    if(brand)url.set("brand",brand);
    if(selectedMoto)url.set("moto",selectedMoto);
    if(unified){
      if(vehicle)url.set("vehicule",vehicle);if(q)url.set("q",q);
      if(dealer)url.set("revendeur",dealer);if(requestedProduct)url.set("produit",requestedProduct);
    }
    url.set("page",String(nextPage));return "?"+url.toString();
  };
  const categoryHref=(nextCategory:string)=>{
    const url=new URLSearchParams(pageHref(1).split("?")[1]);
    if(nextCategory)url.set("category",nextCategory);else url.delete("category");
    return "?"+url.toString();
  };

  // V6.20 : une seule carte pour les references et les reperes documentaires.
  const renderProductCard = (product: Product) => {
    const familyLabel = productFamily(product);
    const isDocumentation = product.recordType === "documented_specification";
    const hasFitments = product.compatibleMotorcycles.length > 0;
    const visibleFitments = unified ? relevantFitments(product) : product.compatibleMotorcycles.filter(f => f.motoId === selectedMoto);
    const parts = product.category
      ? [product.category]
      : [...new Set(visibleFitments.map(f => categoryOf(f.part)))];
    const previewFitment = visibleFitments.length === 1 ? visibleFitments[0] : undefined;
    const candidate = product.mediaCandidates?.find(a => media[a.fichier]);
    const isUniversal = product.scope === "universal_conditional";
    const price = product.priceObservation;
    const marketRange=unified?rangePrix(relevantOffers(product).flatMap(p=>p.offres.filter(o=>(!dealer||o.revendeur===dealer)&&o.prix!==null).map(o=>String(o.prix).replace(".",",")+" €"))):"";

    if (product.productKind === "pneu_releve") {
      const fitment = previewFitment as (typeof previewFitment & {tyreOffers?:TyreOffer[]});
      const offers = unified ? [...new Map(visibleFitments.flatMap(f=>(f as typeof fitment)?.tyreOffers||[]).map(o=>[o.url+"|"+o.price,o])).values()] : fitment?.tyreOffers || [];
      const prices = [...new Set(offers.map(o=>o.price))];
      return <details key={product.id} className="group min-w-0 self-start overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm open:border-orange-200">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden sm:p-5">
          <div className="min-w-0 flex-1"><p className="text-[11px] font-bold uppercase tracking-wide text-orange-600">{product.brand} · {product.category}</p>
          <h3 className="mt-1 text-base font-bold text-zinc-900">{product.modelName}</h3>
          <p className="mt-1 text-sm font-medium text-zinc-700">{unified?[...new Set(visibleFitments.map(f=>f.specification).filter(Boolean))].join(" · "):fitment?.specification}</p>
          <p className="mt-2 text-sm font-semibold text-sky-800">{unified?(marketRange||rangePrix(offers.filter(o=>safeLink(o.url)).map(o=>o.price))||"Prix non relevé"):prices.join(" / ")}</p><p className="text-xs text-zinc-500">Prix relevés par pneu, hors pose</p>
          <p className="mt-2 text-xs font-medium text-amber-700">Homologation et montage à confirmer</p></div>
          <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl text-orange-700 group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-zinc-100 px-4 pb-5 pt-4 text-sm sm:px-5"><p className="mb-3 text-xs text-zinc-600">Vérifiez la dimension, les indices, la structure, la position et la monte homologuée de votre scooter avant l'achat. Les relevés ne constituent pas une validation de compatibilité 2027.</p>
        {(unified?relevantOffers(product):produitsParReference(fitment?.specification, `${product.brand || ""} ${product.modelName || ""}`).filter(p => p.reference === null && p.categorie === "pneumatiques")).map(p => <OffresProduit key={p.id} id={p.id} toutes lienCatalogue={false} filtre={unified?dealer:undefined} embedded={unified} />)}
        {offers.map((o,i)=><div key={i} className="mb-2 rounded-lg border border-zinc-200 p-3"><p className="font-semibold">{o.label}</p><p>{o.price}</p>{sourceAnchor(o.url,"Consulter le relevé vendeur")}{o.note && <p className="mt-1 text-xs text-zinc-600">{o.note}</p>}</div>)}</div>
      </details>;
    }


    // LABELMOTO_CATALOGUE_V5_ACCORDIONS : présentation compacte, données V4 préservées.
    // LABELMOTO_CATALOGUE_V51_DESKTOP : colonnes indépendantes et association unique directe dès sm, mobile inchangé.
    return (
      <details key={product.id}
        className="group min-w-0 self-start overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm open:border-orange-200">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-orange-600 [&::-webkit-details-marker]:hidden sm:p-5">
          {candidate && <Image src={media[candidate.fichier]} alt="Visuel documentaire à contrôler" width={64} height={64} unoptimized className="h-16 w-16 shrink-0 object-contain" />}
          <div className="min-w-0 flex-1">
            <p className={`text-[11px] font-bold uppercase tracking-wide ${isDocumentation ? "text-zinc-600" : "text-orange-600"}`}>
              {isDocumentation ? "Entretien · repère documentaire" : isUniversal ? "Universel · montage conditionnel" : `${product.brand} · ${familyLabel}`}
            </p>
            <h3 className="mt-1 break-words text-base font-bold leading-snug text-zinc-900">
              {isDocumentation ? (previewFitment?.part || productTitle(product, parts)) : productTitle(product, parts)}
            </h3>
            {unified?<><p className="mt-1 text-xs text-zinc-600">{parts.join(" · ")}</p>{marketRange?<p className="mt-2 font-bold text-sky-800">{marketRange}</p>:<p className="mt-2 text-xs text-zinc-500">Détails et relevés à consulter</p>}</>:<>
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
            {price && isMoney(price.amountTtcEur) && <p className="mt-2 text-sm font-semibold text-sky-800">{money(price.amountTtcEur)} <span className="text-xs font-normal text-zinc-600">{price.unit || "tarif relevé"} · à recontrôler</span></p>}
            {previewFitment?.observedPriceContext && <p className="mt-2 text-xs text-zinc-600">Indication tarifaire relevée : {previewFitment.observedPriceContext} (nature et unité à vérifier)</p>}
            </>}
            <p className="mt-2 text-xs font-medium text-amber-700">
              {isDocumentation ? "Repère documentaire à confirmer" : "Montage à vérifier"}
            </p>
          </div>
          <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl font-normal leading-none text-orange-700 transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-zinc-100 px-4 pb-5 pt-4 sm:px-5">
        {unified&&product.reference&&<p className="mb-2 text-sm font-semibold">Référence : {product.reference}</p>}
        <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {familyLabel === "Prestation"
            ? "Conditions et prestataire à confirmer avant commande."
            : product.recordType === "documented_specification"
            ? "Informations d’entretien issues de la fiche V2 : montant, quantité et périodicité à interpréter selon la prestation. Ce bloc ne correspond pas nécessairement à un produit achetable."
            : "Référence et compatibilité à vérifier avant toute utilisation."}
        </div>

        {!isDocumentation && familyLabel !== "Prestation" && (unified?relevantOffers(product).map(p=><OffresProduit key={p.id} id={p.id} toutes lienCatalogue={false} filtre={dealer} embedded/>):<OffresReference reference={product.reference} context={`${product.brand || ""} ${product.modelName || ""}`} toutes />)}
        {candidate && <div className="mt-3"><Image src={media[candidate.fichier]} alt="Visuel documentaire" width={400} height={240} unoptimized className="mx-auto h-40 w-full object-contain" /><p className="text-xs text-zinc-500">Visuel de travail. Produit seul ou montage selon la source ; droits à confirmer.</p>{sourceAnchor(candidate.source,"Source du visuel")}</div>}
        {price && <div className="mt-3 text-sm">{unified&&isMoney(price.amountTtcEur)&&<p>Prix relevé : {money(price.amountTtcEur)} · {price.unit||"unité à vérifier"}</p>}{isMoney(price.promotionEur) && <p>Promotion relevée : {money(price.promotionEur)} (non garantie)</p>}{price.source === b32WrongPriceSource && product.reference === "B32" ? <p className="text-xs text-amber-800">Prix à recontrôler, source tarifaire non confirmée.</p> : sourceAnchor(price.source,"Prix relevé (à recontrôler)")}</div>}
        {isUniversal && <div className="mt-3 text-sm"><p>{product.universalConditions}</p>{product.mountingSystem && <p>Système : {product.mountingSystem}</p>}{product.plateEvidence && <p>{product.plateEvidence}</p>}{product.category === "Top cases" && selectedMoto && <div className="mt-3"><h4 className="font-semibold">Montage pour {displayMoto(selectedMoto)}</h4>{selectedMounts.some(m => m.caseProductId === product.id) ? selectedMounts.filter(m => m.caseProductId === product.id).map(renderMount) : <p>Montage spécifique non documenté pour ce coffre. Cela ne prouve pas une incompatibilité.</p>}</div>}</div>}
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
                  {m.observedPriceContext && <p className="mt-2 text-xs text-zinc-600">Indication tarifaire du relevé : {m.observedPriceContext}. Nature, unité et attribution à vérifier.</p>}
                  {m.observationId && <p className="mt-2 text-xs font-medium text-amber-800">{m.year2027Confirmed ? "Millésime 2027 indiqué dans le relevé" : "Compatibilité 2027 non confirmée"}</p>}
                  {renderObservation(m.observationId)}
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
                      {sourceName(sourceLinkFromNote(m.sourceNote)!)} — Documentation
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

        {product.sourceUrl?.startsWith("https://") && (
          <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer"
            className="mt-4 block text-xs font-semibold text-orange-700 underline">
            {sourceName(product.sourceUrl!)} — Source à recontrôler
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
            {unified?"Label Moto":publicScooters ? "LabelMoto — Catalogue scooters" : "Label Moto — Prévisualisation locale, scooters 2027"}
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Consommables & accessoires moto
          </h1>
          <p className="mt-3 max-w-3xl text-zinc-600">
            Recherchez un consommable, un accessoire ou les références associées à votre moto ou scooter.
          </p>
          <p className="mt-2 text-sm font-semibold text-amber-700">
            Prix indicatifs et compatibilités à vérifier avant toute commande.
          </p>
        </div>

        {unified?<FiltresUnifies key={[vehicle,brand,selectedMoto,selectedCategory,q,dealer,requestedProduct].join("|")} vehicles={allMotos.map(id=>({id,name:displayMoto(id),brand:id.split("-")[0],type:scooterIds.has(id)?"scooter":"moto"}))} categories={categoriesV10} dealers={dealersV10} initial={{vehicle,brand,moto:selectedMoto,category:selectedCategory,query:q||(requestedProduct?produitsMarchands.find(p=>p.id===requestedProduct)?.nom||"":"") ,dealer}}/> : <>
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
            <p className="text-3xl font-bold">{selectedMoto ? filtered.length + universals.length : "—"}</p>
            <p className="text-sm text-zinc-500">{selectedMoto ? "Résultats pour cette moto" : "Choisissez une moto"}</p>
          </div>
        </div>

        {process.env.NODE_ENV === "development" && <p className="mb-4 text-sm text-zinc-600"><a href="/entretien/consommables#offres-marchandes" className="font-semibold text-sky-700 underline underline-offset-2">Rechercher un produit et comparer toutes les offres marchandes</a> dans le catalogue principal.</p>}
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

        </>}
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
                    unoptimized={selectedMotoImage.startsWith("data:")}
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
                {scooterIds.has(selectedMoto) && <p className="mt-2 text-xs font-semibold text-amber-800">Millésimes des relevés variables. Aucune compatibilité 2027 présumée.</p>}
                <p className="mt-2 text-sm text-zinc-600">
                  {referenceResults} {referenceResults > 1 ? "références identifiées" : "référence identifiée"} et {documentationResults} {documentationResults > 1 ? "repères d’entretien V2" : "repère d’entretien V2"} avec les filtres actuels.
                  {universals.length > 0 && ` ${universals.length} équipements universels à montage conditionnel.`} Les repères ne sont pas des produits commercialement validés. Compatibilités à confirmer.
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

          </section>
        )}

        {unified?<section id="offres-marchandes" className="scroll-mt-24">
          <div id="catalogue-resultats" className="scroll-mt-24"/>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">Résultats ({totalCount})</h2>{requestedProduct&&<a href="/entretien/consommables" className="text-sm font-semibold text-sky-700 underline">Voir tout le catalogue</a>}</div>
          {!!dealer&&<p className="mb-3 text-xs text-zinc-600">Offres V9 relevées chez {dealer}. Les relevés documentaires d’autres vendeurs restent signalés comme sources.</p>}
          {tyreView&&Object.keys(tyreSpecs[selectedMoto]||{}).length>0&&<details className="mb-3 rounded-xl border bg-white p-3 text-sm"><summary className="cursor-pointer font-bold">Dimensions et indices relevés</summary>{Object.entries(tyreSpecs[selectedMoto]||{}).map(([c,v])=><div key={c} className="mt-2"><strong>{c}</strong> : {v.dimensions.join(" / ")}{v.minimum?" · "+v.minimum:""}{v.warning&&<p className="text-amber-800">{v.warning}</p>}</div>)}</details>}
          {totalCount===0?<p className="rounded-xl bg-white p-5 text-sm text-zinc-700">Aucun résultat pour ces filtres. Essaie une autre catégorie ou retire le filtre du modèle pour consulter les produits sans affectation validée.</p>:<div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">{visibleCombined.map(item=>item.kind==="catalogue"?renderProductCard(item.p):<OffresProduit key={item.p.id} id={item.p.id} toutes lienCatalogue={false} filtre={dealer} compact />)}</div>}
          {!requestedProduct&&<details className="mt-5 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-bold">Relevés documentaires centralisés — compatibilité à confirmer</summary>
            {associationsDocumentaires.filter(a=>(!selectedMoto||a.model===selectedMoto)&&(!brand||a.model.startsWith(brand+'-'))&&(!vehicle||vehicle==='scooter')&&(!selectedCategory||familyCategory(a.category)===selectedCategory)&&matchesText([a.label,a.reference,a.description,a.model].join(' '))).map((a,i)=>{
              const raw=offresDocumentaires[a.id];const o=raw?resolveCentralOffer(raw):undefined;
              if(!o?.url||!/^https?:\/\//i.test(o.url)||(dealer&&o.seller!==dealer))return null;
              return <div key={a.id+'-'+i} className="mt-2 border-t pt-2 text-sm"><strong>{a.label} {a.reference||''}</strong><p>{a.model} · {a.description}</p><a href={o.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline">{o.seller||'Source'} · {o.price||'Prix à consulter'} ↗</a><p className="text-xs text-zinc-600">{o.origin} {o.note}</p></div>;
            })}</details>}
          {!requestedProduct&&<details className="mt-5 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-bold">Registre V27 — références et relevés documentaires</summary>
            {getV27CatalogueEntries(selectedMoto||undefined).filter(a=>(!brand||a.model.startsWith(brand+'-'))&&(!vehicle||vehicle==='scooter')&&(!selectedCategory||familyCategory(a.category)===selectedCategory)&&matchesText([a.label,a.reference,a.description,a.model].join(' '))).map((a,i)=>{
              const offers=a.offers.map(resolveCentralOffer).filter(o=>o&&(!dealer||o.seller===dealer));
              if(dealer&&!offers.length)return null;
              return <div key={a.productId+'-'+a.model+'-'+i} className="mt-2 border-t pt-2 text-sm"><strong>{a.label} {a.reference}</strong><p>{a.model} · {a.description}</p>{offers.map((o,j)=>o?.url?<div key={j}><a href={o.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline">{o.seller} · {o.price||'Prix à consulter'} ↗</a><p className="text-xs text-zinc-600">{o.note}</p></div>:null)}</div>;
            })}</details>}
          {totalPages>1&&<nav aria-label="Pagination du catalogue" className="mt-5 flex items-center justify-between rounded-xl border bg-white p-3 text-sm"><span>Page {currentPage}/{totalPages}</span><div className="flex gap-3">{currentPage>1&&<a className="font-semibold text-orange-700" href={pageHref(currentPage-1)}>Précédent</a>}{currentPage<totalPages&&<a className="font-semibold text-orange-700" href={pageHref(currentPage+1)}>Suivant</a>}</div></nav>}
          {selectedMounts.length>0&&selectedCategory==="Bagagerie"&&<details className="mt-5 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-semibold text-orange-700">Montages de top case et budget hors pose</summary>{selectedMounts.map(renderMount)}</details>}
        </section>:<>
        <div id="catalogue-resultats" className="scroll-mt-24" />
        {!selectedMoto ? (
          <section aria-label="Choisir une moto" className="rounded-2xl border border-zinc-200 bg-white px-5 py-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-zinc-900">Choisissez votre moto pour afficher ses consommables.</p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
              Sélectionnez une marque et un modèle ci-dessus. Vous retrouverez ses références identifiées et ses repères d’entretien V2, filtrables par catégorie.
            </p>
          </section>
        ) : filtered.length === 0 && universals.length === 0 ? (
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
            {tyreView && <section className="rounded-xl border border-zinc-200 bg-white p-4"><h2 className="font-bold text-zinc-900">Dimensions relevées</h2><div className="mt-2 grid gap-2 sm:grid-cols-2">{Object.entries(tyreSpecs[selectedMoto] || {}).filter(([category])=>selectedCategory === "Pneus" || selectedCategory === category).map(([category, spec])=><div key={category}><p className="font-semibold text-sm">{category}</p><p className="text-sm">{spec.dimensions.join(" / ") || "À confirmer"}{spec.minimum ? ` · indice relevé ${spec.minimum}` : ""}</p>{spec.warning && <p className="mt-1 text-sm text-amber-800">{spec.warning}</p>}</div>)}</div><p className="mt-2 text-xs text-zinc-600">Références commerciales ci-dessous, lorsqu'elles sont documentées. Vérifiez la monte homologuée de votre millésime.</p>{referenceResults === 0 && <p className="mt-2 text-sm font-semibold text-amber-800">Aucune référence commerciale suffisamment documentée pour ce filtre.</p>}</section>}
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
            {!tyreView && visibleDocumentation.length > 0 && (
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

        {(tyreView ? displayFiltered.length > perPage : displayFiltered.length > 0) && (
          <nav aria-label="Pagination du catalogue" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">
            <p className="text-zinc-600">
              {((currentPage - 1) * perPage) + 1}–{Math.min(currentPage * perPage, displayFiltered.length)} sur {displayFiltered.length} résultats · Page {currentPage}/{totalPages}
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

        {selectedMoto && universals.length > 0 && <section aria-labelledby="universal-title" className="mt-8"><h2 id="universal-title" className="text-xl font-bold">Équipements universels et adaptables</h2><p className="mb-3 text-sm text-zinc-600">Produits indépendants du scooter. Un support, une platine ou une vérification de montage peuvent être nécessaires.</p><div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">{universals.map(renderProductCard)}</div></section>}
        {selectedMounts.length > 0 && selectedCategory === "Bagagerie" && <details className="mt-6 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-semibold text-orange-700">Montages de top case et budget hors pose ({selectedMounts.length})</summary>{selectedMounts.map(renderMount)}</details>}

        </>}
        {unified?<details className="mt-6 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-semibold">Illustrations et matériel de nos guides</summary><MaterielEntretienVisuels /></details>:<MaterielEntretienVisuels />}

        <footer className="mt-10 border-t pt-5 text-xs text-zinc-500">
          Catalogue documentaire. Aucune vente en ligne.
          Consommables issus des fiches V2 ; autres références étudiées en complément du guide Première moto.
          Aucune compatibilité ni référence n'est certifiée par LabelMoto à ce stade.
        </footer>
      </div>
    </main>
  );
}
