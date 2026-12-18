'use client';
import * as React from 'react';
import { titreProduit, parId, type ProduitMarchand } from '@/lib/labelmoto-offres-v9';
import { matchesFiche, offresMarchandesFiche, selectFicheOffers, rangePrix, mergeRepeatedFicheEntries, groupTyreEntries, selectTyreOffers, estimatedOfferRange, type FicheEntry } from '@/lib/labelmoto-prix-fiches-v10';
import { prepareScooterV27, displayV30OfferPrice } from '@/lib/scooter-consumables-v27';
import type { BudgetPresentation } from '@/lib/scooter-budget-presentation';
import type { MotorcycleMaintenanceDetail, MotorcycleMaintenanceBudgetSummaryV2, MotorcycleMaintenanceBudgetCardV2 } from '@/lib/motorcycle-sheet-v2';
import { mergeScooterConsumables, type ScooterConsumable } from '@/lib/scooter-sheet-blocks';
import { scooterDocumentaryPrices, scooterDocumentaryExtraSections, type DocumentaryPrice } from '@/lib/scooter-sheet-documentary-prices';
function offerSiteName(seller?: string, url?: string): string {
  if(seller && !/^(catalogue|documentation|sources? recoupées|revendeur|source$)/i.test(seller.trim())) return seller;
  try { return new URL(url || '').hostname.replace(/^www\./i,''); } catch { return 'Source non identifiée'; }
}
const confidenceLabels: Record<string,string> = {official_fr:'Constructeur France',official_eu:'Manuel Europe',official_other_market:'Constructeur autre marché',technical_documentation:'Documentation technique',multiple_sources:'Sources recoupées',observed:'Prix / donnée observée',estimate:'Estimation LabelMoto',to_confirm:'À confirmer'};
const label = (v?: string) => v ? (confidenceLabels[v] || v) : '';
export function compactPrice(value: string): string {
  return value.replace(/\s*·\s*repère produit, compat\. à confirmer/gi,'').replace(/\s*\((?:simulation|scénario|estimation atelier|forfait observé|relevé|sous-total)\)/gi,'').replace(/\s*\((Grèce|Espagne|Italie|Portugal|Pays-Bas|Belgique|Europe|UE)\)/gi,' · $1').trim();
}
function safeUrl(url?: string): string | undefined { return url && /^https?:\/\//i.test(url) ? url : undefined; }
// Prices are only rendered in anchors linked to the corresponding offer.
function withoutMoney(value:string):string {
  return value.replace(/(?:\s*[·;]\s*)?Relevé historique\s*:[^·;]*(?:[·;]|$)/gi,' ')
    .replace(/(?:\d[\d.,]*\s*(?:[–-]\s*\d[\d.,]*)?\s*(?:€|EUR)\s*(?:TTC|HT)?)/gi,'')
    .replace(/(?:€|EUR)(?=\s*\d)\s*\d[\d.,]*/gi,'')
    .replace(/\[tarif archivé\]/gi,'').replace(/\s*[×x]\s*(?=$|[·;])/g,'')
    .replace(/Prix documentaires hors validation de publication\.?/gi,'')
    .replace(/Promotion web\s*;\s*tarif de base\s*$/i,'Promotion web')
    .replace(/(?:^|[·;])\s*(?:Prix|Tarif)\s*(?:indicatif|historique|relevé)?\s*:\s*(?=$|[·;])/gi,'')
    .replace(/\s{2,}/g,' ').replace(/^[\s·;]+|[\s·;]+$/g,'').trim();
}
// V31: presentation only; never merge conflicting technical specifications.
function publicTechnicalText(value:string):string {
  return withoutMoney(value)
    .replace(/spécification\s*\/\s*source V\d+/gi,'Caractéristiques')
    .replace(/prix relevé dans dossier antérieur/gi,'Prix relevé précédemment')
    .replace(/repère produit/gi,'Produit indicatif')
    .replace(/spécification documentée/gi,'Donnée technique')
    .replace(/poids construct non confirmé/gi,'poids non confirmé par le constructeur')
    .replace(/grammage différent/gi,'poids différent')
    .replace(/équivalence avec/gi,'compatibilité avec')
    .replace(/, MAIS /g,'. Attention : ')
    .replace(/base Louis/gi,'Catalogue Louis')
    .replace(/\s*·\s*relevé documenté\s*·\s*millésime indiqué/gi,'')
    .replace(/\s{2,}/g,' ').trim();
}
function technicalKey(value:string):string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
}
export function ScooterConsumablesBlock({modelId, sections, references, draftPrices}: {modelId:string; sections:MotorcycleMaintenanceDetail[]; references:ScooterConsumable[]; draftPrices?:DocumentaryPrice[]}) {
  const extras = scooterDocumentaryExtraSections(modelId).filter(extra => !sections.some(section => section.id === extra.id));
  const base = mergeScooterConsumables(modelId, [...sections, ...extras], references);
  const {sections:merged,documents} = prepareScooterV27(modelId,base,id=>draftPrices ? draftPrices.filter(x=>x.section===id) : scooterDocumentaryPrices(modelId,id));
  if (!merged.length) return null;
  return <section data-labelmoto-scooter-consumables="true" className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-3 shadow-sm sm:p-5 md:p-6">
    <div className="mb-5"><div className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-600">Entretien du scooter</div><h2 className="mt-1 text-[22px] font-black uppercase leading-tight text-zinc-950">Pièces &amp; consommables</h2></div>
    <p className="mb-4 text-xs leading-5 text-zinc-600">Prix des pièces hors montage. Vérifie la référence, le millésime et la disponibilité avant de commander.</p>{modelId === 'suzuki-burgman-street' && <p className="mb-4 rounded-xl bg-orange-50 p-3 text-sm leading-5 text-orange-950">Les relevés de l’ancien Burgman Street EX ne prouvent pas la compatibilité avec la nouvelle génération 2027. Ne commande pas une pièce sur cette seule base.</p>}
    <div className="space-y-2">{merged.map(section => {
      const documentary=documents.get(section.id)||[];
      const cards=documentary.filter(d=>!(d.description==='Prix relevé dans dossier antérieur' && !d.reference && !safeUrl(d.source) && !d.offers.some(o=>safeUrl(o.url))));
      // Une fiche de pièce par produit explicitement identifié, même si une source
      // cite le code équipementier et l'autre la référence OEM.
      const entryMap = new Map<string,FicheEntry>();
      const addEntry=(entry:FicheEntry, reference:string, identity:string) => {
        if(entry.products.length>1){
          // Plusieurs références explicites dans une même note : garder le relevé
          // d'origine séparé et comparer chaque variante individuellement.
          const alternatives=entry.products;entry.products=[];
          for(const p of alternatives)addEntry({title:titreProduit(p),references:p.reference?[p.reference]:[],information:[],notes:[],sources:[],offers:[],products:[p]},p.reference||"",identity+'-'+p.id);
        }
        const key=entry.products.length===1 ? 'v9:'+entry.products[0].id : reference && /[a-z]/i.test(reference) ? 'ref:'+technicalKey(reference) : identity;
        const old=entryMap.get(key);
        if(!old){entryMap.set(key,entry);return;}
        old.references.push(...entry.references);old.information.push(...entry.information);old.notes.push(...entry.notes);old.sources.push(...entry.sources);old.offers.push(...entry.offers);
        for(const p of entry.products)if(!old.products.some(other=>other.id===p.id))old.products.push(p);
      };
      cards.forEach((entry,i)=>{
        const products=matchesFiche(entry.reference,entry.description,entry.label).concat(matchesFiche(entry.label,entry.reference,entry.description));
        addEntry({title:entry.label,references:entry.reference?[entry.reference]:[],information:[entry.description],notes:[entry.note],sources:[entry.source,...(entry.proofUrls||[])].filter((u):u is string=>!!safeUrl(u)),offers:entry.offers.map(o=>({...o,price:displayV30OfferPrice(o)})),products:[...new Map(products.map(p=>[p.id,p])).values()]},entry.kind==='reference'?entry.reference||'':'','document-'+i);
      });
      section.references.forEach((r,i)=>{
        const products=matchesFiche(r.reference_oem,r.specification,r.part);
        addEntry({title:r.part,references:r.reference_oem?[r.reference_oem]:[],information:[r.specification,r.replacement_interval?'Périodicité : '+r.replacement_interval:undefined,r.average_lifetime?'Durée indicative : '+r.average_lifetime:undefined].filter((v):v is string=>!!v),notes:[r.note].filter((v):v is string=>!!v),sources:[],offers:(r.offers||[]).map(o=>({...o,price:displayV30OfferPrice(o),origin:'Fiche existante'})),products},r.reference_oem||'','reference-'+i);
      });
      // DOT 4 documenté : réutiliser exclusivement le produit central, sans présumer du millésime.
      if (/liquide de frein/i.test(section.title) && /\bDOT\s*4\b/i.test([section.summary,...section.rows.map(r=>r.value),...cards.map(d=>d.description)].join(' ')) && !/\bDOT\s*(?:3|5(?:[.,]1)?)\b/i.test([section.summary,...section.rows.map(r=>r.value)].join(' '))) {
        const p=parId.get('ipone-brake-dot4-500ml');
        if(p && ![...entryMap.values()].some(e=>e.products.some(v=>v.id===p.id))) addEntry({title:titreProduit(p),references:p.reference?[p.reference]:[],information:['DOT 4 · 500 ml. Vérifier la spécification du carnet du véhicule avant achat.'],notes:[],sources:[],offers:[],products:[p]},p.reference||'','dot4-central');
      }
      const entries=mergeRepeatedFicheEntries([...entryMap.values()]);
      const groups=(section.id==='pneus'?groupTyreEntries(entries):entries).map(entry=>({...entry,references:[...entry.references,...entry.products.flatMap(p=>p.reference?[p.reference]:[])],...(section.id==='pneus'?selectTyreOffers:selectFicheOffers)([...entry.offers,...offresMarchandesFiche(entry.products)])}));
      const commercialGroups=groups.filter(g=>g.main.length>0);
      const technicalGroups=groups.filter(g=>g.main.length===0);
      const prices=commercialGroups.flatMap(g=>[...g.main,...g.other].map(o=>o.price));
      const range=rangePrix(prices);
      const estimatedRange=estimatedOfferRange(prices);
      const uniqueText=(values:string[])=>[...new Set(values.map(publicTechnicalText).filter(Boolean))];
      const rows=section.rows.filter((r,i,all)=>!/(?:statut du relevé|clôture documentaire|état documentaire)/i.test(r.label) && all.findIndex(x=>x.label.toLowerCase()===r.label.toLowerCase()&&withoutMoney(x.value)===withoutMoney(r.value))===i);
      // A reference-only row is redundant when the same reference is already displayed.
      const visibleRows=rows.filter(r=>{
        if (/^(?:jeu Honda|Honda|prix|tarif)\s*[:;]?$/i.test(publicTechnicalText(r.value))) return false;
        if (!publicTechnicalText(r.value).replace(/[≈~\s:;·–—-]/g,'')) return false;
        if(!/^spécification\s*\/\s*source V\d+$/i.test(r.label.trim())) return true;
        const value=technicalKey(withoutMoney(r.value));
        return !cards.some(d=>{
          const ref=technicalKey(d.reference||'');
          if(!ref) return false;
          return ['','filtrehuile','filtreahuile','filtreair','filtreaair','bougie','courroie','courroiecvt'].some(prefix=>value===prefix+ref);
        });
      });
      const groupedRows=visibleRows.map((row,i,all)=>({row,others:all.filter((other,j)=>j!==i&&technicalKey(other.label)===technicalKey(row.label))})).filter(({row},i)=>visibleRows.findIndex(r=>technicalKey(r.label)===technicalKey(row.label))===i);
      // Les rappels sans offre restent des informations d'entretien, pas des cartes marchandes.
      const knownTechnical=new Set([section.summary,...visibleRows.map(r=>r.value),...commercialGroups.flatMap(g=>g.information)].filter((v):v is string=>!!v).map(v=>technicalKey(publicTechnicalText(v))));
      const visibleTitles=new Set([section.title,...commercialGroups.map(g=>g.title),...visibleRows.map(r=>r.label)].map(technicalKey));
      const technicalInformation=technicalGroups.map(g=>({g,information:uniqueText(g.information).filter(v=>!knownTechnical.has(technicalKey(v))),distinctTitle:!visibleTitles.has(technicalKey(g.title))}));
      return <details key={section.id} className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <summary className="grid w-full min-w-0 cursor-pointer list-none items-center gap-2 px-3 py-3 sm:gap-4 sm:px-5 [&::-webkit-details-marker]:hidden" style={{gridTemplateColumns:'minmax(0,1fr) minmax(0,45%) 28px'}}>
          <div className="min-w-0 text-sm font-black text-zinc-950">{section.title}</div>
          <div className="min-w-0 text-right">{range || estimatedRange ? <div className="flex flex-col items-end gap-0.5">{range&&<span className="text-[10px] font-medium text-zinc-500">Prix observés</span>}{range&&<strong className="inline-block max-w-full rounded-md bg-orange-50 px-2.5 py-1 text-sm leading-5 text-orange-900 tabular-nums sm:text-base">{range}</strong>}{estimatedRange&&<span className="text-xs text-zinc-600">Estimations : {estimatedRange}</span>}</div>:<span className="text-xs text-zinc-600">{section.summary?.includes('Sans objet')?'Sans objet':'Prix non relevé'}</span>}</div>
          <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-50 text-lg font-bold text-orange-600 transition group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-zinc-100 px-3 py-4 sm:px-5">
          {section.summary && <p className="mb-3 text-sm font-medium text-zinc-700">{publicTechnicalText(section.summary)}</p>}
          {commercialGroups.length>0 && <div className="mt-4 space-y-3">{commercialGroups.map((g,i)=><div key={i} className="rounded-xl border border-zinc-200 p-3 text-sm leading-6 sm:p-4">
            <h3 className="text-base font-black text-zinc-950">{g.products.length===1?titreProduit(g.products[0]):publicTechnicalText(g.title)}</h3>
            {g.references.length>0&&<p className="text-xs text-zinc-600">Références : {[...new Set(g.references)].join(' · ')}</p>}
            {uniqueText(g.information).map(v=><p key={v} className="text-xs text-zinc-700">{v}</p>)}
            {g.products.map(p=>p.annee||p.compatibilite||p.montage?<p key={p.id} className="text-xs text-zinc-600">{[p.annee?'Millésime documenté : '+p.annee+' ; autres millésimes à confirmer':null,p.compatibilite,p.montage].filter(Boolean).join(' · ')}</p>:null)}
            <div className="mt-3 space-y-2">{g.main.map((o,j)=><a key={j} href={safeUrl(o.url)} target="_blank" rel="noopener noreferrer" className="group/offer flex min-h-12 flex-wrap items-center justify-between gap-2 rounded-lg border border-orange-200 bg-white p-2.5 text-sm hover:border-orange-500 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
              <span className="min-w-0 flex-1 basis-28 break-words font-semibold text-zinc-900">{offerSiteName(o.seller,o.url)}{o.pays&&<span className="ml-1 text-xs font-normal text-zinc-500">· {o.pays}</span>}</span>
              <span className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2"><span className="break-words font-bold text-orange-800 tabular-nums">{o.price?.replace(/[≈~\s]/g,'')?o.price:'Prix à consulter'}</span><span className="inline-flex min-h-9 shrink-0 items-center rounded-md bg-orange-700 px-3 text-xs font-bold text-white group-hover/offer:bg-orange-800">{/historique|documentation/i.test([o.seller,o.origin].join(" "))?"Voir le relevé ↗":"Voir l’offre ↗"}</span></span>
            </a>)}</div>
            
            {(g.sources.length>0||g.notes.length>0||g.main.some(o=>o.note||o.origin)||g.other.length>0)&&<details className="mt-2 text-xs text-zinc-600"><summary className="cursor-pointer font-semibold">Sources et conditions</summary>
              {uniqueText(g.notes).map(v=><p key={v} className="mt-1">{v}</p>)}
              {g.main.map((o,j)=>o.note||o.origin?<p key={j} className="mt-1">{offerSiteName(o.seller,o.url)} : {[o.origin,o.note].filter(Boolean).join(' · ')}</p>:null)}
              {[...new Set(g.sources)].map((u,j)=><a key={u} href={u} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold text-sky-700 underline">{offerSiteName(undefined,u)} ↗</a>)}
              {g.other.filter(o=>!g.products.some(p=>p.offres.some(v=>v.url===o.url))).map((o,j)=><p key={j} className="mt-1">{offerSiteName(o.seller,o.url)} : <a href={safeUrl(o.url)} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">Consulter le relevé ↗</a>{o.origin?' · '+o.origin:''}</p>)}
            </details>}
          </div>)}</div>}
          <details className="mt-3 text-sm text-zinc-700"><summary className="cursor-pointer font-semibold text-orange-800">Références et précisions techniques</summary><div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">{groupedRows.map(({row,others},i)=><div key={i} className="min-w-0 border-b border-zinc-100 py-2"><div className="text-xs font-bold text-zinc-600">{publicTechnicalText(row.label)}</div><div className="mt-1 break-words text-sm font-bold">{modelId==='aprilia-sr-gt' && /huile moteur/i.test(row.label) && /10w\s*-?\s*50/i.test(row.value) && /api\s*sj/i.test(row.value) ? 'SAE 10W-50 · API SJ — relevé pour la version allemande 2025. Vérifier le carnet du modèle français avant utilisation.' : publicTechnicalText(row.value)}</div>{row.confidence&&row.confidence!=='multiple_sources'&&<div className="mt-2 text-xs text-zinc-600">{label(row.confidence)}</div>}{others.length>0&&<details className="mt-2 text-sm text-zinc-700" open={others.some(other=>technicalKey(other.value)!==technicalKey(row.value)) && !others.every(other=>modelId==='aprilia-sr-gt' && /huile moteur/i.test(row.label) && /10w\s*-?\s*50/i.test(other.value) && /10w\s*-?\s*50/i.test(row.value) && /api\s*sj/i.test(other.value) && /api\s*sj/i.test(row.value))}><summary className="cursor-pointer font-semibold">Autres précisions techniques</summary><p className="mt-2">{publicTechnicalText(row.value)}</p>{others.map((other,j)=><div key={j} className="mt-2 border-t border-zinc-200 pt-2"><p>{publicTechnicalText(other.value)}</p>{other.confidence&&<p className="text-xs">{label(other.confidence)}</p>}</div>)}</details>}</div>)}</div>
          {section.note && publicTechnicalText(section.note) && <p className="mt-2">{publicTechnicalText(section.note)}</p>}
          {technicalInformation.some(({g,information,distinctTitle})=>distinctTitle||information.length||g.references.length||g.notes.length||g.sources.length)&&<div className="mt-3 space-y-2 border-t border-zinc-100 pt-3">
            {technicalInformation.map(({g,information,distinctTitle},i)=>distinctTitle||information.length||g.references.length||g.notes.length||g.sources.length?<div key={i} className="text-xs leading-5 text-zinc-700">
              {g.references.length>0&&<p><strong>{publicTechnicalText(g.title)} :</strong> {[...new Set(g.references)].join(' · ')} <span className="text-zinc-500">— Prix non relevé</span></p>}
              {!g.references.length&&distinctTitle&&information.length===0&&<p><strong>{publicTechnicalText(g.title)}</strong> <span className="text-zinc-500">— Prix non relevé</span></p>}
              {information.map((v,j)=><p key={v}>{j===0&&distinctTitle&&!g.references.length&&<strong>{publicTechnicalText(g.title)} : </strong>}{v}</p>)}
              {(g.notes.length>0||g.sources.length>0)&&<div className="mt-1">{uniqueText(g.notes).map(v=><p key={v}>{v}</p>)}{[...new Set(g.sources)].map((u,j)=><a key={u} href={u} target="_blank" rel="noopener noreferrer" className="block font-semibold text-sky-700 underline">{offerSiteName(undefined,u)} ↗</a>)}</div>}
            </div>:null)}
          </div>}
          </details>

        </div>
      </details>;
    })}</div>
  </section>;
}

export function ScooterBudgetBlock({summary,cards,note,presentation}: {summary?:MotorcycleMaintenanceBudgetSummaryV2; cards:MotorcycleMaintenanceBudgetCardV2[]; note?:string; presentation?:BudgetPresentation}) {
  const unavailable= !summary || presentation?.unavailable || !/\d/.test(summary.total_cost || '');
  const cost=unavailable?'Non établi':compactPrice(summary!.total_cost);
  const perKm=unavailable?'Non établi':(summary!.cost_per_km || 'Non établi').replace(/(\d+,\d+)–\1(?=\s*€)/g,'$1');
  return <details data-labelmoto-scooter-budget="true" className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white">
    <summary className="flex cursor-pointer list-none items-start gap-2 px-3 py-4 sm:px-5 [&::-webkit-details-marker]:hidden">
      <div className="min-w-0 flex-1"><div className="text-xs font-black uppercase text-zinc-950">Budget entretien sur {Number(summary?.horizon_km || 30000).toLocaleString('fr-FR')} km</div>
        <div className="mt-3 grid grid-cols-2 gap-2"><div className="min-w-0 rounded-xl bg-orange-50 p-2"><div className="text-[10px] font-bold text-zinc-600">{presentation?.partial?'Sous-total connu':'Coût estimé'}</div><div className="mt-1 break-words text-base font-black text-orange-800 sm:text-lg">{cost}</div></div><div className="min-w-0 rounded-xl bg-sky-50 p-2"><div className="text-[10px] font-bold text-zinc-600">Coût au kilomètre</div><div className="mt-1 break-words text-base font-black text-sky-800 sm:text-lg">{perKm}</div></div></div>
        {presentation && <p className="mt-2 text-xs leading-5 text-zinc-600">{unavailable?'Nous n’avons pas encore de montant fiable.':presentation.partial?'Ce montant ne couvre pas toutes les opérations.':'Estimation indicative, à confirmer auprès de ton atelier.'}</p>}
      </div><span aria-hidden="true" className="shrink-0 text-xl font-black text-orange-600 transition group-open:rotate-45">+</span>
    </summary><div className="space-y-4 border-t border-zinc-100 p-4 text-sm leading-6 text-zinc-700">
      {presentation ? <><div><h4 className="font-black text-zinc-900">Comment avons-nous calculé ce budget ?</h4><p className="mt-1">{presentation.basis}</p></div>{presentation.breakdown?.length ? <div className="divide-y divide-zinc-100 rounded-xl bg-zinc-50 px-3">{presentation.breakdown.map(item=><div key={item.label} className="flex flex-wrap justify-between gap-2 py-2"><span>{item.label}</span><strong>{item.value}</strong></div>)}</div>:null}<div><h4 className="font-black text-zinc-900">Ce qu’il faut vérifier</h4><p className="mt-1">{presentation.limit}</p></div>{presentation.next && !unavailable && <div className="rounded-xl border border-zinc-200 p-3"><h4 className="font-black text-zinc-900">Après 30 000 km</h4><p>{presentation.next}</p></div>}</> : <>{summary && <><div><strong>Base du calcul</strong><p>{summary.interval_rule}</p></div>{summary.note && <p>{summary.note}</p>}</>}{!summary && <p>Le coût des révisions n’est pas encore établi.</p>}{cards.map((card,i)=><div key={i}><strong>{card.label} : {card.value}</strong>{card.note && <p>{card.note}</p>}</div>)}{note && note !== summary?.note && <p>{note}</p>}</>}
      <p className="border-t border-zinc-100 pt-3 text-xs text-zinc-500">Budget de révisions, hors carburant, assurance et pièces d’usure non comprises dans les forfaits. Respecte aussi les échéances en mois ou en années de ton carnet.</p>
    </div></details>;
}
