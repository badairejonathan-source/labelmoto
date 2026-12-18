'use client';
import { useState } from 'react';

type Vehicle = {id:string; name:string; brand:string; type:'moto'|'scooter'};
type Props = {
  vehicles: Vehicle[]; categories: string[]; dealers: string[];
  initial: {vehicle:string; brand:string; moto:string; category:string; query:string; dealer:string};
};
const field='mt-1 min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm';
export default function FiltresUnifies({vehicles,categories,dealers,initial}:Props) {
  const [vehicle,setVehicle]=useState(initial.vehicle),[brand,setBrand]=useState(initial.brand),[moto,setMoto]=useState(initial.moto);
  const typed=vehicles.filter(v=>!vehicle||v.type===vehicle);
  const brands=[...new Set(typed.map(v=>v.brand))].sort((a,b)=>a.localeCompare(b,'fr'));
  return <form method="GET" action="/entretien/consommables" className="mb-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="text-xs font-semibold text-zinc-700">Produit ou référence<input name="q" defaultValue={initial.query} placeholder="Ex. bougie, LMAR8L-9, top case" className={field}/></label>
      <label className="text-xs font-semibold text-zinc-700">Type de véhicule<select name="vehicule" value={vehicle} onChange={e=>{setVehicle(e.target.value);setBrand('');setMoto('');}} className={field}><option value="">Tous</option><option value="moto">Moto</option><option value="scooter">Scooter</option></select></label>
      <label className="text-xs font-semibold text-zinc-700">Marque du véhicule<select name="brand" value={brand} onChange={e=>{setBrand(e.target.value);setMoto('');}} className={field}><option value="">Toutes</option>{brands.map(v=><option key={v} value={v}>{v.toUpperCase()}</option>)}</select></label>
      <label className="text-xs font-semibold text-zinc-700">Modèle<select name="moto" value={moto} onChange={e=>setMoto(e.target.value)} className={field}><option value="">Tous</option>{typed.filter(v=>!brand||v.brand===brand).sort((a,b)=>a.name.localeCompare(b.name,'fr')).map(v=><option key={v.id} value={v.id}>{v.name}</option>)}</select></label>
      <label className="text-xs font-semibold text-zinc-700">Catégorie<select name="category" defaultValue={initial.category} className={field}><option value="">Toutes</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label>
      <label className="text-xs font-semibold text-zinc-700">Revendeur<select name="revendeur" defaultValue={initial.dealer} className={field}><option value="">Tous</option>{dealers.map(d=><option key={d} value={d}>{d}</option>)}</select></label>
    </div>
    <div className="mt-4 flex flex-wrap gap-2"><button type="submit" className="min-h-11 rounded-lg bg-orange-600 px-5 font-bold text-white hover:bg-orange-700">Rechercher</button><a href="/entretien/consommables" className="flex min-h-11 items-center rounded-lg border border-zinc-200 px-4 text-sm font-semibold text-zinc-700">Effacer les filtres</a></div>
    <p className="mt-2 text-xs text-zinc-500">La sélection d'un modèle privilégie ses références documentées. Les équipements universels restent soumis à vérification du montage.</p>
  </form>;
}
