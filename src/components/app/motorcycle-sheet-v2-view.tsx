/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import MotorcycleSheetV2TabbedUniversal from '@/components/app/motorcycle-sheet-v2-tabbed-universal';
import PCXPreviewRenderer from '@/components/app/pcx-125-preview-renderer';
import ForzaPreviewRenderer from '@/components/app/forza-125-preview-renderer';
import { pcx125DisplayData } from '@/lib/motorcycle-sheets-v2/honda-pcx-125-2026-preview';
import { forza125DisplayData } from '@/lib/motorcycle-sheets-v2/honda-forza-125-2026-preview';
import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
import { honda750DisplayData as xadv750DisplayData } from '@/lib/motorcycle-sheets-v2/honda-x-adv-750-2026-preview';
import { honda750DisplayData as forza750DisplayData } from '@/lib/motorcycle-sheets-v2/honda-forza-750-2026-preview';
import { adv3502026DisplayData } from '@/lib/motorcycle-sheets-v2/honda-adv350-2026-preview';
import { forza3502026DisplayData } from '@/lib/motorcycle-sheets-v2/honda-forza-350-2026-preview';

import { SCOOTER_NEW_DRAFTS } from '@/lib/scooter-new-drafts';
import { adv1252027DisplayData } from '@/lib/motorcycle-sheets-v2/honda-adv125-2027-preview';
import { sh125i2026DisplayData } from '@/lib/motorcycle-sheets-v2/honda-sh125i-2026-preview';
import XmaxPreviewRenderer from '@/components/app/xmax-125-preview-renderer';
import { xmax125DisplayData } from '@/lib/motorcycle-sheets-v2/yamaha-xmax-125-2026-preview';
import { nmax125DisplayData } from '@/lib/motorcycle-sheets-v2/yamaha-nmax-125-2026-preview';
import { medley125DisplayData } from '@/lib/motorcycle-sheets-v2/piaggio-medley-125-2026-preview';

interface MotorcycleSheetV2ViewProps {
  modelId: string;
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

export default function MotorcycleSheetV2View({
  modelId,
  displayData,
  v2,
  selectedVariantIndex,
  onSelectVariant,
  relatedModels,
  onModelSelect,
  reviews,
  reviewsLoading,
  onLeaveReview,
}: MotorcycleSheetV2ViewProps) {
  const draft = Object.prototype.hasOwnProperty.call(SCOOTER_NEW_DRAFTS, modelId) ? SCOOTER_NEW_DRAFTS[modelId] : undefined;
  const common = {modelId, v2, selectedVariantIndex, onSelectVariant, relatedModels, onModelSelect, reviews, reviewsLoading, onLeaveReview};
  if (draft) return <ForzaPreviewRenderer {...common} displayData={draft.displayData} documentaryDraft={draft} publicDocumentary />;
  if (modelId === 'honda-adv125-2027' || modelId === 'honda-sh125i-2026' || modelId === 'honda-forza-750-2026' || modelId === 'honda-x-adv-750-2026') return <ForzaPreviewRenderer {...common} displayData={modelId === 'honda-adv125-2027' ? adv1252027DisplayData : modelId === 'honda-sh125i-2026' ? sh125i2026DisplayData : modelId === 'honda-forza-750-2026' ? forza750DisplayData : xadv750DisplayData} />;
  if (['yamaha-xmax-125-2026','yamaha-nmax-125-2026','piaggio-medley-125-2026'].includes(modelId)) return <XmaxPreviewRenderer {...common} displayData={modelId === 'yamaha-xmax-125-2026' ? xmax125DisplayData : modelId === 'yamaha-nmax-125-2026' ? nmax125DisplayData : medley125DisplayData} />;
  const ScooterRenderer = modelId === 'honda-pcx-125-2026'
    ? PCXPreviewRenderer
    : ['honda-forza-125-2026', 'honda-forza-350-2026', 'honda-adv350-2026'].includes(modelId)
      ? ForzaPreviewRenderer
      : null;

  if (ScooterRenderer) {
    return (
      <ScooterRenderer
        modelId={modelId}
        displayData={modelId === 'honda-pcx-125-2026'
          ? pcx125DisplayData
          : modelId === 'honda-forza-350-2026'
            ? forza3502026DisplayData
            : modelId === 'honda-adv350-2026'
              ? adv3502026DisplayData
              : forza125DisplayData}
        v2={v2}
        selectedVariantIndex={selectedVariantIndex}
        onSelectVariant={onSelectVariant}
        relatedModels={relatedModels}
        onModelSelect={onModelSelect}
        reviews={reviews}
        reviewsLoading={reviewsLoading}
        onLeaveReview={onLeaveReview}
      />
    );
  }
  return (
    <>
<MotorcycleSheetV2TabbedUniversal
      modelId={modelId}
      displayData={modelId === 'honda-forza-750-2026'
        ? forza750DisplayData
        : modelId === 'honda-x-adv-750-2026'
          ? xadv750DisplayData
          : displayData}
      v2={v2}
      selectedVariantIndex={selectedVariantIndex}
      onSelectVariant={onSelectVariant}
      relatedModels={relatedModels}
      onModelSelect={onModelSelect}
      reviews={reviews}
      reviewsLoading={reviewsLoading}
      onLeaveReview={onLeaveReview}
    />
    </>
  );
}
