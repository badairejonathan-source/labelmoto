// Présentation uniquement : aucun prix ni rapprochement de compatibilité inventé.
import { produitsParReference, parId, type ProduitMarchand } from '@/lib/labelmoto-offres-v9';

export type OffreFiche = { seller?: string; price?: string; url?: string; note?: string; origin?: string; pays?: string|null };
export function amounts(value?: string): number[] {
  // Montants affichés au début du prix ; exclure les indications sans montant
  // et ne jamais lire une dimension, une année ou une référence comme un prix.
  const match=(value||'').match(/^\s*(\d+(?:[,.]\d{1,2})?)\s*(?:€?\s*[–—-]\s*(\d+(?:[,.]\d{1,2})?)\s*)?€/);
  if(!match) return [];
  return match.slice(1).filter(Boolean).map(v=>Number(v.replace(',','.'))).filter(v=>Number.isFinite(v)&&v>0);
}
export function rangePrix(values: (string|undefined)[]): string {
  const n=values.flatMap(amounts);
  if(!n.length)return '';
  const format=(v:number)=>v.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const min=Math.min(...n), max=Math.max(...n);
  return min===max?format(min)+' €':format(min)+' – '+format(max)+' €';
}
const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function matchesFiche(reference: unknown, description: unknown, context: unknown): ProduitMarchand[] {
  // Chaque code doit figurer explicitement dans le relevé : pas de recherche par famille seule.
  const found=[...produitsParReference(reference,context),...produitsParReference(description,context)];
  return Array.from(new Map(found.map(p=>[p.id,p])).values());
}
export function offresMarchandesFiche(products: ProduitMarchand[]): OffreFiche[] {
  return products.flatMap(p=>p.offres.map(o=>({
    seller:o.revendeur, pays:o.pays, price:o.prix===null?undefined:o.prix.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €',
    url:o.url, origin:o.historique?'Relevé historique': 'Relevé du '+o.date, note:[o.note,'Stock, livraison et prix actuel à vérifier'].filter(Boolean).join(' · ')
  })));
}
export function selectFicheOffers(offers: OffreFiche[]): {main: OffreFiche[]; other: OffreFiche[]} {
  const unique=new Map<string,OffreFiche>();
  // Les nouveaux liens sont ajoutés en dernier ; si une URL est la même,
  // conserver les notes et le prix sourcé plutôt que répéter une ligne.
  for(const raw of offers) {
    const o=resolveCentralOffer(raw); if(!o)continue;
    if(!o.url||!/^https?:\/\//i.test(o.url))continue;
    const previous=unique.get(o.url);
    if(previous){
      const hasPrice=amounts(o.price).length>0;
      unique.set(o.url,{...previous,...o,price:hasPrice?o.price:previous.price||o.price,origin:hasPrice&&o.price!==previous.price?o.origin:[...new Set([previous.origin,o.origin].filter(Boolean))].join(' · '),note:[...new Set([previous.note,o.note].filter(Boolean))].join(' · ')});
    } else unique.set(o.url,o);
  }
  const sorted=[...unique.values()].sort((a,b)=>(amounts(a.price)[0]??Infinity)-(amounts(b.price)[0]??Infinity));
  const main: OffreFiche[]=[];
  const add=(o:OffreFiche)=>{if(main.length<5&&!main.some(v=>norm(v.seller||v.url||'')===norm(o.seller||o.url||'')))main.push(o);};
  for(const country of ['FR','other']) {
    let count=0;
    for(const o of sorted.filter(o=>o.pays && (country==='FR'?o.pays==='FR':o.pays!=='FR'))) {
      const before=main.length;add(o);if(main.length>before&&++count===2)break;
    }
  }
  for(const o of sorted)add(o);
  main.sort((a,b)=>(amounts(a.price)[0]??Infinity)-(amounts(b.price)[0]??Infinity));
  return {main,other:sorted.filter(o=>!main.includes(o))};
}

// V11 : dédoublonnage de présentation au sein d'un même menu.
// Deux listes identiques ne suffisent pas : une spécification explicite
// commune est requise, sans référence, produit, axe ou millésime contradictoire.
export type FicheEntry = {title:string; references:string[]; information:string[]; notes:string[]; sources:string[]; offers:OffreFiche[]; products:ProduitMarchand[]};
export function mergeRepeatedFicheEntries(entries: FicheEntry[]): FicheEntry[] {
  const unique=<T,>(items:T[]):T[]=>[...new Set(items)];
  const copy=(e:FicheEntry):FicheEntry=>({...e,references:[...e.references],information:[...e.information],notes:[...e.notes],sources:[...e.sources],offers:[...e.offers],products:[...e.products]});
  // Prix et URL exacts : ne pas assimiler deux conditionnements ou deux relevés différents.
  const offerSignature=(e:FicheEntry)=>{
    const valid=e.offers.filter(o=>o.url&&/^https?:\/\//i.test(o.url)&&o.price?.trim());
    return unique(valid.map(o=>JSON.stringify([o.url,o.price?.trim().replace(/\s+/g,' '),norm(o.seller||'')]))).sort();
  };
  const setsEqual=(a:string[],b:string[])=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  const axle=(title:string)=>/(?:^|\W)(?:av|avant)(?:$|\W)/i.test(title)?'av':/(?:^|\W)(?:ar|arri[eè]re)(?:$|\W)/i.test(title)?'ar':'';
  const years=(v:string)=>unique(v.match(/\b20\d{2}\b/g)||[]).sort();
  function same(a:FicheEntry,b:FicheEntry):boolean {
    if(a.references.length||b.references.length||a.products.length||b.products.length)return false;
    if(axle(a.title)!==axle(b.title)||!setsEqual(years(a.title),years(b.title)))return false;
    const sigA=offerSignature(a),sigB=offerSignature(b);
    // Au moins deux offres documentées identiques, et TOUS les liens valides identiques.
    // Un simple lien catalogue commun n'est pas un identifiant de produit.
    if(sigA.length<2||!setsEqual(sigA,sigB))return false;
    const urls=(e:FicheEntry)=>unique(e.offers.filter(o=>o.url&&/^https?:\/\//i.test(o.url)).map(o=>o.url!)).sort();
    if(!setsEqual(urls(a),urls(b)))return false;
    const common=a.information.some(i=>norm(i).length>=16&&b.information.some(j=>norm(i)===norm(j)));
    return common;
  }
  const output:FicheEntry[]=[];
  for(const e of entries){
    const existing=output.find(a=>same(a,e));
    if(!existing){output.push(copy(e));continue;}
    // Garder le premier libellé, toutes les précisions distinctes et l'intégralité des preuves.
    existing.information=unique([...existing.information,...e.information]);
    existing.notes=unique([...existing.notes,...e.notes,...(norm(existing.title)!==norm(e.title)?['Autre intitulé du relevé : '+e.title]:[])]);
    existing.sources=unique([...existing.sources,...e.sources]);
    existing.offers.push(...e.offers);
  }
  return output;
}

// V13 : regroupement visuel par axe et dimension, pas par identité produit.
export function groupTyreEntries(entries:FicheEntry[]):FicheEntry[] {
  const result:FicheEntry[]=[];
  const groups=new Map<string,FicheEntry>();
  for(const e of entries){
    const title=norm(e.title);
    const axle=['av','pneuavant'].includes(title)?'av':['ar','pneuarriere'].includes(title)?'ar':'';
    const dimensions=[...new Set(e.information.flatMap(v=>Array.from(v.matchAll(/\b(\d{2,3})\s*\/\s*(\d{2})\s*[-Rr]\s*(\d{2})\b/g),m=>m[1]+'/'+m[2]+'-'+m[3])))];
    if(!axle||dimensions.length!==1||e.references.length||e.products.length||/\b20\d{2}\b/.test(e.information.join(' '))){result.push(e);continue;}
    const key=axle+':'+dimensions[0];
    const prior=groups.get(key);
    if(!prior){const g={...e,title:axle==='av'?'Pneu avant':'Pneu arrière',information:[...e.information],notes:[...e.notes],sources:[...e.sources],offers:[...e.offers]};groups.set(key,g);result.push(g);continue;}
    prior.information=[...new Set([...prior.information,...e.information])];
    prior.notes=[...new Set([...prior.notes,...e.notes])];
    prior.sources=[...new Set([...prior.sources,...e.sources])];
    prior.offers.push(...e.offers);
  }
  return result;
}
export function selectTyreOffers(offers:OffreFiche[]):{main:OffreFiche[];other:OffreFiche[]} {
  const unique=new Map<string,OffreFiche>();
  for(const raw of offers){const o=resolveCentralOffer(raw);if(!o)continue;if(!o.url||!/^https?:\/\//i.test(o.url))continue;
    const key=JSON.stringify([o.url,norm(o.seller||''),o.price?.trim()]);const prev=unique.get(key);
    unique.set(key,prev?{...prev,note:[...new Set([prev.note,o.note].filter(Boolean))].join(' · '),origin:[...new Set([prev.origin,o.origin].filter(Boolean))].join(' · ')}:o);
  }
  return {main:[...unique.values()],other:[]};
}
export function estimatedOfferRange(values:(string|undefined)[]):string {
  return rangePrix(values.filter(v=>/^\s*[≈~]/.test(v||'')).map(v=>v!.replace(/^\s*[≈~]\s*/,'')));
}

// V15 : associations stables produit / marchand, issues des URL exactes du relevé.
const legacyBindings: Record<string,[string,string]> = {
  "https://www.cardy.fr/196583-vente-bougie-ngk-lmar8l-9-moto.html": [
    "ngk-lmar8l-9",
    "Cardy"
  ],
  "https://www.la-becanerie.com/batterie-yuasa-ytz7v-12v-6-ah-prete-a-l-emploi.html": [
    "yuasa-ytz7v",
    "La Bécanerie"
  ],
  "https://www.tech2roo.com/liquide-de-refroidissement/20735-liquide-de-refroidissement-ipone-radiator-liquid-1l-3700142300446.html": [
    "ipone-radiator-liquid-1l",
    "Tech2Roo"
  ],
  "https://www.la-becanerie.com/courroie-de-transmission-1a011455-origine-piaggio-125-medley-16-125-vespa-gts-16-.html": [
    "piaggio-1a011455",
    "La Bécanerie"
  ],
  "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html": [
    "ipone-brake-dot4-500ml",
    "Speedway"
  ],
  "https://www.tech2roo.com/liquide-de-refroidissement/100493-liquide-de-refroidissement-motul-motocool-factory-line-1l-3374650326870.html": [
    "motul-motocool-factory-line-1l",
    "Tech2Roo"
  ],
  "https://www.3as-racing.com/galet-rouleau-19x17-origine-piaggio-125-150-medley-2020-2025-p-729408": [
    "piaggio-cm308506",
    "3AS Racing"
  ],
  "https://arnoroule.fr/accueil/236900289-filtre-a-air-origine-piaggio-125-sr-gt-2021-medley-2020-a-2021-1a016566-.html": [
    "piaggio-1a016566",
    "Arnoroule"
  ]
};
const blockedOfferUrls = new Set<string>(["https://www.moraco.fr/vehicle/?previous_category_id=313&vehicle=W6378%24", "https://catalogue.riderz.fr/m/50cc-maxi-scooter_honda_pcx-125-2026_2026"]);
export function resolveCentralOffer(o: OffreFiche): OffreFiche | undefined {
  if (/historique/i.test(o.seller||'') || /(?:relevé historique|source historique associée)/i.test(o.origin||'')) return undefined;
  if (!o.url || blockedOfferUrls.has(o.url)) return undefined;
  const binding=legacyBindings[o.url];
  if (!binding) return {...o,price:o.price?.replace(/[≈~\s]/g,'')?o.price:undefined};
  const product=parId.get(binding[0]);
  const offers=product?.offres.filter(v=>v.revendeur===binding[1]) || [];
  if (!product || offers.length!==1) return undefined;
  const current=offresMarchandesFiche([{...product,offres:offers}])[0];
  return current.url && !blockedOfferUrls.has(current.url) && !/historique/i.test(current.origin||'') ? current : undefined;
}
