import { parId, selectionOffres, titreProduit, trierOffres, catalogueOffresHref, produitsParReference, produitsParSource, type OffreMarchande } from '@/lib/labelmoto-offres-v9';
const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
export function OffreLigne({ offre }: { offre: OffreMarchande }) {
  return <li className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 py-3 last:border-0">
    <div className="min-w-0 flex-1"><span className="block text-sm font-bold text-zinc-900">{offre.revendeur}</span><span className="block text-[11px] text-zinc-500">{offre.pays ?? 'Pays à confirmer'} · Livraison et stock à vérifier</span></div>
    <a href={offre.url} target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold tabular-nums text-orange-700 underline underline-offset-2 hover:bg-orange-50">{offre.prix === null ? 'Voir le prix' : euros.format(offre.prix)} ↗</a>
  </li>;
}
export function OffresProduit({ id, toutes = false, lienCatalogue = true, filtre, compact = false, embedded = false }: { id: string; toutes?: boolean; lienCatalogue?: boolean; filtre?: string; compact?: boolean; embedded?: boolean }) {
  const p=parId.get(id); if(!p) return null;
  const source = p.offres.filter(o=>!filtre || o.revendeur===filtre);
  const offres=toutes?trierOffres(source):selectionOffres(source); if(!offres.length)return null;
  const prixObserves=offres.flatMap(o=>o.prix===null?[]:[o.prix]);
  const minimum=prixObserves.length?Math.min(...prixObserves):null;
  if(embedded)return <div className="my-3 rounded-xl border border-zinc-200 p-3"><h4 className="font-bold text-zinc-900">{titreProduit(p)} · {offres.length} offre{offres.length>1?'s':''}</h4>{p.reference&&<p className="text-xs text-zinc-600">Réf. {p.reference}</p>}{p.annee&&<p className="text-xs">Millésime documenté : {p.annee} ; autres millésimes à confirmer.</p>}{p.compatibilite&&<p className="text-xs">{p.compatibilite}</p>}{p.montage&&<p className="text-xs">{p.montage}</p>}<ul className="list-none">{offres.map(o=><OffreLigne key={o.url} offre={o}/>)}</ul><p className="text-xs text-zinc-500">Prix relevés le 15/12/2026, hors port, à recontrôler.</p></div>;
  if(compact){
    const maximum=prixObserves.length?Math.max(...prixObserves):null;
    return <details className="group self-start overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"><summary className="flex min-h-24 cursor-pointer list-none items-start justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden"><div className="min-w-0"><p className="text-xs font-semibold text-orange-700">{p.categorie.replaceAll('_',' ')}</p><h3 className="mt-1 text-base font-bold text-zinc-900">{titreProduit(p)}</h3><p className="mt-2 font-bold text-sky-800">{minimum===null?'Prix non relevé':minimum===maximum?euros.format(minimum):euros.format(minimum)+' – '+euros.format(maximum!)}</p><p className="mt-1 text-xs text-zinc-600">{offres.length} offre{offres.length>1?'s':''} · Affectation à vérifier</p></div><span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl text-orange-700 group-open:rotate-45">+</span></summary><div className="border-t border-zinc-100 p-4 text-sm">{p.reference&&<p>Référence : {p.reference}</p>}{p.annee&&<p>Millésime documenté : {p.annee} ; autres millésimes à confirmer.</p>}{p.compatibilite&&<p>{p.compatibilite}</p>}{p.montage&&<p>{p.montage}</p>}<ul className="mt-2 list-none">{offres.map(o=><OffreLigne key={o.url} offre={o}/>)}</ul><p className="mt-2 text-xs text-zinc-600">Prix indicatifs relevés le 15/12/2026, parfois issus de caches plus anciens, hors livraison. Stock, prix actuel et montage à vérifier.</p></div></details>;
  }
  return <div className="my-2 rounded-xl border border-zinc-200 bg-white p-3 text-left text-zinc-900">
    <div className="text-sm font-bold">{titreProduit(p)}</div>
    {p.reference && <div className="mt-1 text-xs text-zinc-500">Réf. {p.reference}</div>}
    {p.annee && <p className="mt-1 text-xs text-sky-700">Millésime documenté : {p.annee}. Compatibilité 2027 à confirmer.</p>}
    {p.compatibilite && <p className="mt-1 text-xs leading-5 text-zinc-600">{p.compatibilite}</p>}
    {p.montage && <p className="mt-1 text-xs leading-5 text-zinc-600">{p.montage}</p>}
    {minimum!==null && <div className="mt-2 text-xs text-zinc-500">Prix observé le plus bas (indicatif) : <strong className="text-base text-orange-700">{euros.format(minimum)}</strong></div>}
    <details className="mt-2 rounded-lg border border-orange-200" open={toutes?true:undefined}>
      <summary className="cursor-pointer px-3 py-2 text-sm font-bold text-orange-700">Comparer {offres.length} offre{offres.length>1?'s':''}</summary>
      <ul className="list-none px-3">{offres.map(o=><OffreLigne key={o.url} offre={o}/>)}</ul>
      <p className="px-3 pb-2 text-[11px] leading-4 text-zinc-500">Prix observés le 15/12/2026, parfois issus de caches plus anciens, hors port. Tarif actuel, disponibilité et compatibilité à vérifier chez le vendeur.</p>
    </details>
    {process.env.NODE_ENV === "development" && lienCatalogue && <a href={catalogueOffresHref(p.id)} className="mt-2 inline-block text-xs font-bold text-sky-700">Voir toutes les offres dans Consommables</a>}
  </div>;
}

export function OffresReference({ reference, context, contexts=[], toutes=false }: { reference: unknown; context?: unknown; contexts?: unknown[]; toutes?: boolean }) {
  const matches=new Map([...produitsParReference(reference,context),...contexts.flatMap(c=>produitsParReference(reference,c))].map(p=>[p.id,p]));
  return <>{Array.from(matches.values()).map(p=><OffresProduit key={p.id} id={p.id} toutes={toutes} lienCatalogue={!toutes}/>)}</>;
}
export function OffresSource({ url }: { url: unknown }) {
  return <>{produitsParSource(url).map(p=><OffresProduit key={p.id} id={p.id}/>)}</>;
}
