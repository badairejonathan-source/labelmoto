'use client';
import * as React from 'react';
import BrandLogo from '@/components/app/brand-logo';
import { scooterVisual, type ScooterVisual } from '@/lib/scooter-sheet-visuals';

// V21 : jamais de vidéo opaque sur les courbes de la fiche.
// Certains navigateurs décodent VP9 mais perdent son canal alpha.
export function videoHasTransparency(video: HTMLVideoElement): boolean {
 try {
  if (!video.videoWidth || !video.videoHeight || video.readyState < 2) return false;
  const canvas = document.createElement('canvas'); canvas.width=32; canvas.height=24;
  const ctx=canvas.getContext('2d'); if(!ctx)return false;
  ctx.drawImage(video,0,0,32,24);
  const pixels=ctx.getImageData(0,0,32,24).data;
  let transparent=0, visible=0;
  for(let i=3;i<pixels.length;i+=4){if(pixels[i]<16)transparent++; if(pixels[i]>240)visible++;}
  return transparent>32 && visible>16;
 } catch { return false; }
}
// V22 : attendre la première image décodée, sans afficher la pose finale.
function waitForStartFrame(el:HTMLVideoElement, signal:AbortSignal):Promise<void> {
 return new Promise((resolve,reject)=>{
  const events=['loadeddata','canplay','seeked','error'] as const;
  function cleanup(){for(const event of events)el.removeEventListener(event,check);signal.removeEventListener('abort',check);}
  function check(){
   if(signal.aborted||el.error){cleanup();reject(new Error('Animation indisponible'));return;}
   if(el.readyState>=2&&!el.seeking&&el.currentTime<0.05){cleanup();resolve();}
  }
  for(const event of events)el.addEventListener(event,check);
  signal.addEventListener('abort',check,{once:true});check();
 });
}
function ApprovedVisual({asset,fallback}:{asset:ScooterVisual;fallback:React.ReactNode}) {
 const video=React.useRef<HTMLVideoElement>(null);
 const [imageFailed,setImageFailed]=React.useState(false);
 const hasAnimation=!!asset.webm;
 // Ce choix est identique lors du rendu serveur et de l’hydratation.
 const [phase,setPhase]=React.useState<'loading'|'playing'|'finished'|'still'>(hasAnimation?'loading':'still');
 const [message,setMessage]=React.useState('');
 const attempt=React.useRef<AbortController|null>(null);
 const cancel=React.useCallback(()=>{attempt.current?.abort();attempt.current=null;video.current?.pause();},[]);
 const stop=React.useCallback(()=>{cancel();setPhase('still');},[cancel]);
 // V23 : conserver la dernière image de la vidéo, sans substitution de calque.
 const finish=React.useCallback(()=>{
  if(!video.current?.ended)return;
  attempt.current?.abort();attempt.current=null;
  setPhase('finished');
 },[]);
 const play=React.useCallback(async()=>{
  const el=video.current;if(!el||!asset.webm)return;
  cancel();const controller=new AbortController();attempt.current=controller;
  setMessage('');setPhase('loading');
  const timeout=window.setTimeout(()=>{
   if(attempt.current===controller){stop();setMessage('Animation indisponible. L’illustration reste visible.');}
  },5000);
  try {
   el.muted=true;el.defaultMuted=true;
   if(el.error)el.load();
   // En cas de relance, ne jamais afficher la dernière image avant le seek.
   if(el.currentTime!==0)el.currentTime=0;
   await waitForStartFrame(el,controller.signal);
   if(attempt.current!==controller)return;
   if(!videoHasTransparency(el)){stop();setMessage('Animation transparente non disponible sur ce navigateur.');return;}
   setPhase('playing');
   await el.play();
  }catch{if(attempt.current===controller){stop();setMessage('Animation indisponible. L’illustration reste visible.');}}
  finally{window.clearTimeout(timeout);}
 },[asset.webm,cancel,stop]);
 React.useEffect(()=>{
  if(!hasAnimation||imageFailed)return;
  const el=video.current;
  const frame=window.requestAnimationFrame(()=>{
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){stop();return;}
   void play();
  });
  return ()=>{window.cancelAnimationFrame(frame);attempt.current?.abort();attempt.current=null;el?.pause();};
 },[hasAnimation,imageFailed,play,stop]);
 if(imageFailed)return <>{fallback}</>;
 return <figure className="mx-auto mb-4 w-full max-w-[850px]" data-scooter-visual={asset.modelId}>
  <div className="relative mx-auto w-full max-w-[680px] overflow-hidden bg-transparent" style={{aspectRatio:'3 / 2'}} data-scooter-stage data-animation-phase={phase}>
   <img src={asset.webp} alt={asset.alt} width={asset.width} height={asset.height} loading="eager" decoding="async" className={`absolute inset-0 h-full w-full bg-transparent object-contain ${phase==='still'?'':'invisible pointer-events-none'}`} onError={()=>{stop();setImageFailed(true);}}/>
   {hasAnimation && <video ref={video} src={asset.webm} muted playsInline preload="auto" aria-label={`Animation — ${asset.alt}`} className={`absolute inset-0 h-full w-full bg-transparent object-contain ${phase==='playing'||phase==='finished'?'':'invisible pointer-events-none'}`} onEnded={finish} onError={()=>{if(attempt.current||phase==='finished'){stop();setMessage('Animation indisponible. L’illustration reste visible.');}}}/>}
  </div>
  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 py-2 text-xs text-zinc-600"><span>Illustration Label Moto : {asset.variantLabel.split(" — ")[0]}</span>{hasAnimation && <button type="button" className="rounded-full border border-orange-600 px-3 py-2 font-semibold text-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" onClick={()=>phase==='still'||phase==='finished'?void play():stop()}>{phase==='still'||phase==='finished'?'Revoir l’animation':'Arrêter'}</button>}</figcaption>
  {message && <p role="status" className="px-2 text-xs text-zinc-600">{message}</p>}
 </figure>;
}
export default function ScooterIdentityVisual({modelId,scope='preview',fallback}:{modelId:string;scope?:'preview'|'public';fallback:React.ReactNode}) {
 const asset=scooterVisual(modelId,scope);
 return asset?<ApprovedVisual key={`${modelId}:${asset.webp}:${asset.webm||''}`} asset={asset} fallback={fallback}/>:<>{fallback}</>;
}
// La prévisualisation reproduit les courbes validées de l’aperçu SR GT.
// Ne pas ajouter ces courbes au composant public : son fond est géré par la page.
export function ScooterPreviewHero({modelId,brand,title,fallback}:{modelId:string;brand:string;title:string;subtitle?:React.ReactNode;fallback:React.ReactNode}) {
 const model=title.toLowerCase().startsWith(brand.toLowerCase()+' ')?title.slice(brand.length).trim():title;
 return <section className="relative isolate my-4 overflow-hidden bg-transparent py-3 sm:my-6 sm:py-5" data-scooter-preview-hero>
  <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1162 880" preserveAspectRatio="none" fill="none">
   <path d="M-30 0 C100 5 64 190 300 270 S670 450 925 566 S1162 720 1070 770 S1155 862 1190 889" stroke="#ed6500" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
   <path d="M-30 8 C98 13 60 197 297 277 S665 457 920 574 S1156 720 1064 770 S1150 868 1190 897" stroke="#00a8e7" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
  </svg>
  <div className="relative mx-auto mb-3 w-full max-w-[850px] px-2 sm:mb-5 sm:px-4">
   <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-700">{brand}</p>
   <div className="mt-1 flex min-w-0 items-center gap-3 sm:gap-4"><BrandLogo brand={brand} className="h-10 w-14 shrink-0 object-contain md:h-12 md:w-16"/><h1 className="min-w-0 break-words text-3xl font-black leading-tight tracking-tight text-zinc-950 md:text-5xl">{model}</h1></div>
  </div>
  <ScooterIdentityVisual modelId={modelId} fallback={fallback}/>
 </section>;
}
