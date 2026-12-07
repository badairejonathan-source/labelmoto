export const revalidate = 30;
import { Metadata } from 'next';
import {notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { loadSeoPros } from '@/lib/seo-pros';
import { isFrenchSeoPro } from '@/app/lib/seo-country';
import { cache } from 'react';
const loadDepartmentIndex = cache(() => loadSeoPros());
import { getDepartmentBySlug, DEPARTMENTS } from '@/app/lib/departments';
import { CITIES } from '@/app/lib/cities';

interface Pro {
  id: string;
  title: string;
  address: string;
  category: string;
  phoneNumber?: string;
  website?: string;
  rating: number | null;
  reviewCount: number | null;
  slug: string;
  docId: string;
  collection: string;
}

interface PageProps {
  params: Promise<{ dept: string }>;
}

function parseRating(raw: unknown): number | null {
  if (!raw || raw === '') return null;
  const n = parseFloat(String(raw));
  return isNaN(n) ? null : n;
}

function parseReviewCount(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  const n = Number(raw);
  return isNaN(n) ? null : n;
}

export const dynamicParams = true;
export function generateStaticParams() { return []; }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { dept } = await params;
  const department = getDepartmentBySlug(dept);
  if (!department) return { title: 'Page introuvable | LabelMoto' };

  const count = await getCountForDepartment(department.code);
  const countLabel = count > 0 ? `${count} adresses` : 'nos adresses';
  const title = `Garages moto ${department.name} (${department.code}) : ${countLabel} vérifiées | LabelMoto`;
  const description = `Trouvez votre garage moto dans le ${department.name} (${department.code}) parmi ${count > 0 ? count + ' professionnels référencés' : 'nos professionnels'} : concessions, ateliers et relais motards. Avis, horaires et contacts sur LabelMoto.`;
  const cityForDept = CITIES.find(c => c.departement === department.code);
  // La page département est sa propre canonique : son contenu (tout le
  // département) diffère de celui d'une page ville, et elle sert de page de
  // repli pour les communes sans page dédiée.
  const canonical = `https://labelmoto.fr/garages-moto/departement/${department.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'LabelMoto',
      locale: 'fr_FR',
      type: 'website',
      images: [{ url: 'https://labelmoto.fr/images/og-image.webp', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://labelmoto.fr/images/og-image.webp'],
    },
  };
}

async function getCountForDepartment(
  code: string
): Promise<number> {
  const allPros = await loadDepartmentIndex();

  return allPros.filter(
    pro =>
      ['concessions', 'associations', 'relais'].includes(
        pro.collection
      ) &&
      isFrenchSeoPro(pro) && pro.departement === code
  ).length;
}

async function getProsForDepartment(
  code: string
): Promise<Pro[]> {
  const allPros = await loadDepartmentIndex();

  return allPros
    .filter(
      pro =>
        ['concessions', 'associations', 'relais'].includes(
          pro.collection
        ) &&
        isFrenchSeoPro(pro) && pro.departement === code
    )
    .map(pro => ({
      id: pro.id,
      title: pro.title,
      address: pro.address,
      category: pro.category,
      phoneNumber: pro.phoneNumber,
      website: pro.website,
      rating: pro.rating,
      reviewCount: pro.reviewCount,
      slug: pro.slug,
      docId: pro.id,
      collection: pro.collection,
    }))
    .sort((a, b) => {
      if (a.rating !== null && b.rating !== null) {
        return b.rating - a.rating;
      }

      if (a.rating !== null) return -1;
      if (b.rating !== null) return 1;

      return a.title.localeCompare(b.title, 'fr');
    });
}

function ProCard({ pro }: { pro: Pro }) {
  const href = pro.collection === "creators" ? `/creators/${pro.slug || pro.docId}` : `/concessions/${pro.slug || pro.docId}`;
  return (
    <div className="bg-white rounded-2xl border border-border/50 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex flex-col gap-3 p-4 md:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <Link prefetch={false} href={href} className="font-black text-foreground hover:text-brand transition-colors line-clamp-1 text-sm uppercase tracking-tight">
            {pro.title}
          </Link>
          <p className="text-[10px] font-bold text-brand uppercase tracking-widest mt-0.5">{pro.category}</p>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 font-medium">{pro.address}</p>
        </div>
        {typeof pro.rating === 'number' && Number.isFinite(pro.rating) && pro.rating > 0 && pro.rating <= 5 && (
          <div className="text-right shrink-0 bg-brand/10 rounded-xl px-2 py-1">
            <p className="text-sm font-black text-brand">★ {pro.rating.toFixed(1)}</p>
            {pro.reviewCount !== null && (
              <p className="text-[10px] text-muted-foreground font-bold">{pro.reviewCount} avis</p>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Link prefetch={false} href={href} className="text-[10px] px-4 py-2 rounded-full bg-brand hover:bg-brand/90 text-white font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-md">
          Voir la fiche
        </Link>
        {pro.phoneNumber && (
          <a href={`tel:${pro.phoneNumber}`} className="text-[10px] px-4 py-2 rounded-full border-2 border-brand/20 hover:border-brand text-brand font-black uppercase tracking-widest transition-all hover:scale-105">
            Appeler
          </a>
        )}
        {pro.website && (
          <a href={pro.website} target="_blank" rel="noopener noreferrer" className="text-[10px] px-4 py-2 rounded-full border-2 border-border hover:border-brand/30 text-muted-foreground hover:text-brand font-black uppercase tracking-widest transition-all">
            Site web ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default async function GaragesMotoDepartement({ params }: PageProps) {
  const { dept } = await params;
  if (dept === 'paris') permanentRedirect('/garages-moto/paris');
  const department = getDepartmentBySlug(dept);
  if (!department) notFound();

  const pros = await getProsForDepartment(department.code);

  // Autres départements de la même région pour le maillage interne
  const samRegion = DEPARTMENTS
    .filter(d => d.region === department.region && d.slug !== dept)
    .slice(0, 8);

  return (
    <main className="py-4 md:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Fil d'ariane */}
        <nav aria-label="Fil d'ariane" className="text-[10px] text-muted-foreground mb-6 font-bold uppercase tracking-widest">
          <ol className="flex items-center gap-1.5 flex-wrap">
            <li><Link href="/" className="hover:text-brand transition-colors">Accueil</Link></li>
            <li aria-hidden="true" className="text-brand">›</li>
            <li><Link href="/map" className="hover:text-brand transition-colors">Trouver un pro</Link></li>
            <li aria-hidden="true" className="text-brand">›</li>
            <li className="text-brand">Garages moto {department.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-brand/5 to-brand/10 border border-brand/20 overflow-hidden shadow-sm mb-8 p-8 md:p-12">
          <div className="relative z-10">
            <div className="inline-block bg-brand/15 border border-brand/30 rounded-full px-4 py-1.5 mb-4">
              <span className="text-brand font-black text-[10px] uppercase tracking-[0.3em]">{department.region}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black text-foreground uppercase tracking-tighter leading-[1.1] mb-4">
              Garages moto & concessionnaires<br />
              {department.name} ({department.code})
            </h1>
            <p className={department.code === "974" ? "text-slate-700 text-sm md:text-base font-medium leading-relaxed max-w-3xl mb-8" : "text-gray-300 text-sm md:text-base font-medium leading-relaxed max-w-3xl mb-8"}>
              Trouvez un professionnel moto dans le {department.name} — concessions officielles, ateliers indépendants
              et associations de motards référencés et vérifiés sur LabelMoto.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="bg-white rounded-2xl px-5 py-3 border border-brand/20 shadow-sm">
                <p className="text-brand font-black text-lg">{pros.length > 0 ? pros.length : '—'}</p>
                <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">pros référencés</p>
              </div>
              <Link
                href={`/map?search=${encodeURIComponent(department.code)}`}
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-black uppercase text-xs px-8 py-4 rounded-full shadow-2xl border-4 border-brand/30 whitespace-nowrap transition-all hover:scale-105 active:scale-95 tracking-widest"
              >
                🗺️ Voir sur la carte interactive
              </Link>
            </div>
          </div>
        </div>

        {/* Maillage interne 974 : quatre villes */}
        {department.code === '974' && (
          <section aria-labelledby="reunion-villes-moto" className="mb-10">
            <h2 id="reunion-villes-moto" className="text-xl md:text-2xl font-black text-foreground uppercase tracking-tighter mb-3">
              Trouver un professionnel moto par ville
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Retrouvez les professionnels moto autour de quatre villes de La Réunion, dans un rayon de 10 km.
            </p>
            <nav aria-label="Professionnels moto par ville" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Link prefetch={false}
                href="/garages-moto/saint-denis-974"
                className="rounded-xl border border-border/60 bg-background px-4 py-4 text-center text-sm font-bold text-foreground hover:border-brand hover:text-brand transition-colors"
              >
                Saint-Denis
              </Link>
              <Link prefetch={false}
                href="/garages-moto/saint-pierre-974"
                className="rounded-xl border border-border/60 bg-background px-4 py-4 text-center text-sm font-bold text-foreground hover:border-brand hover:text-brand transition-colors"
              >
                Saint-Pierre
              </Link>
              <Link prefetch={false}
                href="/garages-moto/saint-paul-974"
                className="rounded-xl border border-border/60 bg-background px-4 py-4 text-center text-sm font-bold text-foreground hover:border-brand hover:text-brand transition-colors"
              >
                Saint-Paul
              </Link>
              <Link prefetch={false}
                href="/garages-moto/le-port-974"
                className="rounded-xl border border-border/60 bg-background px-4 py-4 text-center text-sm font-bold text-foreground hover:border-brand hover:text-brand transition-colors"
              >
                Le Port
              </Link>
            </nav>
          </section>
        )}

        {/* Liste des pros */}
        <section className="mb-10">
          <h2 className="text-xl md:text-2xl font-black text-foreground uppercase tracking-tighter mb-6">
            {pros.length > 0
              ? `${pros.length} professionnels moto dans le ${department.name}`
              : `Pros moto dans le ${department.name}`}
          </h2>
          {pros.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {pros.map(pro => <ProCard key={pro.id} pro={pro} />)}
            </div>
          ) : (
            <div className="rounded-[2rem] border-2 border-dashed border-brand/30 bg-brand/5 p-10 text-center">
              <p className="text-foreground font-black uppercase tracking-tight mb-2">
                Vous êtes un professionnel moto dans le {department.name} ?
              </p>
              <p className="text-muted-foreground text-sm font-medium mb-6">
                Rejoignez LabelMoto gratuitement et soyez visible auprès des motards de votre département.
              </p>
              <Link href="/pro/register" className="inline-block px-8 py-4 rounded-full bg-brand text-white hover:bg-brand/90 transition-all hover:scale-105 font-black uppercase text-xs tracking-widest shadow-xl">
                Créer ma fiche — 100% gratuit
              </Link>
            </div>
          )}
        </section>

        {/* CTA carte si beaucoup de pros */}
        {pros.length > 6 && (
          <div className="rounded-[2rem] bg-muted/50 border border-border/50 p-6 md:p-8 text-center mb-10 shadow-sm">
            <p className="font-black text-foreground uppercase tracking-tighter text-lg mb-2">Vous ne trouvez pas ce que vous cherchez ?</p>
            <p className="text-muted-foreground text-sm font-medium mb-5">
              La carte interactive affiche tous les pros avec filtres par marque, type et distance.
            </p>
            <Link href={`/map?search=${encodeURIComponent(department.code)}`} className="inline-flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-black uppercase text-xs px-8 py-4 rounded-full shadow-xl tracking-widest transition-all hover:scale-105 active:scale-95">
              🗺️ Ouvrir la carte interactive
            </Link>
          </div>
        )}

        {/* Maillage interne — autres départements de la même région */}
        {samRegion.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-black text-foreground uppercase tracking-[0.2em] mb-3">
              Autres départements — {department.region}
            </h2>
            <div className="flex flex-wrap gap-2">
              {samRegion.map(d => (
                <Link prefetch={false}
                  key={d.slug}
                  href={`/garages-moto/departement/${d.slug}`}
                  className="text-[10px] px-4 py-2 rounded-full border-2 border-border/50 hover:border-brand text-muted-foreground hover:text-brand font-black uppercase tracking-widest transition-all hover:scale-105"
                >
                  {d.name} ({d.code})
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA pro */}
        <div className="rounded-[2.5rem] bg-white border-2 border-brand/20 shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12 text-center">
            <div className="inline-block bg-brand/10 rounded-full px-4 py-1.5 mb-4">
              <span className="text-brand font-black text-[10px] uppercase tracking-[0.3em]">Espace Pro</span>
            </div>
            <h2 className="font-black text-foreground text-2xl md:text-3xl uppercase tracking-tighter mb-3">
              Professionnel moto dans le {department.name} ?
            </h2>
            <p className="text-muted-foreground font-bold text-sm mb-6 max-w-md mx-auto">
              Rejoignez LabelMoto gratuitement et soyez trouvé par les motards de votre département.
            </p>
            <Link href="/pro/register" className="inline-flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-black uppercase text-xs px-10 py-5 rounded-full shadow-2xl tracking-widest transition-all hover:scale-105 active:scale-95 border-4 border-brand/20">
              🔘 Créer ma fiche — 100% gratuit
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
