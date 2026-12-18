// LABEL MOTO V27 — local preview only. Exact model associations; never infer fitment.
import rawRegistry from '@/data/scooter-consumables-v27.json';
import type { ScooterSection, ScooterConsumable } from '@/lib/scooter-sheet-blocks';
import type { DocumentaryPrice, DocumentaryOffer } from '@/lib/scooter-sheet-documentary-prices';

type Association = {model_id:string; menu_id:string; scope:string; statut:string};
type Offer = {vendeur:string; url:string; prix_eur:number|null; base_prix:string; model_ids:string[]; note:string; controle:string};
type Product = {id:string; designation:string; reference:string; associations:Association[]; offers:Offer[]; preuves:string[]; note:string};
const products: Product[] = rawRegistry.products;
export type V27Price = DocumentaryPrice & { v27?:true; proofUrls?:string[]; summaryPrice?:string; uncertain?:boolean };
const clean = (s?:string|null) => (s || '').trim().toUpperCase().replace(/[\s-]/g,'');
const compact = (values:(string|undefined|null)[]) => Array.from(new Set(values.filter((s):s is string=>!!s?.trim()))).join(' · ');
const urls = (values:(string|undefined)[]) => Array.from(new Set(values.filter((s):s is string=>!!s && /^https?:\/\//i.test(s))));
const labelStatus = (status:string) => status.startsWith('documenté_') ? `Documenté en ${status.slice(-4)}` : status==='compatibilite_annoncee_vendeur' ? 'Compatibilité annoncée par le vendeur' : 'Compatibilité à confirmer — piste documentaire uniquement';
const titles:Record<string,string> = {air:'Filtre à air',admission:'Filtre à air',filtre_air:'Filtre à air',bougie:'Bougie',allumage:'Bougie et allumage',courroie:'Courroie',galets:'Galets',guides:'Guides de variateur',transmission:'Transmission — autres pièces',huile:'Huile moteur et joints',huile_moteur:'Huile moteur et joints',pont:'Huile de transmission',huile_pont:'Huile de transmission',filtre_huile_crepine:'Filtre à huile et crépine','filtre-huile':'Filtre à huile','filtre-dct':'Filtre de boîte DCT',freinage:'Freinage',pneus:'Pneumatiques',batterie:'Batterie',accessoires:'Accessoires et équipements'};
function targetMenu(p:Product,a:Association,sections:ScooterSection[]):string {
  const id=a.menu_id, names=sections.map(s=>s.id), d=p.designation.toLowerCase();
  let choices:string[]=[id];
  if (['air','admission','filtre_air'].includes(id)) choices=[id,'filtre_air','admission','air'];
  else if (['bougie','allumage'].includes(id)) choices=[id,'bougie','allumage'];
  else if (['huile_pont','pont'].includes(id)) choices=[id,'huile_pont','pont'];
  else if (['filtre_huile_crepine','filtre-huile'].includes(id)) choices=[id,'filtre_huile_crepine','filtre-huile','huile'];
  else if (id==='huile') choices=/filtre|crépine|crepine/.test(d) ? ['filtre_huile_crepine','filtre-huile','huile','huile_moteur'] : ['huile','huile_moteur'];
  else if (['courroie','galets','guides','transmission'].includes(id)) {
    const preferred=/courroie/.test(d)?'courroie':/guide|patin/.test(d)?'guides':/galet/.test(d)?'galets':id;
    choices=preferred==='transmission'?['transmission']:[preferred,'transmission',id];
    if(preferred==='guides') choices.push('galets');
  }
  return choices.find(x=>names.includes(x)) || choices[0];
}
export function toOffer(o:Offer):DocumentaryOffer {
  const price=o.prix_eur===null ? 'Prix non relevé' : `${o.prix_eur.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})} €${o.base_prix ? ' · '+o.base_prix : ''}`;
  return {seller:o.vendeur,price,url:o.url,note:compact([o.note,o.controle]),origin:'V27 — relevé documentaire '+rawRegistry.date};
}
export function getV27CatalogueEntries(modelId?:string) {
  return products.flatMap(p=>p.associations.filter(a=>!modelId||a.model_id===modelId).map(a=>({productId:p.id,model:a.model_id,category:a.menu_id,label:p.designation,reference:p.reference,description:compact([labelStatus(a.statut),a.scope]),offers:p.offers.filter(o=>o.model_ids.includes(a.model_id)).map(toOffer)})));
}
function toEntry(p:Product,a:Association,section:string):V27Price {
  const offers=p.offers.filter(o=>o.model_ids.includes(a.model_id)).map(toOffer);
  const uncertain=!a.statut.startsWith('documenté_');
  const priced=offers.filter(o=>o.price && /€/.test(o.price));
  // Do not use unconfirmed / historical / unit-ambiguous prices as the headline.
  const safeSummary=a.statut==='documenté_2026' && priced.length===1 && !/unitaire|unités|\/u|stock.*nul|rupture|import|cache|indisponible/i.test(priced[0].note||'') ? priced[0].price : undefined;
  const proofUrls=urls(p.preuves);
  return {v27:true,section,category:a.menu_id,label:p.designation,price:priced.length===1?priced[0].price!:priced.length?'Voir les prix relevés':'Prix non relevé',description:compact([labelStatus(a.statut),a.scope]),reference:p.id.startsWith('metzeler:')?null:p.reference,note:compact([p.note,uncertain?'Vérifier la version exacte et le VIN avant toute commande.':undefined]),source:proofUrls[0],proofUrls,offers,kind:p.id.startsWith('metzeler:')?'dimension':'reference',summaryPrice:safeSummary,uncertain};
}
// V30: merge repeated observations of the same part and catalogue; retain distinct sellers and prices.
function amount(o:Pick<DocumentaryOffer,'price'>):string|undefined {
  const m=o.price?.match(/^\s*(\d+(?:[.,]\d+)?)\s*€/);return m?Number(m[1].replace(',','.')).toFixed(2):undefined;
}
function host(o:DocumentaryOffer):string {try{return new URL(o.url||'').hostname.replace(/^www\./,'');}catch{return '';}}
const recovered=(o:DocumentaryOffer)=>o.origin.includes('Source historique associée');
function sameOffer(a:DocumentaryOffer,b:DocumentaryOffer):boolean {
  if(!a.url||!b.url)return false;
  if(a.url===b.url&&a.price===b.price&&a.seller===b.seller)return true;
  if(!(recovered(a)||recovered(b))||!amount(a)||amount(a)!==amount(b))return false;
  // The recovered generic catalogue offer may duplicate a newer observation of this exact reference.
  return !!host(a)&&host(a)===host(b)&&(/unitaire|\/\s*unité/i.test(a.price||'')===/unitaire|\/\s*unité/i.test(b.price||'')||/prix unitaire/i.test((a.note||'')+' '+(b.note||'')));
}
function mergeOffers(older:DocumentaryOffer[],recent:DocumentaryOffer[]):DocumentaryOffer[] {
  const result:DocumentaryOffer[]=[];
  for(const offer of [...older,...recent]){
    const i=result.findIndex(o=>sameOffer(o,offer));
    if(i<0){result.push(offer);continue;}
    const previous=result[i];
    if(recovered(previous)!==recovered(offer)){result[i]=recovered(offer)?previous:offer;continue;}
    result[i]={...offer,note:compact([previous.note,offer.note]),origin:compact([previous.origin,offer.origin])};
  }
  return result;
}
export function displayV30OfferPrice(o:Pick<DocumentaryOffer,'price'|'note'>):string {
  const price=o.price||'';
  const note=o.note||'';
  const match=note.match(/prix unitaire[.;,\s]*quantité\s+(\d+)[.;,\s]*total\s+(\d+(?:[.,]\d+)?)\s*EUR/i);
  const unit=amount(o);
  if(!match||!unit||Number(match[1])<2||Math.abs(Number(unit)*Number(match[1])-Number(match[2].replace(',','.')))>0.011)return price;
  const fmt=(n:number)=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  return `${fmt(Number(unit)*Number(match[1]))} € / ${match[1]} (${fmt(Number(unit))} € / unité)${price.includes(' · ')?' · '+price.split(' · ').slice(1).join(' · '):''}`;
}
// V29: a historical catalogue price is tied to its original documented reference.
function recoverCataloguePrice(d:DocumentaryPrice):DocumentaryPrice {
  if(d.offers.some(o=>o.url && o.price && /€/.test(o.price))) return d;
  if(!d.reference || !d.source || !/^https?:\/\//i.test(d.source) || !/€/.test(d.price) || !/catalogue|microfiche/i.test(d.description+' '+d.note) || /dossier antérieur|non confirmé|écarté|prix à confirmer/i.test(d.description+' '+d.price)) return d;
  return {...d,offers:[...d.offers,{seller:'Catalogue — relevé historique',price:d.price,url:d.source,note:d.description+' · '+d.note,origin:'Source historique associée à la référence'}]};
}
function absorbDoc(old:V27Price,newer:V27Price):V27Price {
  return {...newer,description:compact([newer.description,old.description]),note:compact([newer.note,old.note,`Relevé historique : ${old.label} — ${old.price}`]),proofUrls:urls([newer.source,...(newer.proofUrls||[]),old.source,...(old.proofUrls||[])]),offers:mergeOffers(old.offers,newer.offers)};
}
function absorbRef(entry:V27Price,ref:ScooterConsumable):V27Price {
  return {...entry,note:compact([entry.note,ref.specification,ref.replacement_interval?`Périodicité : ${ref.replacement_interval}`:undefined,ref.average_lifetime?`Durée indicative : ${ref.average_lifetime}`:undefined,ref.observed_price?`Relevé historique : ${ref.observed_price}`:undefined,ref.source_type?`Statut historique : ${ref.source_type}`:undefined,ref.note]),offers:mergeOffers((ref.offers||[]).map(o=>({...o,origin:'Fiche existante'})),entry.offers)};
}
export function prepareScooterV27(modelId:string,input:ScooterSection[],getOld:(id:string)=>DocumentaryPrice[],enabled=true):{sections:ScooterSection[]; documents:Map<string,V27Price[]>} {
  const sections=input.map(s=>({...s,references:[...s.references]}));
  const documents=new Map<string,V27Price[]>(sections.map(s=>[s.id,getOld(s.id).map(recoverCataloguePrice)]));
  if(!enabled)return {sections,documents};
  // Correct two misleading labels and isolate a known unrelated 50 cc price.
  if(['piaggio-liberty','yamaha-rayzr'].includes(modelId)) {
    const section=sections.find(s=>s.id==='freinage');
    if(section)section.rows=section.rows.map(row=>({...row,label:row.label.replace(/Plaquettes arrière/g,'Mâchoires arrière')}));
    documents.set('freinage',(documents.get('freinage')||[]).map(d=>d.category==='frein_ar'?{...d,label:'AR · Mâchoires arrière'}:d));
  }
  if(modelId==='sym-jet-x') {
    const section=sections.find(s=>s.id==='filtre_huile_crepine');
    if(section){section.observed_price=undefined;section.note=compact([section.note,'Ancien tarif 9,62 € écarté : catalogue de 50 cm³, pas un prix Jet X 125.']);}
    documents.set('filtre_huile_crepine',(documents.get('filtre_huile_crepine')||[]).map(d=>({...d,price:'Prix non confirmé',note:'Référence documentaire Jet X 2021 ; ancien prix issu d’un catalogue 50 cm³ écarté. Vérifier le millésime.',offers:d.offers.filter(o=>!o.url?.includes('cc=50') && !o.url?.includes('jet-14-50') && !o.url?.includes('jet14-50'))})));
  }
  if(modelId==='suzuki-burgman-street') {
    const section=sections.find(s=>s.id==='filtre_huile_crepine');
    if(section){section.observed_price=undefined;section.note=compact([section.note,'Crépine : ancien prix Address 110 non transférable au Burgman 2027.']);}
    documents.set('filtre_huile_crepine',(documents.get('filtre_huile_crepine')||[]).map(d=>({...d,price:'Prix non confirmé pour ce modèle',note:compact([d.note,'Tarif Address 110 exclu pour le Burgman 2027.']),offers:d.offers.filter(o=>!o.url?.includes('uk110ne-address'))})));
  }
  const seen=new Set<string>();
  for(const p of products)for(const a of p.associations){
    if(a.model_id!==modelId || seen.has(p.id))continue; seen.add(p.id);
    const id=targetMenu(p,a,sections);
    let section=sections.find(s=>s.id===id);
    if(!section){section={id,title:titles[id]||p.designation,summary:'Références et prix documentaires',rows:[],references:[]};sections.push(section);documents.set(id,getOld(id).map(recoverCataloguePrice));}
    let entry=toEntry(p,a,id);
    const list=documents.get(id)||[];
    const refKey=clean(entry.reference);
    // Exact reference only; never combine similar names, different dimensions or kits.
    if(refKey){
      const matches=list.filter(old=>clean(old.reference)===refKey);
      for(const old of matches)entry=absorbDoc(old,entry);
      for(const s of sections){if(s.id!==id && !s.id.startsWith('reference-'))continue;
        const refs=s.references.filter(ref=>clean(ref.reference_oem)===refKey);
        for(const ref of refs)entry=absorbRef(entry,ref);
        if(refs.length)s.references=s.references.filter(ref=>!refs.includes(ref));
      }
      documents.set(id,[...list.filter(old=>!matches.includes(old)),entry]);
    }else documents.set(id,[...list,entry]);
  }
  return {sections:sections.filter(s=>!s.id.startsWith('reference-') || s.references.length || s.rows.length || (documents.get(s.id)||[]).length),documents};
}
