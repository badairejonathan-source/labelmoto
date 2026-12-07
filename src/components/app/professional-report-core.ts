import {METRICS,monthsEnding,type MonthStats} from './commercial-detail-data';
type ReportPro={title:string;address:string;clicks:number|null;impressions:number|null;position?:number|null};
export type ReportLine={kind:'heading'|'body';text:string};
const fmt=(n:number|null|undefined)=>n==null?'Non disponible':n.toLocaleString('fr-FR',{maximumFractionDigits:2});
export function reportLines(pro:ReportPro,month:string,stats:MonthStats[]):ReportLine[]{
 const lines:ReportLine[]=[];const heading=(text:string)=>lines.push({kind:'heading',text});const body=(text:string)=>lines.push({kind:'body',text});
 heading('Label Moto — Bilan de visibilité');heading(pro.title);if(pro.address)body(pro.address);heading('Google Search Console · '+month);body('Clics : '+fmt(pro.clicks)+' · Impressions : '+fmt(pro.impressions));body('CTR : '+(pro.clicks!=null&&pro.impressions!=null&&pro.impressions>0?fmt(100*pro.clicks/pro.impressions)+' %':'Non disponible')+' · Position moyenne : '+fmt(pro.position));
 if(pro.clicks===null)body('Aucune donnée Google attribuée à cette fiche pour cette période.');
 heading('Interactions Label Moto');if(!stats.length)body('Données internes non chargées.');
 for(const m of monthsEnding(month)){const s=stats.find(x=>x.month===m);if(!s)continue;heading(m);if(!s.exists){body('Aucun document mensuel enregistré.');continue;}for(let i=0;i<METRICS.length;i++)body(METRICS[i][1]+' : '+fmt(s.values[i]));}
 body('Les clics et interactions ne représentent pas nécessairement des clients uniques ni des ventes.');body('Source : Label Moto et Google Search Console.');return lines;
}
export function drawReport(canvas:HTMLCanvasElement,pro:ReportPro,month:string,stats:MonthStats[],logo?:HTMLImageElement){
 const canvasContext = canvas.getContext('2d');
if (!canvasContext) {
    throw new Error('Contexte graphique indisponible.');
}
const ctx: CanvasRenderingContext2D = canvasContext;if(!ctx)throw Error('Canvas indisponible');
 const W=1200,M=56,navy='#102b43',blue='#2386b2',orange='#d65a00',muted='#52677a';
 const period=(m:string)=>new Date(m+'-01T12:00:00Z').toLocaleDateString('fr-FR',{month:'long',year:'numeric',timeZone:'UTC'});
 const short=(m:string)=>new Date(m+'-01T12:00:00Z').toLocaleDateString('fr-FR',{month:'short',year:'2-digit',timeZone:'UTC'});
 const val=(n:number|null|undefined)=>n==null?'—':fmt(n);
 function text(s:string,x:number,y:number,size=26,color=navy,bold=false){ctx.font=`${bold?'bold ':''}${size}px Arial`;ctx.fillStyle=color;ctx.fillText(s,x,y);}
 function wrap(s:string,max:number,size:number,bold=false){ctx.font=`${bold?'bold ':''}${size}px Arial`;const out:string[]=[];let line='';for(const word of s.split(/\s+/)){if(line&&ctx.measureText(line+' '+word).width>max){out.push(line);line='';}if(ctx.measureText(word).width>max){for(const ch of word){if(line&&ctx.measureText(line+ch).width>max){out.push(line);line='';}line+=ch;}}else line+=(line?' ':'')+word;}if(line)out.push(line);return out;}
 const title=wrap(pro.title,W-2*M,38,true),address=wrap(pro.address||'',W-2*M,24);
 const months=monthsEnding(month).reverse();const loaded=months.map(m=>stats.find(s=>s.month===m));
 const headerH=160+title.length*48+address.length*32;const chartH=stats.length?300:86;const tableH=stats.length?400:0;
 canvas.width=W;canvas.height=headerH+290+chartH+tableH+230;
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,canvas.height);ctx.fillStyle=navy;ctx.fillRect(0,0,W,headerH);ctx.fillStyle=orange;ctx.fillRect(0,headerH-8,W/2,8);ctx.fillStyle=blue;ctx.fillRect(W/2,headerH-8,W/2,8);
 if(logo){ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(W-M-190,18,190,80,10);ctx.fill();const scale=Math.min(170/logo.naturalWidth,64/logo.naturalHeight);const lw=logo.naturalWidth*scale,lh=logo.naturalHeight*scale;ctx.drawImage(logo,W-M-95-lw/2,58-lh/2,lw,lh);}text('LABEL MOTO  /  BILAN DE VISIBILITÉ',M,49,24,'#a9dff5',true);text(period(month),M,88,27,'#fff');let y=137;for(const l of title){text(l,M,y,38,'#fff',true);y+=48;}for(const l of address){text(l,M,y,24,'#fff');y+=32;}
 y=headerH+54;text('Visibilité sur Google',M,y,33,navy,true);text(period(month),M,y+36,23,muted);y+=65;
 const metrics=[['Impressions',val(pro.impressions)],['Clics',val(pro.clicks)],['Taux de clics',pro.clicks!=null&&pro.impressions!=null&&pro.impressions>0?fmt(100*pro.clicks/pro.impressions)+' %':'—'],['Position moyenne',val(pro.position)]];
 const cw=(W-2*M-36)/4;metrics.forEach(([label,value],i)=>{const x=M+i*(cw+12);ctx.fillStyle='#edf6fa';ctx.beginPath();ctx.roundRect(x,y,cw,108,12);ctx.fill();text(label,x+14,y+33,22,muted);text(value,x+14,y+81,39,blue,true);});y+=160;
 text('Vues de la fiche sur Label Moto',M,y,32,navy,true);y+=36;
 if(!stats.length){text('Statistiques internes non chargées.',M,y,24,muted);y+=50;}else{
 const vals=loaded.map(s=>s?.exists?s.values[0]:null);const max=Math.max(1,...vals.map(v=>v??0));const cell=(W-2*M)/6;const baseline=y+175;ctx.fillStyle='#d9e2e9';ctx.fillRect(M,baseline,W-2*M,2);
 vals.forEach((v,i)=>{const x=M+i*cell;const h=v==null?0:v/max*140;if(v!=null){ctx.fillStyle=orange;ctx.fillRect(x+cell*.28,baseline-h,cell*.44,h);}ctx.textAlign='center';text(val(v),x+cell/2,baseline-h-12,25,navy,true);text(short(months[i]),x+cell/2,baseline+35,22,muted);ctx.textAlign='left';});y=baseline+88;
 text('Interactions mensuelles',M,y,32,navy,true);y+=46;const labelW=220,tw=(W-2*M-labelW)/7;ctx.fillStyle=navy;ctx.fillRect(M,y,W-2*M,42);text('Indicateur',M+12,y+28,22,'#fff',true);months.forEach((m,i)=>{ctx.textAlign='center';text(short(m),M+labelW+tw*(i+.5),y+28,20,'#fff',true);});ctx.textAlign='center';text('Total*',M+labelW+tw*6.5,y+28,20,'#fff',true);ctx.textAlign='left';y+=42;
 METRICS.forEach((metric,j)=>{ctx.fillStyle=j%2===0?'#f0f5f8':'#fff';ctx.fillRect(M,y,W-2*M,43);text(metric[1],M+12,y+29,23);loaded.forEach((s,i)=>{ctx.textAlign='center';text(val(s?.exists?s.values[j]:null),M+labelW+tw*(i+.5),y+29,23,s?.exists&&s.values[j]!=null?navy:muted);});const available=loaded.flatMap(s=>s?.exists&&s.values[j]!=null?[s.values[j]!]:[]);ctx.textAlign='center';text(available.length?fmt(available.reduce((a,b)=>a+b,0))+(available.length<6?'*':''):'—',M+labelW+tw*6.5,y+29,23,navy,true);ctx.textAlign='left';y+=43;});y+=42;
 }
 const footer=['* Total des valeurs disponibles ; astérisque après un nombre : période incomplète.','— : donnée non disponible ou non chargée ; 0 : zéro enregistré.','Les clics et interactions ne correspondent pas nécessairement à des clients uniques ou à des ventes.','Sources : Label Moto et Google Search Console.'];for(const line of footer){for(const l of wrap(line,W-2*M,21)){text(l,M,y,21,muted);y+=29;}}
 if(y>canvas.height)throw Error('Hauteur du rapport insuffisante');
}
