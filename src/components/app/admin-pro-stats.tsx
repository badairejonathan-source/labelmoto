'use client';

import { useEffect, useMemo, useState } from 'react';
import { doc, getDoc, type Firestore } from 'firebase/firestore';
import { useFirebase } from '@/firebase/client';
import { loadPublicSeoPros } from '@/lib/public-seo-pros';
import { Search } from 'lucide-react';
import Link from 'next/link';

type Collection = 'concessions' | 'associations' | 'relais' | 'creators';
const COLLECTIONS: Collection[] = ['concessions','associations','relais','creators'];
const METRICS = [
  ['stats_vues','Vues','eye'],
  ['stats_tel','Téléphone','phone'],
  ['stats_web','Site web','web'],
  ['stats_itineraire','Itinéraire','route'],
  ['stats_instagram','Instagram','instagram'],
  ['stats_facebook','Facebook','facebook'],
  ['stats_email','E-mail','mail'],
] as const;

type Pro = { collection: Collection; id: string; title: string; address: string };
type Month = { month: string; exists: boolean; metrics: Record<string, number>; emailRecorded: boolean };

function lastMonths(n: number): string[] {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Paris',year:'numeric',month:'2-digit'}).formatToParts(new Date());
  let year = Number(parts.find(p => p.type==='year')?.value);
  let month = Number(parts.find(p => p.type==='month')?.value);
  const result: string[] = [];
  for(let i=0;i<n;i++) {
    result.push(`${year}-${String(month).padStart(2,'0')}`);
    month--; if(month<1) {month=12;year--;}
  }
  return result;
}
function monthLabel(month: string) {
  const [y,m] = month.split('-').map(Number);
  return new Intl.DateTimeFormat('fr-FR', {month:'long',year:'numeric'}).format(new Date(y,m-1,1));
}
function normalize(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
async function readSixMonths(db: Firestore, pro: Pro): Promise<Month[]> {
  const months = lastMonths(6);
  return Promise.all(months.map(async month => {
    const snapshot = await getDoc(doc(db, 'pro_stats_monthly', month, 'pros', `${pro.collection}__${pro.id}`));
    const data = snapshot.data() || {};
    const metrics: Record<string,number> = {};
    for (const [field] of METRICS) metrics[field] = Number(data[field] || 0);
    return {month, exists: snapshot.exists(), metrics, emailRecorded: typeof data.stats_email === 'number'};
  }));
}
export default function AdminProStats() {
  const {firestore} = useFirebase();
  const [query, setQuery] = useState('');
  const [catalog, setCatalog] = useState<Pro[]>([]);
  const [catalogError, setCatalogError] = useState('');
  const [collection, setCollection] = useState<Collection>('concessions');
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [selected, setSelected] = useState<Pro|null>(null);
  const [months, setMonths] = useState<Month[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled=false;
    void loadPublicSeoPros().then(pros => {
      if(cancelled) return;
      setCatalog(pros.filter(p=> COLLECTIONS.includes(p.collection as Collection) && !!p.id)
        .map(p=>({collection:p.collection as Collection,id:p.id,title:p.title||p.id,address:p.address||''})));
    }).catch(() => { if(!cancelled) setCatalogError('Index public indisponible. La recherche par identifiant reste possible.'); });
    return () => {cancelled=true;};
  }, []);

  const choices=useMemo(() => {
    if(query.trim().length<2) return [];
    const q=normalize(query.trim());
    return catalog.filter(p=>normalize(`${p.title} ${p.address} ${p.id}`).includes(q)).slice(0,25);
  },[catalog,query]);

  useEffect(() => {
    const params=new URLSearchParams(window.location.search);
    const targetCollection=params.get('statsCollection') as Collection | null;
    const targetId=params.get('statsId');
    if(targetCollection && COLLECTIONS.includes(targetCollection) && targetId && targetId.length<201) {
      setCollection(targetCollection);
      setId(targetId);
    }
  }, []);

  async function load() {
    const selectedId=id.trim();
    if(!firestore || !selectedId || selectedId.includes('/') || selectedId.length>200) {
      setError('Sélectionne une fiche valide.'); return;
    }
    const match=catalog.find(p=>p.collection===collection && p.id===selectedId);
    const pro={collection,id:selectedId,title:match?.title || title || selectedId,address:match?.address||''};
    setBusy(true);setError('');setSelected(pro);setMonths([]);
    try {setMonths(await readSixMonths(firestore,pro));}
    catch(e) {setError('Lecture refusée ou indisponible. Vérifie les droits administrateur.');}
    finally {setBusy(false);}
  }
  const total = (field:string)=>months.filter(m=>m.exists).reduce((sum,m)=>sum+m.metrics[field],0);
  return <section className="rounded-3xl border bg-white p-4 md:p-6 space-y-5">
    <div><h3 className="text-lg font-black">Statistiques par professionnel</h3>
      <p className="mt-1 text-sm text-muted-foreground">Recherche par nom, ville ou identifiant. Six mois maximum, six lectures ciblées par consultation.</p></div>
    <label className="block text-sm font-semibold">Rechercher une fiche
      <div className="mt-2 flex items-center gap-2 rounded-xl border px-3"><Search className="h-4 w-4"/>
        <input className="w-full bg-transparent py-3 text-sm outline-none" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nom, ville ou identifiant" />
      </div>
    </label>
    {catalogError && <p className="text-sm text-amber-700">{catalogError}</p>}
    {choices.length>0 && <div className="max-h-52 overflow-y-auto rounded-xl border">
      {choices.map(p=><button type="button" key={`${p.collection}/${p.id}`} onClick={()=>{setCollection(p.collection);setId(p.id);setTitle(p.title);setQuery(p.title);}}
        className="block w-full border-b p-3 text-left text-sm hover:bg-orange-50">
        <strong>{p.title}</strong><span className="ml-2 text-xs text-muted-foreground">{p.address} · {p.collection}</span>
      </button>)}
    </div>}
    <div className="grid gap-3 sm:grid-cols-[170px_1fr_auto] sm:items-end">
      <label className="text-sm font-semibold">Collection
        <select className="mt-1 h-11 w-full rounded-xl border bg-white px-2" value={collection} onChange={e=>setCollection(e.target.value as Collection)}>
          {COLLECTIONS.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="text-sm font-semibold">Identifiant de la fiche
        <input className="mt-1 h-11 w-full rounded-xl border px-3" value={id} onChange={e=>setId(e.target.value)} placeholder="ID Firestore exact" />
      </label>
      <button type="button" disabled={busy || !firestore || !id.trim()} onClick={()=>void load()}
        className="h-11 rounded-xl bg-orange-600 px-5 font-bold text-white disabled:opacity-50">{busy?'Chargement...':'Voir les statistiques'}</button>
    </div>
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    {selected && <div className="space-y-4 border-t pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h4 className="text-lg font-black">{selected.title}</h4>
        <p className="text-xs text-muted-foreground">{selected.collection} / {selected.id}</p></div>
        <Link href={selected.collection==='creators'?`/creators/${selected.id}`:selected.collection==='associations'?`/associations/${selected.id}`:selected.collection==='relais'?`/relais/${selected.id}`:`/concessions/${selected.id}`}
          target="_blank" className="text-sm font-semibold text-orange-700">Voir la fiche</Link>
      </div>
      <p className="text-xs text-muted-foreground">Totaux des six mois consultés, pas l'historique complet. E-mail : données disponibles uniquement depuis l'activation du suivi.</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
        {METRICS.map(([field,label])=><div key={field} className="rounded-xl border bg-zinc-50 p-3">
          <p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-bold">{months.length ? total(field).toLocaleString('fr-FR') : '—'}</p>
        </div>)}
      </div>
      <div className="space-y-2"><h5 className="font-bold">Historique mensuel</h5>
        {months.map(m=><div key={m.month} className="rounded-xl border p-3">
          <div className="mb-2 flex justify-between gap-2"><strong className="capitalize text-sm">{monthLabel(m.month)}</strong>
            <span className="text-xs text-muted-foreground">{m.exists?'Enregistré':'Aucune donnée'}</span></div>
          <div className="grid grid-cols-3 gap-2 text-sm sm:grid-cols-4 lg:grid-cols-7">
            {METRICS.map(([field,label])=><div key={field}><p className="text-xs text-muted-foreground">{label}</p>
              <strong>{m.exists && (field !== 'stats_email' || m.emailRecorded) ? m.metrics[field].toLocaleString('fr-FR'):'—'}</strong></div>)}
          </div>
        </div>)}
      </div>
    </div>}
  </section>;
}
