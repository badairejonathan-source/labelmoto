export type Fitment = {
  motoId: string; part?: string | null; specification?: string | null;
  replacementInterval?: string | null; observedPrice?: string | null; observedPriceContext?: string | null;
  sourceType?: string | null; sourceNote?: string | null; note?: string | null;
  fitmentStatus?: string | null; observationId?: string; year2027Confirmed?: boolean;
};
export type Product = {
  id: string; brand: string; reference: string; publicationStatus: string; verificationStatus: string;
  compatibleMotorcycles: Fitment[]; family?: "Consommable" | "Accessoire" | "Prestation";
  category?: string; modelName?: string; productKind?: string;
  recordType?: "documented_specification" | "reference_from_sheet_pending_review";
  compatibilityNote?: string; standardNote?: string; sourceUrl?: string; articleSource?: string;
  scope?: string; universalConditions?: string; mountingSystem?: string; plateEvidence?: string;
  mediaCandidates?: {fichier:string;source?:string}[];
  priceObservation?: {amountTtcEur?:number;promotionEur?:number;unit?:string;source?:string};
};
type Amount = number | string | null;
export type Mount = {observationId:string;modelId:string;supportProductId:string|null;caseProductId:string|null;data:{reference?:string;description?:string;years?:string;case_id?:string;case_price?:Amount;support_price?:Amount;support_offer?:Amount;plate?:string;plate_extra_price?:Amount;total?:Amount;note?:string;other?:string;compatibility_source?:string;price_source?:string;case_source?:string;source?:string}};
type Raw = {status?:string;years?:string;date?:string;reference_oem?:string;price?:Amount;offer?:Amount;contents?:string;note?:string;source?:string;offers?:{seller?:string;description?:string;price?:Amount;note?:string;date?:string;url?:string;source?:string}[];description?:string;category?:string};
export type Observation = {id:string;modelId:string|null;disposition:string;raw:Raw & {observation?:Raw}};
const articleFamilies: Record<string, string[]> = {"Transmission": ["Transmission", "Courroies", "Galets", "Guides de variateur", "Embrayage", "Filtres CVT", "Chaînes et transmissions"], "Freinage": ["Freinage", "Plaquettes avant", "Plaquettes arrière", "Freins arrière", "Disques avant", "Disques arrière", "Plaquettes de frein"], "Pneus": ["Pneus", "Pneus avant", "Pneus arrière"], "Batteries": ["Batteries"], "Moteur et fluides": ["Moteur et fluides", "Huiles moteur", "Filtres à huile et crépines", "Filtres à huile", "Huiles de transmission", "Filtres à air", "Filtres à essence", "Bougies", "Liquides de frein", "Liquides de refroidissement", "Joints de vidange"], "Bagagerie": ["Bagagerie", "Top cases", "Supports de top case", "Porte-bagages", "Porte-bagages adaptable", "Porte-paquets OEM", "Poignée arrière OEM", "Top case OEM"], "Protection et confort": ["Pare-brise", "Bulle courte", "Tablier", "Tablier porté", "Manchons adaptables", "Poignées chauffantes adaptables", "Poignées chauffantes", "Pack hiver", "Crash bars"], "Autres": ["Autres", "Autres consommables", "Kits d'entretien", "Supports téléphone", "Antivols", "Intercoms", "Gants moto", "Gravage moto", "Accessoires OEM"]};
export function familyOf(category:string):string {
 if(Object.prototype.hasOwnProperty.call(articleFamilies,category)) return category;
 return Object.keys(articleFamilies).find(f=>articleFamilies[f].includes(category)) || "Autres";
}
export function filterCatalogue(products:Product[], scooterIds:Set<string>, motos:string[], params:{moto:string;brand:string;category:string}, categoryOf:(p:string|null|undefined)=>string){
 const selectedMoto=motos.includes(params.moto)&&(!params.brand||params.moto.startsWith(params.brand+"-"))?params.moto:"";
 const specific=selectedMoto?products.filter(p=>p.compatibleMotorcycles.some(f=>f.motoId===selectedMoto)):[];
 const common=selectedMoto&&scooterIds.has(selectedMoto)?products.filter(p=>p.scope==="universal_conditional"):[];
 const categories=(p:Product)=>p.category?[p.category]:[...new Set(p.compatibleMotorcycles.filter(f=>f.motoId===selectedMoto).map(f=>categoryOf(f.part)))];
 const available=new Set([...specific,...common].flatMap(categories).map(familyOf));
 const motoCategories=Object.keys(articleFamilies).filter(f=>available.has(f));
 const requested=Object.keys(articleFamilies).includes(params.category)||Object.values(articleFamilies).some(c=>c.includes(params.category))?familyOf(params.category):"";
 const selectedCategory=selectedMoto&&params.category&&requested?requested:"";
 const includes=(p:Product)=>!selectedCategory||categories(p).some(c=>familyOf(c)===selectedCategory);
 const filtered=specific.filter(includes).sort((a,b)=>Number(a.recordType==="documented_specification")-Number(b.recordType==="documented_specification"));
 const universals=common.filter(includes);
 return {selectedMoto,selectedCategory,motoCategories,filtered,universals};
}
