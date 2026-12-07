'use client';
import {useState} from 'react';
import type {Snapshot} from '@/lib/motaro-marketing';
import {useFirebase} from '@/firebase/client';
import AdminStats from '@/components/app/admin-stats';
import MotaroMarketing from '@/components/app/admin-motaro-marketing';
export default function AdminMarketingShell({snapshot,connected=false}:{snapshot?:Snapshot;connected?:boolean}={}){const {user}=useFirebase();const [view,setView]=useState<'internal'|'google'>('internal');return <div className="space-y-4"><div className="flex flex-wrap gap-2"><button className={'rounded-xl border px-4 py-2 text-sm font-bold '+(view==='internal'?'bg-[#102b43] text-white':'')} onClick={()=>setView('internal')}>Statistiques Label Moto</button><button className={'rounded-xl border px-4 py-2 text-sm font-bold '+(view==='google'?'bg-[#cf5900] text-white':'')} onClick={()=>setView('google')}>Google · Marketing</button></div>{view==='internal'?<AdminStats/>:connected&&!snapshot?<p role="status">Rapport Google indisponible pour le moment. Les statistiques internes restent accessibles.</p>:<MotaroMarketing connectedSnapshot={snapshot} preview={process.env.NODE_ENV === 'development'} getToken={async()=>{if(!user)throw Error('Connexion requise');return user.getIdToken();}}/>}</div>;}
