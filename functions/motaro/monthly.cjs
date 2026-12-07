'use strict';
const fs=require('node:fs/promises'), path=require('node:path'), crypto=require('node:crypto');
const {collect}=require('./sync-core.cjs');
const config={site:'https://labelmoto.fr/',property:'528106338'};
function periods(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Etc/GMT-7',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));
 const today=new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00Z`); today.setUTCDate(today.getUTCDate()-1);
 const end=today.toISOString().slice(0,10), month=end.slice(0,7);
 const previous=new Date(`${month}-01T00:00:00Z`); previous.setUTCDate(0); const prevEnd=previous.toISOString().slice(0,10);
 return [{start:prevEnd.slice(0,7)+'-01',end:prevEnd},{start:month+'-01',end}];
}
async function gather({request,start,end,index=[]}){
 const pages=[]; const wrapped=async(url,body)=>{const result=await request(url,body);if(body.dimensions?.[0]==='page')pages.push(...(result.rows||[]));return result;};
 const result=await collect({...config,start,end,index,request:wrapped});
 if(!result.globalSeo||!result.audience)throw Error('Rapport global absent; instantane precedent conserve');
 const {unmatched,...summary}=result;
 return {...summary,unmatchedCount:unmatched.length,pageRows:pages};
}
function digest(data){const {generatedAt,...stable}=data;return crypto.createHash('sha256').update(JSON.stringify(stable)).digest('hex');}
async function saveLocal(dir,data){
 const month=data.period.startDate.slice(0,7);if(!/^\d{4}-\d{2}$/.test(month))throw Error('Mois invalide');
 await fs.mkdir(dir,{recursive:true});const target=path.join(dir,month+'.json'); const hash=digest(data);
 let previous;try{previous=JSON.parse(await fs.readFile(target,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
 if(previous?.hash===hash)return 'INCHANGE';
 if(previous?.data?.period?.endDate>data.period.endDate)throw Error('Refus de remplacer une periode plus recente');
 const tmp=target+'.'+crypto.randomUUID()+'.tmp';try{await fs.writeFile(tmp,JSON.stringify({hash,data}),{flag:'wx'});await fs.rename(tmp,target);}finally{await fs.rm(tmp,{force:true});}return 'ENREGISTRE';
}
async function googleRequest(token,url,body){if(!/^https:\/\/(www\.googleapis\.com\/webmasters\/v3\/sites\/|analyticsdata\.googleapis\.com\/v1beta\/properties\/)/.test(url))throw Error('Hote interdit');const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(30000),redirect:'error'});if(!r.ok)throw Error('Google HTTP '+r.status);return r.json();}
module.exports={periods,gather,saveLocal,googleRequest};
