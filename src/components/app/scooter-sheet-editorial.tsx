'use client';
import * as React from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {scooterPreviewHref,scooterPublicHref} from '@/lib/scooter-sheet-navigation';
import {scooterVisual} from '@/lib/scooter-sheet-visuals';
import type { ScooterEditorial } from '@/lib/scooter-sheet-editorial';
export function ScooterEditorialHeader({editorial}:{editorial:ScooterEditorial}) {
 return <div data-labelmoto-scooter-editorial="true">
  <div className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-600">Verdict LabelMoto</div>
  <h2 className="mt-1 text-[24px] font-black leading-tight tracking-tight text-zinc-950 md:text-[30px]">{editorial.title}</h2>
  <p className="mt-4 text-sm leading-6 text-zinc-700 md:text-[15px] md:leading-7">{editorial.text}</p>
  <div className="mt-5 grid gap-4 sm:grid-cols-2">{[
   {title:'Points forts',items:editorial.strengths,color:'text-emerald-800',marker:'+'},
   {title:'Points faibles et limites',items:editorial.weaknesses,color:'text-orange-800',marker:'−'},
  ].map(group=><div key={group.title}><h3 className={`text-sm font-black ${group.color}`}>{group.title}</h3><ul className="mt-2 space-y-1.5 text-sm leading-5 text-zinc-700">{group.items.map(item=><li key={item} className="flex gap-2"><span aria-hidden="true" className={`font-bold ${group.color}`}>{group.marker}</span><span>{item}</span></li>)}</ul></div>)}</div>
 </div>;
}
export function ScooterEditorialRecommendation({editorial,documentary=false}:{editorial:ScooterEditorial; documentary?:boolean}) {
 const pathname=usePathname();
 const preview=process.env.NODE_ENV!=='production' && (documentary || !!pathname?.startsWith('/dev/'));
 return <div className="space-y-4" data-labelmoto-scooter-recommendation="true">
  <p className="text-sm font-semibold leading-6 text-zinc-900">{editorial.usage}</p>
  <div className="border-l-[3px] border-orange-500 pl-4"><p className="text-sm leading-6 text-zinc-800 md:text-[15px] md:leading-7">{editorial.advice}</p></div>
  <div><h4 className="text-[10px] font-black uppercase tracking-wide text-zinc-950">Alternatives à considérer</h4><div className={`mt-2 grid gap-3 ${editorial.alternatives.length>1?"sm:grid-cols-2":""}`}>{editorial.alternatives.map(alt=>{
    const visual=scooterVisual(alt.id,preview?'preview':'public');
    const content=<>{visual?<img src={visual.webp} alt={visual.alt} width={visual.width} height={visual.height} loading="lazy" decoding="async" className="mb-2 h-24 w-full object-contain" onError={e=>{e.currentTarget.hidden=true}}/>:null}<h5 className="text-sm font-black text-zinc-950">{alt.name}</h5><p className="mt-2 text-sm leading-5 text-zinc-600">{alt.reason}</p></>;
    const style="block rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-left";
    const href=preview?scooterPreviewHref(alt.id):scooterPublicHref(alt.id);
    if(href) return <Link key={alt.id} href={href} className={style}>{content}<span className="mt-2 block text-xs font-bold text-orange-700">{'Voir la fiche technique'} →</span></Link>;
    return <div key={alt.id} className={style}>{content}</div>;
  })}</div></div>

 </div>;
}

export function ScooterEditorialSources({editorial,existing=[]}:{editorial:ScooterEditorial;existing?:ReadonlyArray<{url?:string}>}) {
 const seen=new Set(existing.map(item=>item.url));
 const sources=editorial.sources.filter(item=>!seen.has(item.url));
 if(!sources.length) return null;
 return <details className="group mt-3 rounded-xl border border-zinc-200 p-3"><summary className="cursor-pointer text-sm font-bold text-zinc-900">Sources complémentaires de l’avis</summary><p className="mt-2 text-xs text-zinc-500">Essais et retours de propriétaires. Le millésime et le marché peuvent différer de celui présenté.</p><ul className="mt-2 space-y-2 text-sm">{sources.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer" className="break-words text-orange-800 underline">{item.label}</a></li>)}</ul></details>;
}
