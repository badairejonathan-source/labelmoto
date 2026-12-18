"use client";
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import Header from '@/components/app/header';
import EntretienRoadBackdrop from '@/components/app/entretien-road-backdrop';
import GuidesLiveSidebar from '@/components/app/guides-live-sidebar';
import ArticleInteractif from './article-interactif';
const id = 'meilleur-scooter-125-comparatif';
export default function ArticleShell() {
  return <div className="relative isolate min-h-screen overflow-x-clip bg-background">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-[0.66]"><EntretienRoadBackdrop /></div>
    <div className="relative z-20 lg:sticky lg:top-0 lg:z-[2200]"><Header searchTerm="" onSearchTermChange={() => {}} onSearch={() => {}} activeFilter={null} placeholderText="Recherche..." /></div>
    <div className="relative z-10 mx-auto max-w-[1600px] px-3 sm:px-6 xl:grid xl:grid-cols-[394px_minmax(0,1fr)] xl:gap-6 xl:pt-6">
      <div className="hidden xl:contents"><GuidesLiveSidebar currentId={id} minWidth={1280}/></div>
      <div className="min-w-0">
        <nav aria-label="Fil d’Ariane" className="mx-auto flex max-w-[1030px] items-center gap-2 px-3 pt-6 text-xs text-muted-foreground">
          <Link href="/" className="flex shrink-0 items-center gap-1"><Home className="h-3 w-3"/>Accueil</Link><ChevronRight className="h-3 w-3 shrink-0"/><Link href="/info" className="shrink-0">Conseils</Link><ChevronRight className="h-3 w-3 shrink-0"/><span className="truncate">Comparatif scooters 125</span>
        </nav>
        <ArticleInteractif />
      </div>
    </div>
  </div>;
}
