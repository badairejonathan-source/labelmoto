import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const data = await readFile(join(process.cwd(), 'public/images/comparatif-scooters-125-2027.webp'));
    return new Response(new Uint8Array(data), { headers: { 'Content-Type': 'image/webp', 'Content-Length': String(data.length), 'Cache-Control': 'public, max-age=3600' } });
  } catch { return new Response('Media unavailable', { status: 404 }); }
}
