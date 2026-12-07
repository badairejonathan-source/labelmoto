'use client';
import AdminSupportUnreadBadge from '@/components/app/admin-support-unread-badge';
import styles from './admin-v2-navigation.module.css';
const groups = [
 {name:'Pilotage',items:[['dashboard','Tableau de bord']]},
 {name:'Annuaire',items:[['listings','Fiches'],['add','Ajouter'],['submissions','Demandes de publication'],['modifs','Revendications et modifications'],['history','Archives des demandes']]},
 {name:'Modération',items:[['comments','Avis'],['images','Images']]},
 {name:'Messagerie',items:[['messages','Messages entrants']]},
 {name:'Marketing',items:[['stats','Vue d’ensemble'],['commercial','Base commerciale'],['prospection','Prospection actuelle'],['communication','Communication'],['reports','Rapports']]},
 {name:'Comptes',items:[['users','Gestion des comptes']]},
 {name:'Maintenance',items:[['indexes','Index publics'],['migration','Audit de migration']]}
];
export default function AdminV2Navigation({activeTab,onChange}:{activeTab:string;onChange:(value:string)=>void}){
 const selected=groups.find(g=>g.items.some(([id])=>id===activeTab))??groups[0];
 return <section className={styles.navigation} aria-label="Navigation administration V2">
 <div className={styles.heading}><div><span className={styles.eyebrow}>LABEL MOTO · ADMINISTRATION V2</span><h1>{selected.name}</h1><p>{process.env.NODE_ENV==='development'?'Prévisualisation locale · composants administratifs existants':'Administration Label Moto'}</p></div><span className={styles.local}>{process.env.NODE_ENV==='development'?'LOCAL':'V2'}</span></div>
 <nav className={styles.groups} aria-label="Rubriques">{groups.map(g=><button type="button" key={g.name} aria-pressed={g===selected} onClick={()=>{if(g!==selected)onChange(g.items[0][0]);}}>{g.name}{g.name==='Messagerie'&&<AdminSupportUnreadBadge/>}</button>)}</nav>
 <nav className={styles.sub} aria-label={`Sections ${selected.name}`}>{selected.items.map(([id,label])=><button type="button" key={id} aria-current={activeTab===id?'page':undefined} onClick={()=>onChange(id)}>{label}</button>)}</nav>
 </section>;
}
