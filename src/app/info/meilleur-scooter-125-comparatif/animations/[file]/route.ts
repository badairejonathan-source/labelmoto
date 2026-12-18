import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// LM_ANIMATIONS_LOCAL_V1 : aucune publication des nouveaux medias sans validation.
const allowed = new Set<string>([
  "01-honda-forza-125.mp4",
  "01-honda-forza-125.webm",
  "02-yamaha-xmax-125.webm",
  "02-yamaha-xmax-125.webp",
  "03-honda-pcx-125-dx.webm",
  "03-honda-pcx-125-dx.webp",
  "04-yamaha-nmax-125.webm",
  "04-yamaha-nmax-125.webp",
  "05-piaggio-medley-125.webm",
  "05-piaggio-medley-125.webp",
  "06-honda-adv-125.webm",
  "06-honda-adv-125.webp",
  "07-zontes-125-x.webm",
  "07-zontes-125-x.webp",
  "08-voge-sr1-125.webm",
  "08-voge-sr1-125.webp",
  "09-voge-sr16-125.webm",
  "09-voge-sr16-125.webp",
  "10-voge-sr1-adv-125.webm",
  "10-voge-sr1-adv-125.webp",
  "11-qjmotor-fort-n-125.webm",
  "11-qjmotor-fort-n-125.webp",
  "12-qjmotor-atr-125.webm",
  "12-qjmotor-atr-125.webp",
  "13-qjmotor-ltr-125.webm",
  "13-qjmotor-ltr-125.webp",
  "14-sym-jet-x-125.webm",
  "14-sym-jet-x-125.webp",
  "15-sym-adx-125.webm",
  "15-sym-adx-125.webp",
  "16-kymco-sky-town-125.webm",
  "16-kymco-sky-town-125.webp",
  "17-kymco-downtown-gt-125.webm",
  "17-kymco-downtown-gt-125.webp",
  "18-tvs-jupiter-125.webm",
  "18-tvs-jupiter-125.webp",
  "19-tvs-ntorq-125.webm",
  "19-tvs-ntorq-125.webp",
  "20-orcal-vorei-125.webm",
  "20-orcal-vorei-125.webp",
  "21-orcal-arios-plus-125.webm",
  "21-orcal-arios-plus-125.webp",
  "22-honda-sh125i.webm",
  "22-honda-sh125i.webp",
  "23-honda-sh-mode-125.webm",
  "23-honda-sh-mode-125.webp",
  "24-piaggio-liberty-s-125.webm",
  "24-piaggio-liberty-s-125.webp",
  "25-suzuki-burgman-street-125-ex.webm",
  "25-suzuki-burgman-street-125-ex.webp",
  "26-yamaha-rayzr-125.webm",
  "26-yamaha-rayzr-125.webp",
  "27-aprilia-sr-gt-125.webm",
  "27-aprilia-sr-gt-125.webp"
]);
const mime: Record<string,string> = { webm:'video/webm', webp:'image/webp', mp4:'video/mp4' };
type Context = { params: Promise<{ file: string }> };
async function serve(request: Request, { params }: Context, head = false) {
  if (process.env.NODE_ENV !== 'development' && !(SCOOTERS_2027_PUBLICATION && process.env.NEXT_PUBLIC_LM_SCOOTER_ANIMATIONS === '1')) return new Response(null,{status:404});
  const { file } = await params;
  if (!allowed.has(file)) return new Response(null,{status:404});
  const contentType = mime[file.slice(file.lastIndexOf('.')+1)];
  if (!contentType) return new Response(null,{status:404});
  try {
    const folder = process.env.NODE_ENV === 'development'
      ? join(process.cwd(),'.labelmoto-local','scooters-125-2027-animations-v1')
      : join(process.cwd(),'src','app','info','meilleur-scooter-125-comparatif','_animations');
    const bytes = await readFile(join(folder,file));
    const size = bytes.length;
    const headers = new Headers({'Content-Type':contentType,'Accept-Ranges':'bytes','Cache-Control':process.env.NODE_ENV === 'development' ? 'no-store' : 'public, max-age=86400','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'});
    const range = request.headers.get('range');
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      let start=0,end=size-1;
      let valid=Boolean(m && (m[1]||m[2]));
      if (m && valid) {
        if (!m[1]) {
          const suffix=Number(m[2]); valid=Number.isSafeInteger(suffix)&&suffix>0; start=Math.max(0,size-suffix);
        } else {
          start=Number(m[1]); end=m[2]?Math.min(Number(m[2]),size-1):size-1;
          valid=Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start<size&&end>=start;
        }
      }
      if(!valid){ headers.set('Content-Range',`bytes */${size}`); return new Response(null,{status:416,headers}); }
      headers.set('Content-Range',`bytes ${start}-${end}/${size}`);
      headers.set('Content-Length',String(end-start+1));
      return new Response(head?null:new Uint8Array(bytes.subarray(start,end+1)),{status:206,headers});
    }
    headers.set('Content-Length',String(size));
    return new Response(head?null:new Uint8Array(bytes),{status:200,headers});
  } catch { return new Response(null,{status:404}); }
}
export function GET(request: Request, context: Context) { return serve(request,context); }
export function HEAD(request: Request, context: Context) { return serve(request,context,true); }
