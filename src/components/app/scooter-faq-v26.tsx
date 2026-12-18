'use client';
import * as React from 'react';
import type { ScooterFaqDocument } from '@/lib/scooter-faq-v26';
export function ScooterFaqBlock({document}: {document: ScooterFaqDocument}) {
 return <section data-labelmoto-scooter-faq="v26" className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-3 shadow-sm sm:p-5 md:p-6">
  <h2 className="mb-5 text-[22px] font-black uppercase leading-tight text-zinc-950">Questions fréquentes</h2>
  <div className="space-y-2">{document.questions.map(item=><details key={item.question} className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white">
   <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-4 text-sm font-black text-zinc-950 sm:px-5 [&::-webkit-details-marker]:hidden"><span className="min-w-0 break-words">{item.question}</span><span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 text-lg text-orange-600 transition group-open:rotate-45">+</span></summary>
   <p className="border-t border-zinc-100 px-3 py-4 text-sm leading-6 text-zinc-700 sm:px-5 md:text-[15px] md:leading-7">{item.answer}</p>
  </details>)}</div>
 </section>;
}
export function ScooterFaqSources({document}: {document: ScooterFaqDocument}) {
 return <details className="group mt-3 rounded-xl border border-zinc-200 bg-white p-3 sm:p-4" data-labelmoto-faq-sources="v26">
  <summary className="cursor-pointer list-none text-sm font-black text-zinc-950">Sources des questions fréquentes <span aria-hidden="true" className="float-right text-orange-600">+</span></summary>
  <p className="mt-2 text-xs leading-5 text-zinc-600">Témoignages déclarés, essais indépendants et données constructeur : les marchés et millésimes peuvent différer. Les expériences individuelles ne constituent pas des statistiques de fiabilité.</p>
  <div className="mt-3 space-y-3">{document.questions.map(item=><div key={item.question} className="rounded-xl bg-zinc-50 p-3"><h4 className="text-sm font-bold">{item.question}</h4><ul className="mt-2 space-y-2 text-xs leading-5">{document.sources.filter(source=>item.sourceIds.includes(source.code)).map((source,index)=><li key={`${source.code}-${source.url}-${index}`}><a href={source.url} target="_blank" rel="noopener noreferrer" className="break-words text-orange-800 underline">{source.label}</a></li>)}</ul></div>)}</div>
 </details>;
}
