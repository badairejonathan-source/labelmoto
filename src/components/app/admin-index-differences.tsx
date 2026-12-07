'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {useFirebase} from '@/firebase/client';
import {doc,getDocFromServer} from 'firebase/firestore';

const BASE = 'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public';

type SeoEntry = { id: string; collection?: string; title?: string; address?: string; latitude?: number | null; longitude?: number | null };
type MapEntry = { id: string; t?: string; addr?: string };
type Difference = { id: string; name: string; address: string; reason: string; group: 'seo_no_gps' | 'seo_with_gps' | 'map_only' };

function hasCoordinates(p: SeoEntry): boolean {
  return typeof p.latitude === 'number' && Number.isFinite(p.latitude)
    && typeof p.longitude === 'number' && Number.isFinite(p.longitude)
    && Math.abs(p.latitude) <= 90 && Math.abs(p.longitude) <= 180;
}

export default function AdminIndexDifferences({maintenance=false}:{maintenance?:boolean}={}) {
  const {firestore,user,profile}=useFirebase();
  const [cacheStatus,setCacheStatus]=useState('Non consulté');
  const [cacheBusy,setCacheBusy]=useState(false);
  async function inspectCache(){
    if(!firestore||!user||profile?.role!=='admin'||cacheBusy)return;
    setCacheBusy(true);
    try{const snap=await getDocFromServer(doc(firestore,'cache','map_points'));
      const data=snap.data();
      const date=data?.updatedAt?.toDate?.();
      setCacheStatus(!snap.exists()?'Document absent':`${date instanceof Date?date.toLocaleString('fr-FR'):'Date non renseignée'} · ${typeof data?.count==='number'?data.count+' points':'Nombre non renseigné'}`);
    }catch{setCacheStatus('Lecture indisponible');}finally{setCacheBusy(false);}
  }
  const [items, setItems] = useState<Difference[]>([]);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | Difference['group']>('all');

  async function inspect() {
    setBusy(true);
    setError('');
    setReady(false);
    try {
      const [seoResponse, mapResponse] = await Promise.all([
        fetch(`${BASE}/seo-pros.json`, { cache: 'no-store' }),
        fetch(`${BASE}/points.json`, { cache: 'no-store' }),
      ]);
      if (!seoResponse.ok || !mapResponse.ok) {
        throw new Error(`Index indisponible (SEO ${seoResponse.status}, carte ${mapResponse.status})`);
      }
      const seoData: unknown = await seoResponse.json();
      const mapData: unknown = await mapResponse.json();
      if (!Array.isArray(seoData) || !Array.isArray(mapData)) {
        throw new Error('Format des index inattendu');
      }
      const seo = seoData as SeoEntry[];
      const map = mapData as MapEntry[];
      const seoIds = new Set(seo.map(p => String(p.id ?? '')).filter(Boolean));
      const mapIds = new Set(map.map(p => String(p.id ?? '')).filter(Boolean));
      const differences: Difference[] = [];
      const seenSeo = new Set<string>();
      const seenMap = new Set<string>();
      for (const p of seo) {
        const id = String(p.id ?? '');
        if (!id || mapIds.has(id) || seenSeo.has(id)) continue;
        seenSeo.add(id);
        const withGps = hasCoordinates(p);
        differences.push({
          id,
          name: String(p.title || id),
          address: String(p.address || ''),
          group: withGps ? 'seo_with_gps' : 'seo_no_gps',
          reason: withGps ? 'Présente dans le SEO avec GPS, absente du fichier carte' : 'Présente dans le SEO sans GPS exploitable',
        });
      }
      for (const p of map) {
        const id = String(p.id ?? '');
        if (!id || seoIds.has(id) || seenMap.has(id)) continue;
        seenMap.add(id);
        differences.push({
          id,
          name: String(p.t || id),
          address: String(p.addr || ''),
          group: 'map_only',
          reason: 'Présente dans le fichier carte, absente de l’index SEO — vérifier un éventuel retrait',
        });
      }
      differences.sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name, 'fr'));
      setItems(differences);
      setReady(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Lecture impossible');
    } finally {
      setBusy(false);
    }
  }

  const counts = {
    seo_no_gps: items.filter(p => p.group === 'seo_no_gps').length,
    seo_with_gps: items.filter(p => p.group === 'seo_with_gps').length,
    map_only: items.filter(p => p.group === 'map_only').length,
  };
  const shown = filter === 'all' ? items : items.filter(p => p.group === filter);

  return (
    <section className="mt-3 rounded-2xl border bg-background p-4" aria-label="Diagnostic des index publics">
      {maintenance&&<div className="mb-4 rounded-xl border p-3">
        <p className="text-sm font-black">Dernière reconstruction de l’index public</p>
        <p className="text-sm" role="status">{cacheStatus}</p>
        <Button type="button" variant="outline" className="mt-2" onClick={()=>void inspectCache()} disabled={cacheBusy||!firestore||!user||profile?.role!=='admin'}>{cacheBusy?'Lecture…':'Consulter le statut (1 lecture Firestore)'}</Button>
      </div>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-black">Examiner les écarts d'index</p>
          <p className="text-xs text-muted-foreground">Comparaison en lecture seule des deux fichiers publics. Aucun scan Firestore.</p>
        </div>
        <Button type="button" variant="outline" onClick={inspect} disabled={busy}>
          {busy ? 'Comparaison…' : 'Comparer les index'}
        </Button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      {ready && (
        <div className="mt-4 space-y-3">
          <p className="text-xs text-muted-foreground">
            {items.length} identifiants différents : {counts.seo_no_gps} sans GPS, {counts.seo_with_gps} avec GPS mais absents du fichier carte,
            {' '}{counts.map_only} présents uniquement dans la carte. Ce sont des différences d'index, pas des fiches publiques déclarées absentes.
            Le cache live et le statut réel des retraits ne sont pas vérifiés ici.
          </p>
          <div className="flex flex-wrap gap-2">
            {([
              ['all', `Tous (${items.length})`],
              ['seo_with_gps', `Avec GPS (${counts.seo_with_gps})`],
              ['seo_no_gps', `Sans GPS (${counts.seo_no_gps})`],
              ['map_only', `Carte uniquement (${counts.map_only})`],
            ] as const).map(([value, label]) => (
              <Button key={value} type="button" size="sm" variant={filter === value ? 'default' : 'outline'} onClick={() => setFilter(value)}>{label}</Button>
            ))}
          </div>
          <div className="max-h-[420px] overflow-y-auto divide-y rounded-xl border">
            {shown.map((item) => (
              <div key={`${item.group}:${item.id}`} className="p-3 text-xs space-y-1">
                <p className="font-bold">{item.name}</p>
                <p className="text-muted-foreground">{item.address || 'Adresse non renseignée'} — ID : {item.id}</p>
                <p>{item.reason}</p>
              </div>
            ))}
            {shown.length === 0 && <p className="p-3 text-xs text-muted-foreground">Aucune entrée dans cette catégorie.</p>}
          </div>
        </div>
      )}
    </section>
  );
}
