'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const collections=['concessions','associations','relais','creators'];
function analyse(index,rows){
 const ids=new Map(), routes=new Map();
 function add(route,key,confirmed){if(!routes.has(route))routes.set(route,new Map());const m=routes.get(route);m.set(key,confirmed||m.get(key)||false);}
 for(const p of index){if(!collections.includes(p.collection)||typeof p.id!=='string'||!p.id||typeof p.slug!=='string'||!p.slug||/[/?#%\\]/.test(p.id+p.slug))throw Error('Identite index invalide');const key=JSON.stringify([p.collection,p.id]);if(ids.has(key))throw Error('Identite dupliquee');ids.set(key,p);
 const base=p.collection==='creators'?'creators':'concessions';
 add('/'+base+'/'+p.slug,key,true);add('/'+base+'/'+p.id,key,p.id===p.slug||p.collection==='concessions'||p.collection==='creators');
 add('/'+p.collection+'/'+p.id,key,true);add('/'+p.collection+'/'+p.slug,key,p.collection===base||p.id===p.slug);
 }
 const counts={attribuees:0,ambigues:0,route_a_verifier:0,pro_sans_correspondance:0,autres:0}, details=[], totals=new Map(), seen=new Set();
 for(const r of rows){const raw=r.keys?.[0];if(typeof raw!=='string'||seen.has(raw))throw Error('URL invalide ou repetee');seen.add(raw);for(const k of ['clicks','impressions','position','ctr'])if(typeof r[k]!=='number'||!Number.isFinite(r[k])||r[k]<0)throw Error('Statistique invalide');let u;try{u=new URL(raw)}catch{throw Error('URL non valide')};let route=u.pathname.replace(/\/$/,'');const allowed=u.protocol==='https:'&&u.hostname==='labelmoto.fr'&&!u.port&&!u.username&&!u.password;const m=allowed?routes.get(route):null;let status,key;
 if(m?.size>1)status='ambigues';else if(m?.size===1){[key]=m.keys();status=m.get(key)&&!u.search&&!u.hash?'attribuees':'route_a_verifier';}else status=/^\/(concessions|associations|relais|creators)\//.test(route)?'pro_sans_correspondance':'autres';counts[status]++;
 if(status==='attribuees'){const t=totals.get(key)||{clicks:0,impressions:0,weighted:0,urls:0};t.clicks+=r.clicks;t.impressions+=r.impressions;t.weighted+=r.impressions*r.position;t.urls++;totals.set(key,t);}
 else details.push({url:raw,status,candidates:m?[...m.keys()].map(JSON.parse):[],clicks:r.clicks,impressions:r.impressions});
 }
 const professionals=[...totals].map(([key,t])=>{const p=ids.get(key);return {collection:p.collection,id:p.id,title:p.title,clicks:t.clicks,impressions:t.impressions,ctr:t.impressions?t.clicks/t.impressions:null,position:t.impressions?t.weighted/t.impressions:null,urls:t.urls}});
 return {summary:{index:index.length,urls:rows.length,...counts,professionnels_attribues:totals.size,professionnels_sans_donnees:index.length-totals.size,collisions_routes:[...routes.values()].filter(m=>m.size>1).length,par_collection:Object.fromEntries(collections.map(c=>[c,professionals.filter(p=>p.collection===c).length]))},professionals,details};
}
if(require.main===module){try{const dir=process.argv[2];if(!dir)throw Error('Dossier cache requis');const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));const index=read(path.join(dir,'seo-pros.json'));const cache=read(path.join(dir,'cache-prive-local','2026-11.json')).data;if(cache.site!=='https://labelmoto.fr/'||cache.period.startDate!=='2026-11-01'||cache.period.endDate!=='2026-11-30')throw Error('Cache inattendu');const result=analyse(index,cache.pageRows);const out=path.join(dir,'rapport-rapprochement-2026-11.json');fs.writeFileSync(out,JSON.stringify(result,null,2),{flag:'w'});console.log(JSON.stringify(result.summary,null,2));console.log('RAPPORT='+out);console.log('RAPPROCHEMENT_LOCAL=OK; RESEAU=NON; FIRESTORE=NON; DEPLOIEMENT=NON');}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={analyse};
