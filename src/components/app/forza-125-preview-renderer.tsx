/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { SCOOTER_BUDGET_PRESENTATION } from '@/lib/scooter-budget-presentation';

import { formatMotorcycleLicenseFranceV2 } from '@/lib/motorcycle-sheet-v2';
import * as React from 'react';
import { scooterFaqV26 } from '@/lib/scooter-faq-v26';
import { ScooterFaqBlock, ScooterFaqSources } from '@/components/app/scooter-faq-v26';
import { ScooterRevisionBlock, ScooterWarrantyBlock, ScooterSpecificationsBlock } from '@/components/app/scooter-maintenance-v26';
import { scooterEditorial } from '@/lib/scooter-sheet-editorial';
import { ScooterEditorialHeader, ScooterEditorialRecommendation, ScooterEditorialSources } from '@/components/app/scooter-sheet-editorial';
import { isKnownScooterSheet as isKnownScooterSheetForEditorial } from '@/lib/scooter-sheet-blocks';

import { ScooterQuickFacts } from '@/components/app/scooter-quick-facts';
import { ScooterConsumablesBlock, ScooterBudgetBlock, compactPrice } from '@/components/app/scooter-sheet-common-blocks';
import Link from 'next/link';
import { ChevronRight, Loader2, MessageSquare, Star, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ScooterNewDraft } from '@/lib/scooter-new-drafts';
import type { MotorcycleDataQuality, MotorcycleKnownIssueV2, MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { RELATED_MODELS_POOL } from '@/lib/related-models-pool';
import { forza3502026Recommendation } from '@/lib/motorcycle-sheets-v2/honda-forza-350-2026-preview';
import { adv3502026Recommendation } from '@/lib/motorcycle-sheets-v2/honda-adv350-2026-preview';

const ORANGE = '#e95b0c';

interface Props {
  modelId: string;
  publicDocumentary?: boolean;
  documentaryDraft?: Pick<ScooterNewDraft, "documentaryPrices" | "recommendation">;
  displayData: any;
  v2: MotorcycleSheetV2;
  selectedVariantIndex: number;
  onSelectVariant: (index: number) => void;
  relatedModels: any[];
  onModelSelect?: (modelId: string) => void;
  reviews: any[] | null | undefined;
  reviewsLoading: boolean;
  onLeaveReview: () => void;
}

function issueLabel(issue: MotorcycleKnownIssueV2) {
  switch (issue.type) {
    case 'recall': return 'Rappel officiel';
    case 'documented_issue': return 'Problème documenté';
    case 'owner_feedback': return 'Retours propriétaires';
    case 'manufacturer_monitoring': return 'Surveillance constructeur';
    case 'usage_limitation': return 'Point à connaître';
    default: return 'Point à surveiller';
  }
}

export default function MotorcycleSheetV2TabbedUniversal({
  modelId,
  documentaryDraft,
  publicDocumentary = false,
  displayData,
  v2,
  selectedVariantIndex,
  onSelectVariant,
  relatedModels,
  onModelSelect,
  reviews,
  reviewsLoading,
  onLeaveReview,
}: Props) {
  const selectedVariantQuickFacts =
    displayData.hasVariants && Array.isArray(displayData.variants)
      ? displayData.variants[selectedVariantIndex]?.quick_facts
      : null;


  const sourceQuickFacts =
    Array.isArray(selectedVariantQuickFacts) &&
    selectedVariantQuickFacts.length > 0
      ? selectedVariantQuickFacts
      : v2.quick_facts?.length
        ? v2.quick_facts
        : [
            { label: 'PUISSANCE', value: displayData.engine.power },
            { label: 'POIDS', value: displayData.dimensions.wetWeight },
            { label: 'SELLE', value: displayData.dimensions.seatHeight },
          ];

  const permitFromFacts = (
    facts: unknown
  ): string | undefined => {
    if (!Array.isArray(facts)) return undefined;

    const item = facts.find(
      (fact: any) =>
        typeof fact?.label === 'string' &&
        fact.label.trim().toUpperCase() === 'PERMIS'
    );

    return typeof item?.value === 'string' &&
      item.value.trim().length > 0
        ? item.value.trim()
        : undefined;
  };

  const activeVariantLicenseFr =
    displayData.hasVariants &&
    Array.isArray(displayData.variants)
      ? displayData.variants[selectedVariantIndex]?.license_fr
      : undefined;

  /*
   * Priorité :
   * 1. Homologation normalisée de la variante.
   * 2. Ancienne donnée explicite de la variante.
   * 3. Homologation normalisée de la famille V2.
   * 4. Ancien QuickFact explicite.
   * 5. Donnée moteur historique exploitable.
   * 6. À vérifier : jamais "Standard" par défaut.
   */

  const legacyPermit =
    typeof displayData.engine?.bridage === 'string'
      ? displayData.engine.bridage.trim()
      : '';

  const nonPermitLabels = [
    '', 'standard', 'n/a', 'n.a.',
    'non renseigné', '—', '-', 'à vérifier'
  ];

  const usableLegacyPermit =
    nonPermitLabels.includes(legacyPermit.toLowerCase())
      ? undefined
      : legacyPermit;

  const normalizedPermit =
    formatMotorcycleLicenseFranceV2(activeVariantLicenseFr) ??
    formatMotorcycleLicenseFranceV2(v2.license_fr) ??
    permitFromFacts(selectedVariantQuickFacts) ??
    permitFromFacts(v2.quick_facts) ??
    usableLegacyPermit ??
    'À vérifier';

  /*
   * Suppression de toutes les anciennes occurrences PERMIS
   * puis insertion d'une seule valeur, après les autres faits.
   * On conserve puissance, couple, cylindrée, poids, etc.
   */


  // Standard Label Moto : exactement six chiffres cles.
  // Les valeurs proviennent de la variante active en priorite.
  const normalizeQuickFactLabel = (value: string) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, ' ')
      .trim();

  const getQuickFactValue = (aliases: string[]): string => {
    const normalizedAliases = aliases.map(normalizeQuickFactLabel);

    const match = sourceQuickFacts.find((fact: any) =>
      typeof fact?.label === 'string' &&
      normalizedAliases.includes(normalizeQuickFactLabel(fact.label))
    );

    if (typeof match?.value !== 'string') {
      return 'Non renseign\u00e9';
    }

    const value = match.value.trim();

    if (
      !value ||
      value === '-' ||
      value === '?' ||
      /^(a verifier|a confirmer|non renseigne)$/i.test(
        normalizeQuickFactLabel(value).toLowerCase()
      )
    ) {
      return 'Non renseign\u00e9';
    }

    return value;
  };

  const motoQuickFacts = [
    {
      label: 'CYLINDR\u00c9E',
      value: getQuickFactValue(['Cylindr\u00e9e', 'Cylindree']),
    },
    {
      label: 'PUISSANCE',
      value: getQuickFactValue(['Puissance']),
    },
    {
      label: 'POIDS TOUS PLEINS FAITS',
      value: getQuickFactValue([
        'Poids tous pleins faits',
        'Poids',
        'Poids en ordre de marche',
      ]),
    },
    {
      label: 'HAUTEUR DE SELLE',
      value: getQuickFactValue([
        'Hauteur de selle',
        'Selle',
      ]),
    },
    {
      label: 'R\u00c9SERVOIR',
      value: getQuickFactValue([
        'R\u00e9servoir',
        'Capacit\u00e9 du r\u00e9servoir',
        'Capacit\u00e9 r\u00e9servoir',
      ]),
    },
    {
      label: 'PERMIS',
      value: normalizedPermit,
    },
  ];

  // Dérogation strictement limitée à cette prévisualisation scooter.
  // Aucun changement apporté au composant universel de production.
  const quickFacts = v2.quick_facts?.length === 6
    ? v2.quick_facts
    : motoQuickFacts;


  const activeVariant =
    displayData.hasVariants && Array.isArray(displayData.variants)
      ? displayData.variants[selectedVariantIndex] ?? null
      : null;

  const variantSchedule = activeVariant?.service_schedule_v2;
  const variantConsumables = activeVariant?.consumables_v2;
  // Une variante peut remplacer les donnees communes de la fiche.
  // Les fiches existantes conservent leur comportement par defaut.
  const generationWarranty = activeVariant?.warranty ?? v2.warranty;
  const generationVerdict = activeVariant?.verdict ?? v2.verdict;
  const editorial = (documentaryDraft || isKnownScooterSheetForEditorial(modelId)) && !activeVariant?.verdict && !activeVariant?.conclusion ? scooterEditorial(modelId) : undefined;
  const generationDataQuality: MotorcycleDataQuality | undefined = activeVariant?.data_quality ?? v2.data_quality;
  const generationMaintenanceDetails = activeVariant?.maintenance_details ?? v2.maintenance_details;
  const generationFaq = activeVariant?.faq ?? v2.faq;
  const generationLongevityTips = activeVariant?.longevity_tips ?? v2.longevity_tips;
  const generationBudget = activeVariant?.budget ?? v2.budget;
  const generationConclusion = activeVariant?.conclusion ?? v2.conclusion;


  const schedule = Array.isArray(variantSchedule)
    ? variantSchedule
    : v2.service_schedule_v2?.length
      ? v2.service_schedule_v2
      : (displayData.serviceSchedule || []).map((item: any) => ({
        km: Number(item.km || 0),
        title: item.service_label || 'Révision',
        price_estimate: item.price_estimate,
        price_type: 'estimate',
        operations: [{ label: item.service_label || item.operations || 'Opérations selon plan constructeur' }],
      }));

  const maintenanceDetails = generationMaintenanceDetails || [];
  const consumables = Array.isArray(variantConsumables)
    ? variantConsumables
    : v2.consumables_v2 || [];
  const issues: MotorcycleKnownIssueV2[] = v2.known_issues_v2?.length
    ? v2.known_issues_v2
    : (displayData.knownIssues || []).map((text: string) => ({
        title: 'Point à surveiller',
        description: text,
        type: 'usage_limitation' as const,
        confidence: 'to_confirm' as const,
      }));
  const faqDocument = scooterFaqV26(modelId);
  const faq = faqDocument?.questions ?? (generationFaq?.length ? generationFaq : displayData.faq || []);
  const equivalents = (() => {
    const normalizeEquivalentName = (value: unknown) =>
      String(value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '');

    const rawEquivalents =
      v2.equivalents_v2?.length
        ? v2.equivalents_v2
        : relatedModels.map((model: any) => ({
            id: model.id,
            name: model.name,
            reason: model.cc ? `${model.cc} cm³` : undefined,
          }));

    if (documentaryDraft) return rawEquivalents.map((model: any) => ({name:model.name,reason:model.reason}));
    return rawEquivalents.map((model: any) => {
      if (model?.id) return model;

      const targetName = normalizeEquivalentName(model?.name);
      if (!targetName) return model;

      const matched = RELATED_MODELS_POOL.find(
        (candidate) => normalizeEquivalentName(candidate.name) === targetName
      );

      return matched ? { ...model, id: matched.id } : model;
    });
  })();
  // Budget V2 compact: revision details remain in the REVISIONS tab.
  // Legacy cards can remain in data temporarily but are never rendered.
  const budgetCards = documentaryDraft ? (generationBudget?.cards || []) : [];
  const longevityTips = generationLongevityTips?.length
    ? generationLongevityTips
    : displayData.longevityTips || [];
  const conclusion =
    generationConclusion ??
    displayData.conclusion;
  const budgetSummary = generationBudget?.summary;
  const budgetPresentation = documentaryDraft ? SCOOTER_BUDGET_PRESENTATION[modelId] : undefined;
  const recommendation350 = modelId === 'honda-forza-350-2026'
    ? forza3502026Recommendation
    : modelId === 'honda-adv350-2026' ? adv3502026Recommendation : null;

  const tabs = [
    (schedule.length || documentaryDraft) ? { id: 'revisions', label: 'Révisions' } : null,
    maintenanceDetails.length || consumables.length ? { id: 'consommables', label: 'Consommables' } : null,
    generationWarranty ? { id: 'garantie', label: 'Garantie' } : null,
    faq.length ? { id: 'faq', label: 'FAQ' } : null,
    (generationDataQuality || faqDocument) ? { id: 'sources', label: 'Sources' } : null,
    documentaryDraft && !publicDocumentary ? null : { id: 'reviews', label: 'Avis' },
  ].filter(Boolean) as { id: string; label: string }[];

  const [activeTab, setActiveTab] = React.useState(tabs[0]?.id || 'reviews');
  React.useEffect(() => {
    if (!tabs.some((tab) => tab.id === activeTab)) setActiveTab(tabs[0]?.id || 'reviews');
  }, [activeTab, tabs]);

  const openTab = (id: string) => {
    setActiveTab(id);
    if (typeof window !== 'undefined') window.history.replaceState(null, '', `#${id}`);
  };

  const tabContentRef = React.useRef<HTMLDivElement | null>(null);
  const previousActiveTabRef = React.useRef(activeTab);

  const tabRailRef =
    React.useRef<HTMLDivElement | null>(
      null
    );

  React.useEffect(() => {
    const rail = tabRailRef.current;

    if (!rail) {
      return;
    }

    const activeButton =
      rail.querySelector<HTMLElement>(
        `[data-labelmoto-v2-tab-id="${activeTab}"]`
      );

    if (!activeButton) {
      return;
    }

    const railRect =
      rail.getBoundingClientRect();

    const buttonRect =
      activeButton.getBoundingClientRect();

    const targetLeft =
      rail.scrollLeft +
      (buttonRect.left - railRect.left) -
      (rail.clientWidth - buttonRect.width) / 2;

    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeTab]);


  React.useEffect(() => {
    if (previousActiveTabRef.current === activeTab) {
      return;
    }

    previousActiveTabRef.current = activeTab;

    const frame = window.requestAnimationFrame(() => {
      const content = tabContentRef.current;
      const nav = document.getElementById('v2-tabs-navigation');

      if (!content || !nav) {
        return;
      }

      const navHeight = nav.getBoundingClientRect().height;
      const contentTop =
        window.scrollY + content.getBoundingClientRect().top;

      window.scrollTo({
        top: Math.max(0, contentTop - navHeight - 12),
        behavior: 'smooth',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeTab]);

  // data-labelmoto-tab-scroll-reset
  const tabSwipeStartRef =
    React.useRef<{ x: number; y: number } | null>(null);

  const handleTabSwipeStart = (event: any) => {
    const touch = event.touches?.[0];
    if (!touch) return;

    tabSwipeStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTabSwipeEnd = (event: any) => {
    const start = tabSwipeStartRef.current;
    const touch = event.changedTouches?.[0];
    tabSwipeStartRef.current = null;

    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) < 70 ||
      Math.abs(deltaX) <= Math.abs(deltaY) * 1.35
    ) {
      return;
    }

    const currentIndex =
      tabs.findIndex((tab) => tab.id === activeTab);

    if (currentIndex < 0) return;

    const nextIndex =
      deltaX < 0
        ? Math.min(currentIndex + 1, tabs.length - 1)
        : Math.max(currentIndex - 1, 0);

    if (nextIndex !== currentIndex) {
      openTab(tabs[nextIndex].id);
    }
  };


  return (
    <>
      <ScooterQuickFacts facts={quickFacts} />

      {displayData.brand && !documentaryDraft ? (
        <Link
          href={`/map?search=${encodeURIComponent(String(displayData.brand))}&filter=concessionnaires-revendeurs`}
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50/40 px-4 py-2.5 transition hover:border-orange-300 hover:bg-orange-50 md:w-fit md:min-w-[320px]"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-bold leading-4 text-zinc-900">
              Trouver un concessionnaire {displayData.brand}
            </div>
            <div className="mt-0.5 text-[9px] font-medium text-zinc-500">
              Voir sur la carte LabelMoto
            </div>
          </div>

          <ChevronRight className="h-4 w-4 shrink-0 text-orange-600" />
        </Link>
      ) : null}

      {displayData.hasVariants ? (
        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <span className="text-[9px] font-black uppercase tracking-[0.18em] text-zinc-400">Sélectionnez la version</span>
            <div className="flex flex-wrap justify-center gap-1 rounded-full bg-zinc-100 p-1">
              {displayData.variants.map((variant: any, index: number) => (
                <button key={index} type="button" onClick={() => onSelectVariant(index)} className={cn('rounded-full px-6 py-2 text-[9px] font-black uppercase transition', selectedVariantIndex === index ? 'bg-orange-600 text-white shadow' : 'text-zinc-600 hover:bg-white')}>
                  {variant.label || `Variante ${index + 1}`}
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {faqDocument ? <ScooterSpecificationsBlock engine={[['Type',displayData.engine?.type],['Cylindrée',displayData.engine?.displacement],['Puissance',displayData.engine?.power],['Couple',displayData.engine?.torque],['Alimentation',displayData.engine?.alimentation],['Alésage × course',displayData.engine?.boreStroke],['Permis',normalizedPermit]]} chassis={[['Poids',activeVariant?.dimensions?.wetWeight ?? displayData.dimensions?.wetWeight],['Hauteur de selle',displayData.dimensions?.seatHeight],['Réservoir',displayData.dimensions?.tank],['Pneu avant',displayData.cycleParts?.frontTire],['Pneu arrière',displayData.cycleParts?.rearTire],['Frein avant',displayData.cycleParts?.frontBrake],['Système de freinage',displayData.cycleParts?.brakingSystem]]} /> : (<details id="technique-complete-v2" className="group mt-4 overflow-hidden rounded-[22px] border border-zinc-200 bg-white shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <div className="text-[9px] font-black uppercase tracking-[0.18em]" style={{ color: ORANGE }}>Caractéristiques</div>
            <div className="mt-1 text-sm font-black text-zinc-950 md:text-base">Fiche technique complète</div>
            <div className="mt-1 text-[10px] leading-4 text-zinc-400">Moteur, performances, dimensions et partie-cycle</div>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl font-black transition-transform group-open:rotate-45" style={{ color: ORANGE }}>+</div>
        </summary>
        <div className="border-t border-zinc-100 bg-zinc-50/40 px-4 pb-5 pt-5 md:px-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-black uppercase">Moteur & performances</h3>
              <div className="space-y-3 text-sm">
                {[
                  ['Type', displayData.engine.type], ['Cylindrée', displayData.engine.displacement], ['Puissance', displayData.engine.power], ['Couple', displayData.engine.torque], ['Alimentation', displayData.engine.alimentation], ['Alésage × course', displayData.engine.boreStroke], ['Permis', normalizedPermit],
                ].filter(([, value]) => value && value !== 'N/A').map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-3 last:border-0 last:pb-0"><span className="min-w-0 text-zinc-500">{label}</span><span className="min-w-0 max-w-[65%] break-words text-right font-bold">{value}</span></div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-black uppercase">Châssis & dimensions</h3>
              <div className="space-y-3 text-sm">
                {[
                  ['Poids', displayData.dimensions.wetWeight], ['Hauteur de selle', displayData.dimensions.seatHeight], ['Réservoir', displayData.dimensions.tank], ['Pneu avant', displayData.cycleParts.frontTire], ['Pneu arrière', displayData.cycleParts.rearTire], ['Frein avant', displayData.cycleParts.frontBrake], ...(documentaryDraft ? [['Système de freinage', displayData.cycleParts.brakingSystem]] : []),
                ].filter(([, value]) => value && value !== 'N/A').map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-3 last:border-0 last:pb-0"><span className="min-w-0 text-zinc-500">{label}</span><span className="min-w-0 max-w-[65%] break-words text-right font-bold">{value}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </details>)}

      <nav id="v2-tabs-navigation" className="sticky top-2 z-30 mt-6 rounded-2xl border border-zinc-200 bg-white/95 p-1.5 shadow-lg backdrop-blur">
        <div className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:thin] [scrollbar-color:#f97316_#f4f4f5] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-zinc-100 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-orange-500 !flex snap-x snap-mandatory gap-2 !overflow-x-auto overscroll-x-contain pr-8 md:!grid md:grid-flow-col md:auto-cols-fr md:!overflow-visible md:pb-0 md:pr-0" ref={tabRailRef}>
          {tabs.map((tab) => (
            <button key={tab.id} type="button" onClick={() => openTab(tab.id)} className={[cn('shrink-0 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-wide transition', activeTab === tab.id ? 'bg-orange-600 text-white shadow-sm' : 'text-zinc-500 hover:bg-orange-50 hover:text-orange-700'), "!min-w-[118px] !shrink-0 snap-start whitespace-nowrap md:!min-w-0"].filter(Boolean).join(' ')} data-labelmoto-v2-tab-id={tab.id}>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <div
        data-labelmoto-v2-tab-swipe="true"
        ref={tabContentRef}
        onTouchStart={handleTabSwipeStart}
        onTouchEnd={handleTabSwipeEnd}
      >
      {activeTab === 'revisions' ? (faqDocument ? <ScooterRevisionBlock schedule={schedule} presentation={budgetPresentation} /> : (
        <section className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div><div className="text-[10px] font-black uppercase leading-none tracking-[0.18em] text-orange-600">{documentaryDraft ? 'Entretien' : "Calendrier d’entretien"}</div><h2 className="mt-1 text-[22px] font-black uppercase leading-[1.05] tracking-[-0.035em] text-zinc-950">Révisions</h2></div>
            <div className="text-right text-[10px] font-bold uppercase leading-4 text-zinc-400">Touchez une ligne<br />pour le détail</div>
          </div>
          {budgetPresentation && <p className="mb-4 text-sm leading-6 text-zinc-600">{budgetPresentation.basis} {budgetPresentation.unavailable ? budgetPresentation.limit : 'Les prix sont indicatifs ; le carnet du véhicule reste prioritaire.'}</p>}
          <div className="overflow-hidden rounded-[22px] border border-zinc-200 bg-white shadow-sm">
            {schedule.map((service: any, index: number) => (
              <details key={`${service.km}-${index}`} className="group border-b border-zinc-100 last:border-b-0">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 transition hover:bg-zinc-50 md:px-5">
                  <div className="min-w-0 flex-1"><div className="text-base font-black leading-none md:text-lg" style={{ color: ORANGE }}>{service.km ? `${Number(service.km).toLocaleString('fr-FR')} KM` : 'ÉCHÉANCE'}</div></div>
                  <div className="shrink-0 text-right"><div className="text-[8px] font-black uppercase tracking-wide text-zinc-400">Prix estimé</div><div className="mt-0.5 max-w-[170px] text-base font-black leading-tight text-zinc-950 md:text-lg">{documentaryDraft ? compactPrice(service.price_estimate || 'Non chiffré') : service.price_estimate || 'NC'}</div></div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-lg font-black transition-transform group-open:rotate-90" style={{ color: ORANGE }}>›</div>
                </summary>
                <div className="border-t border-zinc-100 bg-zinc-50/70 px-4 pb-5 pt-4 md:px-5">
                  <div className="mb-3"><div className="text-[9px] font-black uppercase tracking-wide text-zinc-400">{documentaryDraft ? 'Détail de l’entretien' : 'Opérations prévues'}</div><div className="mt-1 text-sm font-black text-zinc-900">{documentaryDraft && /Passage simulé/.test(service.title) ? 'Contenu du forfait à confirmer' : service.title}</div></div>
                  <ul className="grid gap-2 text-xs leading-5 text-zinc-600 sm:grid-cols-2">{(service.operations || []).filter((operation: any)=>!documentaryDraft || !/Passage simulé du dossier précédent/.test(operation.label)).map((operation: any, opIndex: number) => <li key={`${operation.label}-${opIndex}`} className="flex gap-2"><span className="font-black" style={{ color: ORANGE }}>•</span><span>{operation.label}</span></li>)}</ul>
                  {service.note && !documentaryDraft ? <p className="mt-4 rounded-xl bg-orange-50 px-4 py-3 text-xs leading-5 text-orange-950">{service.note}</p> : null}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 pt-3"><span className="text-[9px] font-bold uppercase tracking-wide text-zinc-400">{service.price_type === 'official' ? 'Tarif officiel' : service.price_type === 'observed' ? 'Prix observé' : 'Estimation LabelMoto'}</span><span className="text-[10px] font-black text-zinc-600">{documentaryDraft ? 'Pièces et main-d’œuvre estimées' : "TTC · pièces + main-d’œuvre"}</span></div>
                </div>
              </details>
            ))}
          </div>
        </section>
      )) : null}

      {activeTab === 'consommables' ? (<ScooterConsumablesBlock modelId={modelId} sections={maintenanceDetails} references={consumables} draftPrices={documentaryDraft?.documentaryPrices} />) : null}

      {activeTab === 'garantie' && generationWarranty ? (faqDocument ? <ScooterWarrantyBlock warranty={generationWarranty} modelId={modelId} /> : (
        <section className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm md:p-6">
          <div className="border-b border-zinc-100 pb-5"><div className="text-[10px] font-black uppercase leading-none tracking-[0.18em] text-orange-600">Garantie constructeur {generationWarranty.market || ''}</div><h3 className="mt-1 text-[22px] font-black uppercase leading-[1.05] tracking-[-0.035em] text-zinc-950">Conditions de garantie</h3><p className="mt-2 max-w-2xl text-[13px] font-medium leading-5 text-zinc-500">Les conditions ci-dessous correspondent au marché indiqué et aux conditions applicables au modèle.</p></div>
          <div className="mt-5 min-w-0 rounded-2xl border border-orange-200 bg-orange-50 p-5"><div className="text-[9px] font-black uppercase tracking-[0.16em] text-orange-700">Durée constructeur</div><div className="mt-2 break-words text-2xl font-black leading-[1.08] text-zinc-950 md:text-3xl">{generationWarranty.duration}</div>{generationWarranty.coverage ? <p className="mt-3 max-w-4xl text-xs leading-5 text-zinc-600">{generationWarranty.coverage}</p> : null}</div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">{generationWarranty.maintenance_requirement ? <div className="rounded-2xl bg-zinc-50 p-4"><div className="text-[9px] font-black uppercase tracking-[0.15em] text-zinc-400">Entretien</div><p className="mt-2 text-xs leading-5 text-zinc-700">{generationWarranty.maintenance_requirement}</p></div> : null}{generationWarranty.claim_requirement ? <div className="rounded-2xl bg-zinc-50 p-4"><div className="text-[9px] font-black uppercase tracking-[0.15em] text-zinc-400">Prise en charge</div><p className="mt-2 text-xs leading-5 text-zinc-700">{generationWarranty.claim_requirement}</p></div> : null}</div>
          {generationWarranty.source_label ? <div className="mt-5 border-t border-zinc-100 pt-4 text-right text-[10px] font-bold text-zinc-500">Source : {generationWarranty.source_label}</div> : null}
        </section>
      )) : null}

      {activeTab === 'faq' ? (faqDocument ? <ScooterFaqBlock document={faqDocument} /> : (
        <section className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5"><div className="text-[10px] font-black uppercase leading-none tracking-[0.18em] text-orange-600">Recherche rapide</div><h2 className="mt-1 text-[22px] font-black uppercase leading-[1.05] tracking-[-0.035em] text-zinc-950">Questions fréquentes</h2></div>
          <div className="space-y-3">{faq.map((item: any, index: number) => <details key={index} className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-sm font-black">{item.question || item.q}<span className="text-xl transition group-open:rotate-45" style={{ color: ORANGE }}>+</span></summary><p className="border-t border-zinc-100 px-5 py-5 text-sm leading-6 text-zinc-600">{item.answer || item.a}</p></details>)}</div>
        </section>
      )) : null}

      {activeTab === 'sources' && faqDocument && !generationDataQuality ? <section className="mt-8 rounded-[24px] border border-zinc-200 bg-white p-5"><h2 className="text-xl font-black">Sources</h2><ScooterFaqSources document={faqDocument} /></section> : null}
      {activeTab === 'sources' && generationDataQuality ? (
        <section className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-4"><div className="text-[10px] font-black uppercase leading-none tracking-[0.18em] text-orange-600">Transparence LabelMoto</div><h2 className="mt-1 text-[22px] font-black uppercase leading-[1.05] tracking-[-0.035em] text-zinc-950">Sources & vérification</h2><p className="mt-2 max-w-2xl text-[13px] font-medium leading-5 text-zinc-500">Nous indiquons le marché, le millésime et le niveau de vérification utilisés pour construire cette fiche.</p></div>
          <div className="overflow-hidden rounded-[18px] border border-zinc-100 bg-zinc-50/40"><div className="grid grid-cols-2 divide-x divide-y divide-zinc-100 sm:grid-cols-3">{[['Marché', generationDataQuality.market], ['Millésime', generationDataQuality.model_year], [documentaryDraft ? 'Mis à jour le' : 'Vérifié le', generationDataQuality.last_verified]].map(([label, value]) => <div key={label} className="p-4"><div className="text-[8px] font-black uppercase tracking-wide text-zinc-400">{label}</div><div className="mt-1 text-sm font-black text-zinc-900">{value || '—'}</div></div>)}</div><div className="flex flex-wrap gap-2 border-t border-zinc-100 px-4 py-3">{generationDataQuality.manufacturer_fr_verified ? <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[8px] font-black uppercase tracking-wide text-emerald-700">Constructeur France vérifié</span> : null}{generationDataQuality.european_manual_verified ? <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[8px] font-black uppercase tracking-wide text-emerald-700">Manuel Europe vérifié</span> : null}{generationDataQuality.technical_documentation_verified ? <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[8px] font-black uppercase tracking-wide text-emerald-700">Documentation technique vérifiée</span> : null}</div>
            {generationDataQuality.sources?.length ? <details className="group border-t border-zinc-100"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4"><div><div className="text-sm font-black text-zinc-900">Sources principales</div><div className="mt-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-400">{generationDataQuality.sources.filter((source,index,all)=>!documentaryDraft || !source.url || all.findIndex(x=>x.url===source.url)===index).length} références</div></div><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-lg font-black transition-transform group-open:rotate-45" style={{ color: ORANGE }}>+</div></summary><div className="border-t border-zinc-100 bg-zinc-50/60 p-3"><div className="space-y-2">{generationDataQuality.sources.filter((source, index, all)=>!documentaryDraft || !source.url || all.findIndex(x=>x.url===source.url)===index).map((source: any, index: number) => <div key={`${source.label}-${index}`} className="rounded-xl border border-zinc-200 bg-white p-3"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="text-xs font-black leading-5 text-zinc-900">{source.label}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-wide text-zinc-400">{[source.market, source.model_year].filter(Boolean).join(' · ')}</div></div>{source.url ? <a href={source.url} target="_blank" rel="noreferrer" className="shrink-0 rounded-lg bg-orange-50 px-2.5 py-1.5 text-[8px] font-black uppercase text-orange-700">Ouvrir</a> : null}</div>{source.note && (!documentaryDraft || !/^Source documentaire V24 ; validation de publication restante\.$/.test(source.note)) ? <p className="mt-2 text-[10px] leading-4 text-zinc-500">{source.note}</p> : null}</div>)}</div></div></details> : null}
          </div>
          {editorial && <ScooterEditorialSources editorial={editorial} existing={generationDataQuality.sources || []} />}
          {faqDocument && <ScooterFaqSources document={faqDocument} />}
        </section>
      ) : null}

      {activeTab === 'reviews' ? (
        <section className="mt-8 scroll-mt-24 rounded-[24px] border border-zinc-200 bg-white p-5 shadow-sm md:p-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><div className="text-[10px] font-black uppercase leading-none tracking-[0.18em] text-orange-600">Communauté LabelMoto</div><div className="mt-1 flex items-center gap-3"><h2 className="mt-1 flex items-center gap-2 text-[22px] font-black uppercase leading-[1.05] tracking-[-0.035em] text-zinc-950"><MessageSquare className="h-5 w-5 shrink-0 text-orange-600" />Avis des motards</h2><div className="rounded-full bg-orange-600 px-3 py-1 text-[9px] font-black uppercase leading-none text-white">{reviews?.length || 0} avis</div></div></div><Button onClick={onLeaveReview} className="h-12 rounded-full bg-zinc-950 px-8 text-[10px] font-black uppercase tracking-widest text-white shadow-xl transition hover:bg-orange-600">Laisser un avis</Button></div>
          {reviewsLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-orange-600" /></div> : reviews?.length ? <div className="grid gap-6">{reviews.map((review: any) => <Card key={review.id} className="overflow-hidden rounded-[2rem] border-2 bg-white shadow-md"><CardContent className="p-8"><div className="mb-4 flex items-start justify-between"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600"><User className="h-6 w-6" /></div><div><p className="text-sm font-black uppercase leading-none">{review.userName || 'Motard'}</p><p className="mt-1 text-[10px] font-bold text-zinc-400">{review.date ? formatDistanceToNow(new Date(review.date.seconds ? review.date.seconds * 1000 : review.date), { addSuffix: true, locale: fr }) : 'Récemment'}</p></div></div><div className="flex gap-0.5">{[...Array(5)].map((_, index) => <Star key={index} className={cn('h-4 w-4', index < (review.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-200')} />)}</div></div><p className="text-base font-bold italic leading-relaxed text-zinc-700">"{review.content}"</p></CardContent></Card>)}</div> : <div className="rounded-[2rem] border-2 border-dashed border-zinc-200 bg-white p-12 text-center"><p className="font-black uppercase text-zinc-500">Aucun avis pour le moment.</p><p className="mt-2 text-xs font-bold text-zinc-400">Soyez le premier à partager votre expérience et vos conseils sur ce modèle.</p></div>}
        </section>
      ) : null}
      </div>

      {editorial || generationVerdict || conclusion ? (
        <section id="verdict-labelmoto-editorial" className="mt-10 overflow-hidden rounded-[26px] border border-zinc-200 bg-white shadow-sm">
          <div className="p-5 md:p-8">
            {editorial ? <ScooterEditorialHeader editorial={editorial} /> : <>
            <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: ORANGE }}>Verdict LabelMoto</div>
            <h2 className="mt-1 text-[24px] font-black leading-[1.03] tracking-[-0.035em] text-zinc-950 md:text-[30px]">{generationVerdict?.title || 'Notre avis'}</h2>
            <p className="mt-4 text-sm leading-6 text-zinc-600 md:text-[15px] md:leading-7">{generationVerdict?.text || conclusion}</p>
            {(recommendation350 || documentaryDraft) ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { title: 'Points forts', items: generationVerdict?.strengths || [], color: 'text-emerald-800', marker: '+' },
                  { title: 'Points faibles', items: generationVerdict?.weaknesses || [], color: 'text-orange-800', marker: '−' },
                ].filter(group => group.items.length > 0).map((group) => (
                  <div key={group.title}>
                    <h3 className={`text-sm font-black ${group.color}`}>{group.title}</h3>
                    <ul className="mt-2 space-y-1.5 text-sm leading-5 text-zinc-700">
                      {group.items.map((item: string) => <li key={item} className="flex gap-2"><span aria-hidden="true" className={`font-bold ${group.color}`}>{group.marker}</span><span>{item}</span></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
            <div className="mt-5 flex flex-wrap gap-2">{(generationVerdict?.strengths || []).map((item: string) => <span key={item} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[9px] font-black uppercase text-emerald-800">+ {item}</span>)}{(generationVerdict?.weaknesses || []).map((item: string) => <span key={item} className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[9px] font-black uppercase text-orange-800">À surveiller : {item}</span>)}</div>
            )}
            </>}
            <div className="mt-6 space-y-3">
<ScooterBudgetBlock summary={budgetSummary} cards={budgetCards} note={generationBudget?.note} presentation={budgetPresentation} />
              {issues.length ? <details className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 md:px-5"><div><div className="text-[9px] font-black uppercase tracking-[0.18em]" style={{ color: ORANGE }}>Avant d'acheter</div><div className="mt-1 text-sm font-black text-zinc-950 md:text-base">Points à vérifier</div></div><span className="text-xl font-black transition group-open:rotate-45" style={{ color: ORANGE }}>+</span></summary><div className="border-t border-zinc-100 bg-white px-5 py-5"><div className="space-y-4">{issues.map((issue, index) => <div key={`${issue.title}-${index}`}><div className="flex items-center gap-2"><span className="text-sm font-black text-zinc-900">{issue.title}</span><span className="rounded-full bg-zinc-100 px-2 py-1 text-[8px] font-black uppercase text-zinc-500">{issueLabel(issue)}</span></div><p className="mt-1 text-xs leading-5 text-zinc-600 md:text-sm md:leading-6">{issue.description}</p></div>)}</div></div></details> : null}
              {longevityTips.length ? <details className="group overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/60"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4"><div><div className="text-[9px] font-black uppercase tracking-[0.18em]" style={{ color: ORANGE }}>Usage</div><div className="mt-1 text-sm font-black text-zinc-950 md:text-base">Conseils de longévité</div></div><span className="text-xl font-black transition group-open:rotate-45" style={{ color: ORANGE }}>+</span></summary><div className="border-t border-zinc-200 bg-white px-5 py-5"><ul className="space-y-3 text-xs leading-5 text-zinc-600 md:text-sm md:leading-6">{longevityTips.map((tip: string, index: number) => <li key={index} className="flex gap-2"><span className="font-black" style={{ color: ORANGE }}>•</span><span>{tip}</span></li>)}</ul></div></details> : null}
              {editorial || (conclusion && conclusion !== generationVerdict?.text) ? <details className="group overflow-hidden rounded-2xl border border-orange-200 bg-orange-50"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4"><div><div className="text-[9px] font-black uppercase tracking-[0.18em] text-orange-700">Notre recommandation</div><div className="mt-1 text-sm font-black text-zinc-950 md:text-base">Le conseil LabelMoto</div></div><span className="text-xl font-black text-orange-600 transition group-open:rotate-45">+</span></summary><div className="border-t border-orange-200 bg-white px-5 py-5">{editorial ? <ScooterEditorialRecommendation editorial={editorial} documentary={!!documentaryDraft} /> : documentaryDraft ? (
  <div className="space-y-4">
    <div><h4 className="text-[10px] font-black uppercase text-zinc-950">Pour quel usage ?</h4><p className="mt-1 text-sm leading-6">{documentaryDraft.recommendation.usage}</p></div>
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"><h4 className="text-[10px] font-black uppercase text-orange-700">Une alternative à considérer</h4><strong className="text-sm">{documentaryDraft.recommendation.alternative.name}</strong><p className="text-sm leading-6">{documentaryDraft.recommendation.alternative.reason}</p></div>
    <div><h4 className="text-[10px] font-black uppercase text-orange-700">Le conseil LabelMoto</h4><p className="text-sm leading-6">{documentaryDraft.recommendation.advice}</p></div>
  </div>
) : recommendation350 ? (
  <div className="space-y-4">
    <div>
      <h4 className="mb-2 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-950">POUR QUEL USAGE ?</h4>
      <p className="text-sm leading-6 text-zinc-700">{recommendation350.usage}</p>
    </div>
    <div>
      <h4 className="mb-2 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-950">UNE ALTERNATIVE À CONSIDÉRER</h4>
      <Link href={`/fiches/${recommendation350.alternative.modelId}`} className="block rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 transition hover:border-orange-300 hover:bg-orange-50/40">
        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-orange-700">{recommendation350.alternative.label}</div>
        <h5 className="mt-1 text-sm font-black text-zinc-950">{recommendation350.alternative.name}</h5>
        <div className="mt-1 text-xs font-bold text-zinc-800">{recommendation350.alternative.title}</div>
        <p className="mt-2 text-sm leading-5 text-zinc-600">{recommendation350.alternative.reason}</p>
        <span className="mt-2 inline-block text-[10px] font-black uppercase tracking-wide text-orange-700">Voir la fiche technique →</span>
      </Link>
    </div>
    <div className="border-l-[3px] border-orange-500 py-1 pl-4">
      <h4 className="mb-1 text-[10px] font-black uppercase tracking-[0.15em] text-orange-700">NOTRE CONSEIL</h4>
      <p className="text-sm leading-6 text-zinc-800">{recommendation350.advice}</p>
    </div>
  </div>
) : modelId === 'honda-forza-125-2026' ? (
  <div className="space-y-5">
    <div>
      <h4 className="mb-2 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-950">POUR QUEL USAGE ?</h4>
      <p className="text-sm leading-6 text-zinc-700 md:text-[15px] md:leading-7">Particulièrement pertinent pour alterner ville, périphérique et voies rapides, notamment si tu roules toute l’année avec des affaires à transporter.</p>
    </div>
    <div>
      <h4 className="mb-3 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-950">DEUX ALTERNATIVES À CONSIDÉRER</h4>
      <div className="grid gap-3 md:grid-cols-2">
          <a href="https://www.yamaha-motor.eu/fr/fr/scooters/sport/pdp/xmax-125-2026/" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-4 transition hover:border-orange-300 hover:bg-orange-50/40">
            <div className="text-[9px] font-black uppercase tracking-[0.15em] text-orange-700">Modèle équivalent</div>
            <h5 className="mt-1 text-sm font-black text-zinc-950">Yamaha XMAX 125</h5>
            <div className="mt-1 text-xs font-bold text-zinc-800">Pour comparer deux GT 125</div>
            <p className="mt-2 text-xs leading-5 text-zinc-600 md:text-sm md:leading-6">Concurrent direct du Forza, à essayer pour départager le confort, la position de conduite, la protection et les équipements.</p>
            <span className="mt-3 inline-block text-[10px] font-black uppercase tracking-wide text-orange-700">Voir le constructeur →</span>
          </a>
          <a href="/dev/pcx-125-2026-preview" className="block rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-4 transition hover:border-orange-300 hover:bg-orange-50/40">
            <div className="text-[9px] font-black uppercase tracking-[0.15em] text-orange-700">Autre utilisation</div>
            <h5 className="mt-1 text-sm font-black text-zinc-950">Honda PCX 125</h5>
            <div className="mt-1 text-xs font-bold text-zinc-800">Pour circuler surtout en ville</div>
            <p className="mt-2 text-xs leading-5 text-zinc-600 md:text-sm md:leading-6">Plus léger et compact : une option cohérente si les arrêts, les manœuvres et le stationnement dominent tes déplacements.</p>
            <span className="mt-3 inline-block text-[10px] font-black uppercase tracking-wide text-orange-700">Voir la fiche technique →</span>
          </a>
      </div>
    </div>
    <div className="border-l-[3px] border-orange-500 py-1 pl-4">
      <h4 className="mb-1 text-[10px] font-black uppercase tracking-[0.15em] text-orange-700">NOTRE CONSEIL</h4>
      <p className="text-sm leading-6 text-zinc-800 md:text-[15px] md:leading-7">Avant de signer, essaie-le sur ton trajet habituel et demande un devis pour la révision des 24 000 km. Le confort doit justifier le gabarit et le budget.</p>
    </div>
  </div>
) : <p className="text-sm leading-7 text-zinc-700">{conclusion}</p>}</div></details> : null}
            </div>
          </div>
        </section>
      ) : null}

      {equivalents.length ? (
        <section className="mt-10">
          <div className="mb-6"><div className="mb-2 text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: ORANGE }}>Comparer avant d'acheter</div><h2 className="text-2xl font-black uppercase tracking-tight text-zinc-950 md:text-3xl">Modèles équivalents</h2></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{equivalents.map((model: any, index: number) => { const content = <><div className="text-sm font-black">{model.name}</div>{model.reason ? <div className="mt-1 text-xs leading-5 text-zinc-400">{model.reason}</div> : null}<div className="mt-4 flex items-center gap-1 text-[10px] font-black uppercase" style={{ color: ORANGE }}>{model.id ? 'Voir la fiche' : 'À comparer'}<ChevronRight className="h-3 w-3" /></div></>; return model.id ? <Link key={model.id} href={onModelSelect ? '#' : `/fiches/${model.id}`} onClick={(event) => {
  if (onModelSelect) {
    event.preventDefault();
    onModelSelect(model.id);
    return;
  }

  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(
      `labelmoto:fiche-return:${model.id}`,
      `/fiches/${modelId}`
    );
  }
}} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md">{content}</Link> : <div key={`${model.name}-${index}`} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">{content}</div>; })}</div>
        </section>
      ) : null}
    </>
  );
}
