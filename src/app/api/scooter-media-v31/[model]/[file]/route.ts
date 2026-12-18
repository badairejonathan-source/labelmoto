import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// Liste fermée : uniquement les 92 médias validés.
const allowed = new Set<string>([
  "honda-adv125-2027/poster.webp",
  "honda-adv125-2027/animation.webm",
  "honda-adv125-2027/animation.mp4",
  "honda-adv350-2026/poster.webp",
  "honda-adv350-2026/animation.webm",
  "honda-adv350-2026/animation.mp4",
  "honda-forza-125-2026/poster.webp",
  "honda-forza-125-2026/animation.webm",
  "honda-forza-125-2026/animation.mp4",
  "honda-forza-350-2026/poster.webp",
  "honda-forza-350-2026/animation.webm",
  "honda-forza-350-2026/animation.mp4",
  "honda-forza-750-2026/poster.webp",
  "honda-forza-750-2026/animation.webm",
  "honda-forza-750-2026/animation.mp4",
  "honda-pcx-125-2026/poster.webp",
  "honda-pcx-125-2026/animation.webm",
  "honda-pcx-125-2026/animation.mp4",
  "honda-sh125i-2026/poster.webp",
  "honda-sh125i-2026/animation.webm",
  "honda-sh125i-2026/animation.mp4",
  "honda-x-adv-750-2026/poster.webp",
  "honda-x-adv-750-2026/animation.webm",
  "honda-x-adv-750-2026/animation.mp4",
  "piaggio-medley-125-2026/poster.webp",
  "piaggio-medley-125-2026/animation.webm",
  "piaggio-medley-125-2026/animation.mp4",
  "yamaha-nmax-125-2026/poster.webp",
  "yamaha-nmax-125-2026/animation.webm",
  "yamaha-nmax-125-2026/animation.mp4",
  "yamaha-xmax-125-2026/poster.webp",
  "yamaha-xmax-125-2026/animation.webm",
  "yamaha-xmax-125-2026/animation.mp4",
  "aprilia-sr-gt/poster.webp",
  "aprilia-sr-gt/animation.webm",
  "aprilia-sr-gt/animation.mp4",
  "honda-sh-mode/poster.webp",
  "honda-sh-mode/animation.webm",
  "honda-sh-mode/animation.mp4",
  "kymco-downtown-gt/poster.webp",
  "kymco-downtown-gt/animation.webm",
  "kymco-downtown-gt/animation.mp4",
  "kymco-sky-town/poster.webp",
  "kymco-sky-town/animation.webm",
  "kymco-sky-town/animation.mp4",
  "orcal-arios/poster.webp",
  "orcal-arios/animation.webm",
  "orcal-arios/animation.mp4",
  "orcal-vorei/poster.webp",
  "orcal-vorei/animation.webm",
  "orcal-vorei/animation.mp4",
  "piaggio-liberty/poster.webp",
  "piaggio-liberty/animation.webm",
  "piaggio-liberty/animation.mp4",
  "qjmotor-atr/poster.webp",
  "qjmotor-atr/animation.webm",
  "qjmotor-atr/animation.mp4",
  "qjmotor-fort-n/poster.webp",
  "qjmotor-fort-n/animation.webm",
  "qjmotor-fort-n/animation.mp4",
  "qjmotor-ltr/poster.webp",
  "qjmotor-ltr/animation.webm",
  "qjmotor-ltr/animation.mp4",
  "sym-adx/poster.webp",
  "sym-adx/animation.webm",
  "sym-adx/animation.mp4",
  "sym-jet-x/poster.webp",
  "sym-jet-x/animation.webm",
  "sym-jet-x/animation.mp4",
  "tvs-jupiter/poster.webp",
  "tvs-jupiter/animation.webm",
  "tvs-jupiter/animation.mp4",
  "tvs-ntorq/poster.webp",
  "tvs-ntorq/animation.webm",
  "tvs-ntorq/animation.mp4",
  "voge-sr1-adv/poster.webp",
  "voge-sr1-adv/animation.webm",
  "voge-sr1-adv/animation.mp4",
  "voge-sr1/poster.webp",
  "voge-sr1/animation.webm",
  "voge-sr1/animation.mp4",
  "voge-sr16/poster.webp",
  "voge-sr16/animation.webm",
  "voge-sr16/animation.mp4",
  "yamaha-rayzr/poster.webp",
  "yamaha-rayzr/animation.webm",
  "yamaha-rayzr/animation.mp4",
  "zontes-125-x/poster.webp",
  "zontes-125-x/animation.webm",
  "zontes-125-x/animation.mp4",
  "suzuki-burgman-street/poster.webp",
  "suzuki-burgman-street/animation.webm"
]);
const mime: Record<string,string> = { webm:'video/webm', webp:'image/webp', mp4:'video/mp4' };
type Context = { params: Promise<{ model: string; file: string }> };
async function serve(request: Request, { params }: Context, head = false) {
  const { model, file } = await params;
  if (!allowed.has(`${model}/${file}`)) return new Response(null,{status:404});
  const contentType = mime[file.slice(file.lastIndexOf('.')+1)];
  if (!contentType) return new Response(null,{status:404});
  try {
    const folder = join(process.cwd(),'public','scooter-fiches-v31',model);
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
