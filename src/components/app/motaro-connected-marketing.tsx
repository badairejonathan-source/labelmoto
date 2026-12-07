'use client';
import {useEffect,useState,useRef} from 'react';
import {useFirebase} from '@/firebase/client';
import {parseSnapshot,validMonth,type Snapshot} from '@/lib/motaro-marketing';
import AdminMarketingShell from './admin-marketing-shell';
import AdminCommercial,{setConnectedCommercialData,clearConnectedCommercialData} from './admin-commercial';
import AdminCommunication from './admin-communication';
import AdminReports from './admin-reports';
import styles from './admin-commercial.module.css';
type Bundle={snapshot:Snapshot;commercial?:unknown};
let sessionUid='';let rememberedMonth='';
const cache=new Map<string,{until:number;bundle:Bundle}>();
const pending=new Map<string,Promise<Bundle>>();
function previousMonth(){const d=new Date();return new Date(Date.UTC(d.getFullYear(),d.getMonth(),0)).toISOString().slice(0,7);}
export default function MotaroConnectedMarketing({tab}:{tab:'stats'|'commercial'|'communication'|'reports'}){
 const {user,profile}=useFirebase();const uid=user?.uid??'';const allowed=!!uid&&profile?.role==='admin';
 const [month,setMonth]=useState(()=>sessionUid===uid&&rememberedMonth?rememberedMonth:previousMonth());
 const [ready,setReady]=useState<{uid:string;month:string;snapshot:Snapshot;version:number}|null>(null);
 const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);const [busy,setBusy]=useState(false);
 const serial=useRef(0);
 const kind=tab==='stats'?'stats':'commercial';
 const [sessionReady,setSessionReady]=useState('');
 useEffect(()=>{
  if(sessionUid!==uid){sessionUid=uid;rememberedMonth='';cache.clear();pending.clear();clearConnectedCommercialData();}
  setSessionReady(allowed?uid:'');
 },[uid,allowed]);
 useEffect(()=>{if(!allowed||!user||sessionReady!==uid||tab==='communication'||!validMonth(month))return;const seq=++serial.current;let cancelled=false;
  rememberedMonth=month;setBusy(true);setError('');setReady(null);
  const k=uid+'|'+kind+'|'+month;
  async function load(){try{
   const hit=cache.get(k);let bundle:Bundle;
   if(hit&&hit.until>Date.now())bundle=hit.bundle;else{
    let task=pending.get(k);if(!task){task=(async()=>{const token=await user!.getIdToken();const r=await fetch('/api/admin/motaro?'+(kind==='commercial'?'commercial=1&':'')+'month='+encodeURIComponent(month),{headers:{Authorization:'Bearer '+token},cache:'no-store'});const v=await r.json();if(!r.ok)throw Error(v.error||'Lecture impossible');if(!v.snapshot)throw Error('Aucun cache disponible pour ce mois.');return {snapshot:parseSnapshot(v.snapshot,month),commercial:v.commercial};})();pending.set(k,task);}
    try{bundle=await task;}finally{if(pending.get(k)===task)pending.delete(k);}
   }
   if(cancelled||seq!==serial.current||sessionUid!==uid)return;
   if(kind==='commercial')setConnectedCommercialData(bundle.commercial);
   cache.set(k,{until:hit&&hit.until>Date.now()?hit.until:Date.now()+300000,bundle});while(cache.size>3)cache.delete(cache.keys().next().value!);
   setReady({uid,month,snapshot:bundle.snapshot,version:seq});
  }catch(e){if(!cancelled&&seq===serial.current)setError(e instanceof Error?e.message:'Lecture impossible');}finally{if(!cancelled&&seq===serial.current)setBusy(false);}}
  void load();return()=>{cancelled=true;};
 },[allowed,uid,user,month,attempt,tab,sessionReady]);
 const current=ready?.uid===uid&&ready.month===month?ready:null;
 if(!allowed||sessionReady!==uid)return <p>Connexion administrateur nécessaire.</p>;
 if(tab==='communication')return <AdminCommunication key={uid}/>;
 return <div className={styles.root}><div className={styles.panel}><div className={styles.actions}><label>Période Google<input type="month" value={month} max={new Date().toISOString().slice(0,7)} onChange={e=>{if(validMonth(e.target.value))setMonth(e.target.value);}} disabled={busy}/></label><button disabled={busy||!allowed} onClick={()=>{cache.delete(uid+'|'+kind+'|'+month);setAttempt(v=>v+1);}}>Actualiser depuis le cache</button></div>{busy&&<p>Chargement MOTARO…</p>}{error&&<p role="alert">{error}</p>}{current&&<p>Du {current.snapshot.period.startDate} au {current.snapshot.period.endDate} · dernière collecte : {new Date(current.snapshot.generatedAt).toLocaleString('fr-FR')}. Données Google disponibles, non exhaustives.</p>}</div>{tab==='stats'?<AdminMarketingShell key={uid} connected snapshot={current?.snapshot}/>:current&&<div key={current.uid+'|'+current.month+'|'+current.version}>{tab==='commercial'?<AdminCommercial connected/>:<AdminReports/>}</div>}</div>;
}
