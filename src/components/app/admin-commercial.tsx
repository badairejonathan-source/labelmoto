'use client';
import { DEPARTMENTS } from '@/app/lib/departments';
import {useMemo,useState,useEffect,useRef,useId,type ChangeEvent} from 'react';
import {professionalMatchesCategory, type ProfessionalCategorySlug} from '@/app/lib/professional-categories';
import styles from './admin-commercial.module.css';
import AdminCommercialDetail from './admin-commercial-detail';
import CommercialFollowup from './commercial-followup';
export type CommercialRow={appSection:string;creatorType?:string;activite?:string;specialties?:string[];collection:string;id:string;title:string;slug:string;address:string;category:string;departement:string;country:string;phone:string;website:string;brands?:string[];position?:number|null;clicks:number|null;impressions:number|null};
type Row=CommercialRow;
type Data={month:string;rows:Row[];unmatched:number};
const key=(r:Row)=>JSON.stringify([r.collection,r.id]);
const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const labels:Record<string,string>={concessions:'Établissements',associations:'Associations',relais:'Relais motards',creators:'Créateurs'};
const fmt=(n:number|null)=>n===null?'—':n.toLocaleString('fr-FR');
function website(s:string){try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:null;}catch{return null;}}
function parse(v:unknown):Data{const d=v as Data;if(!d||!/^\d{4}-(0[1-9]|1[0-2])$/.test(d.month)||!Array.isArray(d.rows)||d.rows.length>30000||!Number.isSafeInteger(d.unmatched)||d.unmatched<0)throw Error('Rapport invalide');const seen=new Set<string>();for(const r of d.rows){if(!r||!Object.prototype.hasOwnProperty.call(labels,r.collection)||!['id','title','slug','address','category','departement','country','phone','website'].every(k=>typeof r[k as keyof Row]==='string')||!r.id||!['shopping','service','both','association','relais','creator'].includes(r.appSection)||(r.brands!==undefined&&(!Array.isArray(r.brands)||!r.brands.every(b=>typeof b==='string')))||(r.position!=null&&(!Number.isFinite(r.position)||r.position<0))||seen.has(key(r))||![r.clicks,r.impressions].every(n=>n===null||(Number.isSafeInteger(n)&&n>=0))||(r.clicks===null)!==(r.impressions===null))throw Error('Ligne invalide ou dupliquée');seen.add(key(r));}return d;}
type MapDirectoryFilterId =
  | ProfessionalCategorySlug
  | 'association'
  | 'relais';

const MAP_DIRECTORY_FILTER_IDS:
  readonly MapDirectoryFilterId[] = [
    'concessionnaires-revendeurs',
    'ateliers-mecaniciens',
    'association',
    'relais',
    'equipement-accessoires',
    'location-moto',
    'transport-moto',
    'preparateurs-moto',
    'peintres-carrossiers',
    'selliers-moto',
    'photographes-videastes',
    'formation-moto-ecoles',
  ];

const MAP_DIRECTORY_FILTER_ID_SET =
  new Set<string>(
    MAP_DIRECTORY_FILTER_IDS
  );

function normalizeMapDirectoryFilterId(
  raw: string
): MapDirectoryFilterId | null {
  const value =
    String(
      raw ||
      ''
    ).trim();

  if (!value) {
    return null;
  }

  const legacyMap:
    Record<string, MapDirectoryFilterId> = {
      shopping: 'concessionnaires-revendeurs',
      service: 'ateliers-mecaniciens',
      creator: 'photographes-videastes',
    };

  const normalized =
    legacyMap[value] ||
    value;

  return MAP_DIRECTORY_FILTER_ID_SET.has(
    normalized
  )
    ? normalized as MapDirectoryFilterId
    : null;
}

function mapPointMatchesDirectoryFilter(
  point: Row,
  filter: string
): boolean {
  const normalized =
    normalizeMapDirectoryFilterId(
      filter
    );

  if (!normalized) {
    return false;
  }

  if (
    normalized === 'association'
  ) {
    return (
      point.appSection ===
      'association'
    );
  }

  if (
    normalized === 'relais'
  ) {
    return (
      point.appSection ===
      'relais'
    );
  }

  if (
    point.appSection ===
      'association' ||
    point.appSection ===
      'relais'
  ) {
    return false;
  }

  return professionalMatchesCategory(
    {
      title:
        point.title,

      category:
        point.category,

      appSection:
        point.appSection,

      collection:
        'concessions',

      creatorType:
        (point as any)
          .creatorType,

      activite:
        (point as any)
          .activite,

      specialties:
        (point as any)
          .specialties,
    },
    normalized
  );
}


const métiers = [["concessionnaires-revendeurs", "Concessions"], ["ateliers-mecaniciens", "Ateliers"], ["association", "Associations"], ["relais", "Relais moto"], ["equipement-accessoires", "Équipement & accessoires"], ["location-moto", "Location moto"], ["transport-moto", "Transport moto"], ["preparateurs-moto", "Préparateur moto"], ["peintres-carrossiers", "Peintres - carrossiers"], ["selliers-moto", "Sellerie"], ["photographes-videastes", "Photographe - vidéaste"], ["formation-moto-ecoles", "Formateur conduite"]] as const;
function departmentLabel(code:string):string {
 const name=DEPARTMENTS.find(d=>String(d.code).toUpperCase()===code.toUpperCase())?.name;
 return name?`${code} — ${name}`:code==='00'?'00 — Département non renseigné':`${code} — Nom non renseigné`;
}
const countryNames:Record<string,string>={AD:'Andorre',DE:'Allemagne',BE:'Belgique',ES:'Espagne',IT:'Italie',LU:'Luxembourg',MC:'Monaco',NL:'Pays-Bas',GB:'Royaume-Uni',CH:'Suisse',PT:'Portugal'};
const countryCode=(r:Row)=>r.country.trim().toUpperCase();
const foreign=(r:Row)=>!!countryCode(r)&&countryCode(r)!=='FR';
const validDept=(r:Row)=>!foreign(r)&&DEPARTMENTS.some(d=>String(d.code).toUpperCase()===r.departement.toUpperCase());
const geoLabel=(r:Row)=>foreign(r)?(countryNames[countryCode(r)]||countryCode(r)):validDept(r)?departmentLabel(r.departement):'Adresse à vérifier';
const geoMatches=(r:Row,choice:string)=>!choice||(choice==='foreign'?foreign(r):choice==='unknown'?!foreign(r)&&!validDept(r):choice.startsWith('country:')?countryCode(r)===choice.slice(8):validDept(r)&&r.departement===choice);
type FilterOption={value:string;label:string};
function CommercialFilter({label,value,options,onChange,searchable=false,geography=false}:{label:string;value:string;options:readonly FilterOption[];onChange:(v:string)=>void;searchable?:boolean;geography?:boolean}){
 const [open,setOpen]=useState(false),[search,setSearch]=useState(''),[zone,setZone]=useState<'fr'|'foreign'>('fr');
 const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const id=useId();
 useEffect(()=>{if(!open)return;function outside(e:PointerEvent){if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false);}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside);},[open]);
 function close(){setOpen(false);trigger.current?.focus();}
 const shown=options.filter(o=>(!geography||!o.value||(zone==='foreign'?(o.value==='foreign'||o.value.startsWith('country:')):(o.value!=='foreign'&&!o.value.startsWith('country:'))))&&(!search||norm(o.label).includes(norm(search))));
 return <div ref={root} className={styles.filter} style={{position:"relative",minWidth:0,display:"grid",gap:5,alignContent:"start",zIndex:open?50:undefined}} onBlur={e=>{if(e.relatedTarget instanceof Node&&!e.currentTarget.contains(e.relatedTarget))setOpen(false);}} onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();close();}}}>
 <span id={id+'-label'}>{label}</span><button ref={trigger} type="button" className={styles.filterTrigger} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",minHeight:42,textAlign:"left",borderRadius:10,padding:"10px 12px",fontSize:14}} aria-expanded={open} aria-controls={id+'-options'} aria-labelledby={id+'-label '+id+'-value'} onClick={()=>{setSearch('');if(geography)setZone(value==='foreign'||value.startsWith('country:')?'foreign':'fr');setOpen(v=>!v);}}><span id={id+'-value'}>{options.find(o=>o.value===value)?.label??options[0]?.label}</span><span aria-hidden="true" style={{display:"block",width:8,height:8,borderRight:"2px solid currentColor",borderBottom:"2px solid currentColor",transform:open?"rotate(225deg)":"rotate(45deg)",flexShrink:0,marginRight:3}}/></button>
 {open&&<div id={id+'-options'} className={styles.filterDropdown} style={{display:"flex",flexDirection:"column",gap:6,position:"absolute",top:"calc(100% + 5px)",left:0,zIndex:51,width:"100%",maxWidth:"100%",minWidth:0,maxHeight:280,boxSizing:"border-box",overflow:"hidden",border:"1px solid #cbd5df",borderRadius:12,padding:6,background:"#fff",boxShadow:"0 6px 18px #102b4314"}} role="group" aria-labelledby={id+'-label'}>{geography&&<div style={{display:'flex',gap:4,flexShrink:0}}>{(['fr','foreign'] as const).map(z=><button key={z} type="button" aria-pressed={zone===z} style={{flex:1,minWidth:0,padding:'8px 4px',borderRadius:8,fontSize:12,background:zone===z?'#102b43':'#edf2f6',color:zone===z?'#fff':'#102b43'}} onClick={()=>{setZone(z);setSearch('');}}>{z==='fr'?'France':'Pays frontaliers'}</button>)}</div>}{searchable&&<input style={{width:"100%",minWidth:0,boxSizing:"border-box",flexShrink:0,fontSize:16,borderRadius:10}} aria-label="Rechercher une zone géographique" placeholder={geography&&zone==='foreign'?'Rechercher un pays…':'Numéro ou nom du département…'} value={search} onChange={e=>setSearch(e.target.value)}/>}<div className={styles.filterList} style={{display:"flex",flexDirection:"column",gap:2,minHeight:0,maxHeight:220,overflowY:"auto",overflowX:"hidden",overscrollBehavior:"contain",width:"100%",minWidth:0}}>{shown.map(o=><button key={o.value} type="button" aria-pressed={o.value===value} style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,width:"100%",minWidth:0,boxSizing:"border-box",textAlign:"left",whiteSpace:"normal",overflowWrap:"anywhere",minHeight:40,padding:"9px 12px",fontSize:14,lineHeight:1.35,fontWeight:o.value===value?600:400,border:0,borderRadius:8,background:o.value===value?"#102b43":"transparent",color:o.value===value?"#fff":"#102b43",boxShadow:"none"}} onClick={()=>{onChange(o.value);close();}}><span>{o.label}</span>{o.value===value&&<span aria-hidden="true">✓</span>}</button>)}{!shown.length&&<p>Aucun résultat.</p>}</div></div>}</div>;
}
let localData:Data|null=null;let localSelection=new Set<string>();
export function getCommercialReportData(){return localData;}
export function setConnectedCommercialData(value:unknown){const next=parse(value);const keys=new Set(next.rows.map(key));localSelection=new Set([...localSelection].filter(k=>keys.has(k)));localData=next;}
export function clearConnectedCommercialData(){localData=null;localSelection=new Set();}
export function getCommercialSelection(){return (localData?.rows??[]).filter(r=>localSelection.has(key(r)));}
export default function AdminCommercial({connected=false}:{connected?:boolean}={}){const [data,setData]=useState<Data|null>(localData),[error,setError]=useState(''),[query,setQuery]=useState(''),[dept,setDept]=useState(''),[sort,setSort]=useState('title'),[page,setPage]=useState(0),[selected,setSelected]=useState<Set<string>>(()=>new Set(localSelection)),[detail,setDetail]=useState<Row|null>(null),[metier,setMetier]=useState('');
useEffect(()=>{localData=data;localSelection=new Set(selected);},[data,selected]);
const dialog=useRef<HTMLDialogElement>(null);useEffect(()=>{if(detail&&!dialog.current?.open)dialog.current?.showModal();else if(!detail&&dialog.current?.open)dialog.current.close();},[detail]);
const rows=data?.rows;
const departments=useMemo(()=>Array.from(new Set((rows??[]).filter(validDept).map(r=>r.departement))).sort(),[rows]);
const countries=useMemo(()=>Array.from(new Set((rows??[]).filter(foreign).map(countryCode))).sort((a,b)=>(countryNames[a]||a).localeCompare(countryNames[b]||b,'fr')),[rows]);
const filtered=useMemo(()=>(rows??[]).filter(r=>(!query||norm(r.title).includes(norm(query)))&&geoMatches(r,dept)&&(!metier||mapPointMatchesDirectoryFilter(r,metier))).sort((a,b)=>sort==='title'?a.title.localeCompare(b.title,'fr'):((b[sort as 'clicks'|'impressions']??-1)-(a[sort as 'clicks'|'impressions']??-1))||a.title.localeCompare(b.title,'fr')),[rows,query,dept,metier,sort]);
const visible=filtered.slice(page*25,page*25+25);const reset=(fn:(s:string)=>void)=>(e:ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{fn(e.target.value);setPage(0);};const toggle=(r:Row)=>setSelected(old=>{const n=new Set(old);if(n.has(key(r)))n.delete(key(r));else n.add(key(r));return n;});
return <section className={styles.root}><header className={styles.hero}><small>MARKETING · BASE COMMERCIALE</small><h2>Professionnels et visibilité</h2><p>Recherche dans l’annuaire et statistiques Google rapprochées. Recherche locale ; données complémentaires sur demande.</p></header><div className={styles.panel}>{connected&&<p>Base commerciale synchronisée · aucune importation nécessaire.</p>}{!connected&&<label>Importer le rapport commercial local <input type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>20000000)throw Error('Fichier trop volumineux');const d=parse(JSON.parse(await f.text()));setData(d);setSelected(new Set());setQuery('');setDept('');setMetier('');setDetail(null);setPage(0);setError('');}catch(err){setError(err instanceof Error?err.message:'Import impossible');}}}/></label>}{error&&<p role="alert">{error}</p>}</div>{data&&<><div className={styles.metrics}>{[['Professionnels',data.rows.length],['Avec données Google',data.rows.filter(r=>r.clicks!==null).length],['Sans données attribuées',data.rows.filter(r=>r.clicks===null).length],['Sélection',selected.size]].map(([label,n])=><div key={label}><small>{label}</small><strong>{Number(n).toLocaleString('fr-FR')}</strong></div>)}</div><div className={styles.panel}><p>Période Google : {data.month} · {data.unmatched} statistiques sans fiche correspondante. Coordonnées issues de l’index public ; coordonnées complémentaires et interactions disponibles dans le dossier, sur demande.</p><div className={styles.filters}><label>Nom du professionnel<input value={query} onChange={reset(setQuery)} placeholder="Rechercher un nom…"/></label><CommercialFilter key="metier" label="Métier" value={metier} options={[{value:"",label:"Tous les métiers"},...métiers.map(([value,label])=>({value,label}))]} onChange={v=>{setMetier(v);setPage(0);}}/><CommercialFilter key="dept" label="Département / Pays" value={dept} searchable geography options={[{value:"",label:"Tous"},{value:"unknown",label:"Adresse à vérifier"},...departments.map(v=>({value:v,label:departmentLabel(v)})),{value:"foreign",label:"Tous les pays frontaliers"},...countries.map(v=>({value:"country:"+v,label:countryNames[v]||v}))]} onChange={v=>{setDept(v);setPage(0);}}/></div><div className={styles.actions}><strong>{filtered.length.toLocaleString('fr-FR')} résultats</strong><button onClick={()=>setSelected(old=>new Set([...old,...visible.map(key)]))}>Sélectionner cette page</button><button disabled={!filtered.length} onClick={()=>setSelected(old=>new Set([...old,...filtered.map(key)]))}>Sélectionner tous les résultats</button><button onClick={()=>setSelected(new Set())}>Vider la sélection</button><button onClick={()=>{setQuery('');setDept('');setMetier('');setSort('title');setPage(0);}}>Réinitialiser les filtres</button></div></div><div className={styles.panel}><div className={styles.actions}><span>Ordre :</span>{[["title","Nom"],["clicks","Clics"],["impressions","Impressions"]].map(([id,label])=><button key={id} aria-pressed={sort===id} onClick={()=>{setSort(id);setPage(0);}}>{label}</button>)}</div>{visible.map(r=><article className={styles.row} key={key(r)}><input aria-label={'Sélectionner '+r.title} type="checkbox" checked={selected.has(key(r))} onChange={()=>toggle(r)}/><div><strong>{r.title}</strong><p>{labels[r.collection]} · {geoLabel(r)}</p><p>{r.category}</p></div><div><small>Clics</small><strong>{fmt(r.clicks)}</strong></div><div><small>Impressions</small><strong>{fmt(r.impressions)}</strong></div><button onClick={()=>setDetail(r)}>Dossier</button></article>)}{!visible.length&&<p>Aucun résultat.</p>}<div className={styles.actions}><button disabled={page===0} onClick={()=>setPage(p=>p-1)}>Précédent</button><span>Page {page+1} / {Math.max(1,Math.ceil(filtered.length/25))}</span><button disabled={(page+1)*25>=filtered.length} onClick={()=>setPage(p=>p+1)}>Suivant</button></div></div><dialog ref={dialog} className={styles.drawer} onCancel={()=>setDetail(null)} onClose={()=>setDetail(null)} onClick={e=>{if(e.target===dialog.current)setDetail(null);}}>{detail&&<div className={styles.drawerBody}><header className={styles.detailHeader}><div><small>DOSSIER PROFESSIONNEL</small><h2>{detail.title}</h2><strong>{detail.category}</strong><p>{detail.address||'Adresse non renseignée'}</p></div><button onClick={()=>setDetail(null)}>Fermer</button></header><div className={styles.detailGrid}><section className={styles.detailCard}><h3>Coordonnées</h3><p>Téléphone : {detail.phone||'Non renseigné'}</p><p>Site : {website(detail.website)?<a href={website(detail.website)!} target="_blank" rel="noopener noreferrer">{new URL(website(detail.website)!).hostname}</a>:'Non renseigné'}</p><p>{(detail.brands??[]).join(' · ')}</p></section><section className={styles.detailCard}><h3>Google · {data.month}</h3><div className={`${styles.metrics} ${styles.googleMetrics}`}>{[['Clics',fmt(detail.clicks)],['Impressions',fmt(detail.impressions)],['CTR',detail.impressions&&detail.clicks!==null?(100*detail.clicks/detail.impressions).toLocaleString('fr-FR',{maximumFractionDigits:2})+' %':'—'],['Position',detail.position==null?'—':detail.position.toLocaleString('fr-FR',{maximumFractionDigits:2})]].map(([l,v])=><div key={l}><small>{l}</small><strong>{v}</strong></div>)}</div></section><AdminCommercialDetail key={key(detail)+data.month} collection={detail.collection} id={detail.id} month={data.month}/><CommercialFollowup key={key(detail)} row={detail}/></div><footer className={styles.detailFooter}><a href={'/'+(detail.collection==='creators'?'creators':'concessions')+'/'+encodeURIComponent(detail.slug||detail.id)} target="_blank" rel="noopener noreferrer">Ouvrir la fiche publique (route à vérifier si ambiguë)</a><button onClick={()=>setDetail(null)}>Fermer</button></footer></div>}</dialog></>}</section>;
}
