import {parseSnapshot,type Snapshot} from './motaro-marketing';
const collections=new Set(['concessions','associations','relais','creators']);
const sections=new Set(['shopping','service','both','association','relais','creator']);
const identity=(collection:string,id:string)=>JSON.stringify([collection,id]);
export function buildCommercial(snapshot:Snapshot,index:unknown){
 const s=parseSnapshot(snapshot);if(!Array.isArray(index)||index.length<1000||index.length>30000)throw Error('Index public incomplet ou invalide');
 const metrics=new Map<string,Snapshot['professionals'][number]>();
 for(const p of s.professionals){const k=identity(p.collection,p.id);if(!p.id||metrics.has(k)||!Number.isSafeInteger(p.clicks)||!Number.isSafeInteger(p.impressions))throw Error('Statistiques dupliquees ou invalides');metrics.set(k,p);}
 const seen=new Set<string>();let matched=0;
 const string=(v:unknown)=>typeof v==='string'?v:'';
 const strings=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'):[];
 const rows=index.map((p:Record<string,unknown>)=>{
  if(!p||typeof p!=='object'||typeof p.collection!=='string'||!collections.has(p.collection)||typeof p.id!=='string'||!p.id||typeof p.title!=='string'||!p.title||typeof p.appSection!=='string'||!sections.has(p.appSection))throw Error('Identite ou metier invalide dans index');
  const k=identity(p.collection,p.id);if(seen.has(k))throw Error('Identite dupliquee dans index');seen.add(k);
  const m=metrics.get(k);if(m)matched++;
  return {collection:p.collection,id:p.id,title:p.title,appSection:p.appSection,slug:string(p.slug),address:string(p.address),category:string(p.category),departement:string(p.departement),country:string(p.country),phone:string(p.phoneNumber)||string(p.phone),website:string(p.website),brands:strings(p.brands),creatorType:string(p.creatorType),activite:string(p.activite),specialties:strings(p.specialties),clicks:m?.clicks??null,impressions:m?.impressions??null,position:m?.position??null};
 });
 return {month:s.month,rows,unmatched:metrics.size-matched};
}
