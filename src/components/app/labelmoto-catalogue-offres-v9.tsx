"use client";
import { useState } from 'react';
import { produitsMarchands, titreProduit } from '@/lib/labelmoto-offres-v9';
import { OffresProduit } from './labelmoto-offres-v9';
const categories = [...new Set(produitsMarchands.map(p=>p.categorie))].sort();
const marchands = [...new Set(produitsMarchands.flatMap(p=>p.offres.map(o=>o.revendeur)))].sort((a,b)=>a.localeCompare(b,'fr'));
export default function CatalogueOffresV9({ initial = '' }: { initial?: string }) {
  const [query,setQuery]=useState(initial), [categorie,setCategorie]=useState(''), [marchand,setMarchand]=useState(''), [limit,setLimit]=useState(12);
  const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const matches=produitsMarchands.filter(p=>(!categorie||p.categorie===categorie)&&(!marchand||p.offres.some(o=>o.revendeur===marchand))&&normalize(`${titreProduit(p)} ${p.reference??''} ${p.id}`).includes(normalize(query.trim())));
  return <section id="offres-marchandes" className="scroll-mt-24 mx-auto max-w-6xl py-6 text-zinc-900">
    <h2 className="text-2xl font-black">Comparer les offres marchandes</h2>
    <p className="mt-2 text-sm text-zinc-600">Recherche par produit ou référence, indépendante de la sélection de moto. Prix observés, hors livraison ; montage, stock et tarif actuel à vérifier. Aperçu local V9, aucun lien affilié activé.</p>
    <div className="my-4 grid gap-3 md:grid-cols-3">
      <label className="text-xs font-semibold">Produit ou référence<input className="mt-1 w-full rounded-lg border border-zinc-300 p-2 text-sm" value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);}} placeholder="Ex. HF650, Motul"/></label>
      <label className="text-xs font-semibold">Catégorie<select className="mt-1 w-full rounded-lg border border-zinc-300 p-2 text-sm" value={categorie} onChange={e=>{setCategorie(e.target.value);setLimit(12);}}><option value="">Toutes</option>{categories.map(c=><option key={c} value={c}>{c.replaceAll('_',' ')}</option>)}</select></label>
      <label className="text-xs font-semibold">Revendeur<select className="mt-1 w-full rounded-lg border border-zinc-300 p-2 text-sm" value={marchand} onChange={e=>{setMarchand(e.target.value);setLimit(12);}}><option value="">Tous</option>{marchands.map(m=><option key={m}>{m}</option>)}</select></label>
    </div>
    <p className="text-sm font-bold text-sky-700">{matches.length} produits · {matches.reduce((n,p)=>n+p.offres.filter(o=>!marchand||o.revendeur===marchand).length,0)} liens</p>
    <div className="grid items-start gap-2 md:grid-cols-2">{matches.slice(0,limit).map(p=><OffresProduit key={p.id} id={p.id} toutes lienCatalogue={false} filtre={marchand}/>)}</div>
  {matches.length>limit && <button type="button" onClick={()=>setLimit(n=>n+12)} className="mt-4 rounded-lg border border-orange-300 px-4 py-2 font-bold text-orange-700">Afficher 12 produits supplémentaires</button>}
  </section>;
}
