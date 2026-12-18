import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
const scooterMedia = new Set([
  "073698784d89ba292c326330.webp",
  "0e78918c5c93169b0c223eaf.webp",
  "1fc49d8a5734c3bd28df8543.webp",
  "20859f90a581744c6a1b9500.webp",
  "2e79318322fdb0b59d45f1f7.webp",
  "48803a71140f1befac148980.webp",
  "5c5c55bbeb2af662a1213a2f.webp",
  "62cb5e5bd8a8082bc2d53644.webp",
  "6537a04b8a8efab65778d927.webp",
  "674bb8e0d63812076f6b7455.webp",
  "67743519617693db1abfff93.webp",
  "6787dcda29792e77ba71d0f9.webp",
  "67df44f2fa58547d09aa08c9.webp",
  "6f3037573f73b1a7251375d8.webp",
  "786fcadc953c887c40a43bec.webp",
  "7d97878c04e5308c1dd0ade7.webp",
  "86ed8b5d08f09f15e791e512.webp",
  "aa34e5b5c892be3b48ce6575.webp",
  "b6697683baa2cf3d4e0bafcf.webp",
  "b744baa8ace32805b251d262.webp",
  "b99fbb4b399cba3ffd3ac04d.webp",
  "baa5b23a312cf533d0408152.webp",
  "d1fc84348953e1e39c869b75.webp",
  "e1dce1624982c1b3f978f136.webp",
  "edae7280c604bbd12072ad06.webp",
  "f6880a8d300c81bb342c74f7.webp",
  "ff333cdbd7123b4e39a2243a.webp",
]);
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV !== 'development') return new Response(null, { status: 404 });
  const { file } = await params;
  if (!scooterMedia.has(file)) return new Response(null, { status: 404 });
  try {
    const folder = process.env.NODE_ENV === 'development'
      ? join(process.cwd(), '.labelmoto-local', 'scooters-125-2027')
      : join(process.cwd(), 'src', 'app', 'info', 'meilleur-scooter-125-comparatif', '_media');
    const bytes = await readFile(join(folder, file));
    return new Response(new Uint8Array(bytes), { headers: { 'Content-Type':'image/webp', 'Cache-Control': process.env.NODE_ENV === 'development' ? 'no-store' : 'public, max-age=86400', ...(process.env.NODE_ENV === 'development' ? { 'X-Robots-Tag':'noindex, nofollow' } : {}) } });
  } catch { return new Response(null, { status: 404 }); }
}
