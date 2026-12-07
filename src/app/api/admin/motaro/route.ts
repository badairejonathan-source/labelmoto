import {NextRequest,NextResponse} from 'next/server';
import * as admin from 'firebase-admin';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {isServerAdmin} from '@/lib/server-admin-permissions';
import {buildCommercial} from '@/lib/motaro-commercial';
import {parseSnapshot,validMonth,type Snapshot} from '@/lib/motaro-marketing';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const MAX=16*1024*1024;
const cache=new Map<string,{until:number;value:Snapshot|null}>();
const pending=new Map<string,Promise<Snapshot|null>>();
let directory:{until:number;rows:unknown}|undefined;
let directoryPending:Promise<unknown>|undefined;
async function loadDirectory(){
 if(directory&&directory.until>Date.now())return directory.rows;
 if(!directoryPending)directoryPending=(async()=>{
  const r=await fetch('https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/seo-pros.json',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!r.ok||!r.body)throw Error('Index public indisponible');
  const reader=r.body.getReader();const chunks:Buffer[]=[];let size=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>MAX)throw Error('Index trop volumineux');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
  const rows:unknown=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!Array.isArray(rows)||rows.length<1000||rows.length>30000)throw Error('Index incomplet');directory={until:Date.now()+300000,rows};return rows;
 })();
 const task=directoryPending;try{return await task;}finally{if(directoryPending===task)directoryPending=undefined;}
}

const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
function stable(x:unknown):unknown{if(Array.isArray(x))return x.map(stable);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>[k,stable(v)]));return x;}
async function load(month:string):Promise<Snapshot|null>{
 const bucket=admin.storage().bucket('studio-4801889514-40ebd.firebasestorage.app');const file=bucket.file(`private/motaro/google/${month}.json.gz`);
 try{const [meta]=await file.getMetadata();if(!/^\d+$/.test(String(meta.generation))||!Number.isFinite(Number(meta.size))||Number(meta.size)>MAX)throw Error('Taille invalide');const [bytes]=await bucket.file(file.name,{generation:String(meta.generation)}).download({decompress:false});if(bytes.length>MAX)throw Error('Taille invalide');const envelope=JSON.parse(gunzipSync(bytes,{maxOutputLength:MAX}).toString('utf8'));const {generatedAt,...payload}=envelope.snapshot;void generatedAt;const hash=createHash('sha256').update(JSON.stringify(stable(payload))).digest('hex');if(hash!==envelope.digest)throw Error('Integrite invalide');return parseSnapshot(envelope.snapshot,month);}catch(e){if((e as {code?:number}).code===404)return null;throw e;}
}
export async function GET(req:NextRequest){
 if(process.env.NODE_ENV!=='production'||process.env.MOTARO_ADMIN_READ_ENABLED!=='true')return reply({error:'Lecture Cloud non activee'},503);
 const month=req.nextUrl.searchParams.get('month')||'';if(!validMonth(month))return reply({error:'Mois invalide'},400);
 const auth=req.headers.get('authorization');if(!auth?.startsWith('Bearer '))return reply({error:'Authentification requise'},401);
 try{if(!admin.apps.length)admin.initializeApp({credential:admin.credential.applicationDefault()});let caller;try{caller=await admin.auth().verifyIdToken(auth.slice(7));}catch{return reply({error:'Authentification invalide'},401);}if(!await isServerAdmin(admin.firestore(),caller))return reply({error:'Acces refuse'},403);
 let value:Snapshot|null;const cached=cache.get(month);if(cached&&cached.until>Date.now())value=cached.value;else{let task=pending.get(month);if(!task){if(pending.size>=2)return reply({error:'Lecture occupee'},429);task=load(month);pending.set(month,task);}try{value=await task;cache.delete(month);cache.set(month,{until:Date.now()+300000,value});while(cache.size>3)cache.delete(cache.keys().next().value!);}finally{if(pending.get(month)===task)pending.delete(month);}}
 if(value&&req.nextUrl.searchParams.get('commercial')==='1')return reply({snapshot:value,commercial:buildCommercial(value,await loadDirectory())});
 return reply({snapshot:value});}catch{return reply({error:'Rapport indisponible'},503);}
}
