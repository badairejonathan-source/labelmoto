'use client';
import {useState,useRef} from 'react';
import {doc,getDocFromServer} from 'firebase/firestore';
import {useFirebase} from '@/firebase/client';
import {METRICS,validTarget,monthsEnding,readMetrics,readContacts,safeWeb,type MonthStats} from './commercial-detail-data';
import styles from './admin-commercial.module.css';
const format=(v:number|null)=>v===null?'—':v.toLocaleString('fr-FR');
export default function AdminCommercialDetail({collection,id,month}:{collection:string;id:string;month:string}){
 const {firestore,user,profile}=useFirebase();
 const allowed=!!firestore&&!!user&&profile?.role==='admin'&&validTarget(collection,id,month);
 const [contacts,setContacts]=useState<ReturnType<typeof readContacts>|undefined>(undefined);
 const [total,setTotal]=useState<MonthStats|undefined>();
 const [stats,setStats]=useState<MonthStats[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const lock=useRef(false);
 async function load(history:boolean){
  if(!allowed||!firestore||lock.current)return;lock.current=true;setBusy(true);setError('');
  try{
   const tasks:Promise<unknown>[]=[];
   if(contacts===undefined)tasks.push(getDocFromServer(doc(firestore,collection,id)).then(s=>{setContacts(readContacts(s.data()));setTotal(readMetrics("total",s.data()));}));
   const missing=(history?monthsEnding(month):[month]).filter(m=>!stats.some(s=>s.month===m));
   for(const m of missing)tasks.push(getDocFromServer(doc(firestore,'pro_stats_monthly',m,'pros',`${collection}__${id}`)).then(s=>setStats(old=>[...old.filter(x=>x.month!==m),readMetrics(m,s.data())])));
   const results=await Promise.allSettled(tasks);if(results.some(r=>r.status==='rejected'))setError('Certaines lectures ont échoué. Les résultats disponibles sont conservés ; réessaye uniquement si nécessaire.');
  }finally{lock.current=false;setBusy(false);}
 }
 if(!allowed)return <p className={styles.notice}>Connexion administrateur et identifiant valide nécessaires pour charger les données complémentaires.</p>;
 const main=stats.find(s=>s.month===month);const history=monthsEnding(month).slice(1);const complete=history.every(m=>stats.some(s=>s.month===m));
 return <><section className={`${styles.detailCard} ${styles.fullDetail}`}><h3>Coordonnées complémentaires et revendication</h3><p className={styles.notice}>Lecture à la demande sur le Firebase configuré (production possible). 2 documents maximum pour ce mois ; historique sur demande. Aucun changement des données.</p>
 <button type="button" disabled={busy||(contacts!==undefined&&!!main)} onClick={()=>void load(false)}>{busy?'Chargement…':contacts!==undefined&&main?'Données chargées':'Charger les données de ce professionnel'}</button>
 {error&&<p role="alert">{error}</p>}
 {contacts===null?<p>Fiche introuvable dans la collection attendue.</p>:contacts?<><p>E-mail : {contacts.emails.length?contacts.emails.join(' · '):'Non renseigné'}</p>{(['instagram','facebook'] as const).map(k=><p key={k}>{k==='instagram'?'Instagram':'Facebook'} : {safeWeb(contacts[k])?<a href={safeWeb(contacts[k])!} target="_blank" rel="noopener noreferrer">{k==='instagram'?'Ouvrir Instagram':'Ouvrir Facebook'}</a>:contacts[k]||'Non renseigné'}</p>)}<p>Fiche revendiquée : {contacts.claimed===null?'Non renseigné':contacts.claimed?'Oui':'Non'}</p></>:<p>Coordonnées complémentaires non chargées.</p>}
 </section><section className={`${styles.detailCard} ${styles.fullDetail}`}><h3>Statistiques Label Moto · {month}</h3><div className={styles.metrics}>{METRICS.map(([,label],i)=><div key={label}><small>{label}</small><strong>{format(main?.values[i]??null)}</strong></div>)}</div>
 <p>{main?main.exists?'Compteurs mensuels enregistrés. — : compteur absent.':'Aucun document mensuel enregistré.': 'Statistiques internes non chargées.'}</p>
 <h3>Compteurs cumulés enregistrés sur la fiche</h3><div className={styles.metrics}>{METRICS.map(([,label],i)=><div key={label}><small>{label}</small><strong>{format(total?.values[i]??null)}</strong></div>)}</div><button type="button" disabled={busy||!main||complete} onClick={()=>void load(true)}>{complete?'Historique chargé':'Afficher les 5 mois précédents (5 lectures maximum)'}</button>
 {history.filter(m=>stats.some(s=>s.month===m)).map(m=>{const s=stats.find(x=>x.month===m)!;return <div className={styles.panel} key={m}><strong>{m}</strong><p>{s.exists?METRICS.map(([,l],i)=>`${l} : ${format(s.values[i])}`).join(' · '):'Aucune donnée enregistrée'}</p></div>;})}</section></>;
}
