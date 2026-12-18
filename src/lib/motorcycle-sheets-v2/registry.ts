import { SCOOTER_NEW_DRAFTS } from '@/lib/scooter-new-drafts';
import { adv1252027V2 } from '@/lib/motorcycle-sheets-v2/honda-adv125-2027-preview';
import { sh125i2026V2 } from '@/lib/motorcycle-sheets-v2/honda-sh125i-2026-preview';
import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
import { honda750V2 as hondaXadv750V2 } from '@/lib/motorcycle-sheets-v2/honda-x-adv-750-2026-preview';
import { honda750V2 as hondaForza750V2 } from '@/lib/motorcycle-sheets-v2/honda-forza-750-2026-preview';
import { adv3502026V2 as adv3502026V2 } from '@/lib/motorcycle-sheets-v2/honda-adv350-2026-preview';
import { forza3502026V2 as forza3502026V2 } from '@/lib/motorcycle-sheets-v2/honda-forza-350-2026-preview';
import { pcx125V2 } from '@/lib/motorcycle-sheets-v2/honda-pcx-125-2026-preview';
import { forza125V2 } from '@/lib/motorcycle-sheets-v2/honda-forza-125-2026-preview';
import { nmax125V2 } from '@/lib/motorcycle-sheets-v2/yamaha-nmax-125-2026-preview';
import { xmax125V2 } from '@/lib/motorcycle-sheets-v2/yamaha-xmax-125-2026-preview';
import { medley125V2 } from '@/lib/motorcycle-sheets-v2/piaggio-medley-125-2026-preview';
import { hondaCb500fDraftV2 } from '@/lib/motorcycle-sheets-v2/honda-cb500f-draft';
import { hondaCbr500rDraftV2 } from '@/lib/motorcycle-sheets-v2/honda-cbr500r-draft';
import { hondaNx500DraftV2 } from '@/lib/motorcycle-sheets-v2/honda-nx500-draft';
import { voge525dsxV2 } from '@/lib/motorcycle-sheets-v2/voge-525dsx';
import { vogeDs625xV2 } from '@/lib/motorcycle-sheets-v2/voge-ds625x';
import { vogeDS800XRallyV2 } from '@/lib/motorcycle-sheets-v2/voge-ds800x-rally';
import { voge900dsxV2 } from '@/lib/motorcycle-sheets-v2/voge-900dsx';
import { vogeR125V2 } from '@/lib/motorcycle-sheets-v2/voge-r125';
import { vogeR625V2 } from '@/lib/motorcycle-sheets-v2/voge-r625';
import { cfmoto800mtSportExploreV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-800mt-sport-explore';
import { cfmoto800mtxV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-800mt-x';
import { cfmoto800nkV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-800nk';
import { cfmoto700clXV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-700cl-x';
import { cfmoto450nkV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-450nk';
import { cfmoto450mtV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-450mt';
import { cfmoto300nkV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-300nk';
import { cfmoto125nkV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-125nk';
import { cfmoto675srrV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-675sr-r';
import { cfmoto450srV2 } from '@/lib/motorcycle-sheets-v2/cfmoto-450sr';

import { koveNk125rV2 } from '@/lib/motorcycle-sheets-v2/kove-nk-125r';
import { kove350rrV2 } from '@/lib/motorcycle-sheets-v2/kove-350rr';
import { kove450rrV2 } from '@/lib/motorcycle-sheets-v2/kove-450rr';
import { kove450RallyV2 } from '@/lib/motorcycle-sheets-v2/kove-450-rally';
import { kove510xV2 } from '@/lib/motorcycle-sheets-v2/kove-510x';
import { kove625xProV2 } from '@/lib/motorcycle-sheets-v2/kove-625x-pro';
import { kove800xV2 } from '@/lib/motorcycle-sheets-v2/kove-800x-pro';
import { zontes703rrV2 } from '@/lib/motorcycle-sheets-v2/zontes-703-rr';
import { zontes703fV2 } from '@/lib/motorcycle-sheets-v2/zontes-703-f';
import { zontes703tV2 } from '@/lib/motorcycle-sheets-v2/zontes-703-t';

/**
 * Registre des fiches V2 locales LabelMoto.
 *
 * Firestore reste le socle de la fiche.
 * Lorsqu'une V2 locale valide existe pour un modelId,
 * ses champs V2 prennent la priorite sur service_guide.
 */
const motorcycleSheetV2Registry: Record<string, MotorcycleSheetV2> = {
  'honda-x-adv-750-2026': hondaXadv750V2,
  'honda-forza-750-2026': hondaForza750V2,
  'honda-adv350-2026': adv3502026V2,
  'honda-forza-350-2026': forza3502026V2,
  'honda-pcx-125-2026': pcx125V2,
  'honda-forza-125-2026': forza125V2,
  'yamaha-nmax-125-2026': nmax125V2,
  'yamaha-xmax-125-2026': xmax125V2,
  'piaggio-medley-125-2026': medley125V2,
  'honda-cb500f-2022-plus': hondaCb500fDraftV2,
  'honda-cbr500r-2022-plus': hondaCbr500rDraftV2,
  'honda-nx500-2024-plus': hondaNx500DraftV2,
  'kove-nk-125r-2026-plus': koveNk125rV2,
  'kove-350rr-2026-plus': kove350rrV2,
  'kove-450rr-2026-plus': kove450rrV2,
  'kove-450-rally-2024-plus': kove450RallyV2,
  'kove-510x-2025-plus': kove510xV2,
  'kove-625x-pro-2026-plus': kove625xProV2,
  'kove-800x-pro-2024-plus': kove800xV2,
  'zontes-703-rr-2025-plus': zontes703rrV2,
  'zontes-703-f-2025-plus': zontes703fV2,
  'zontes-703-t-2026-plus': zontes703tV2,
  'cfmoto-675sr-r-2025-plus': cfmoto675srrV2,
  'cfmoto-450sr-2023-plus': cfmoto450srV2,
  'cfmoto-125nk-2026-plus': cfmoto125nkV2,
  'cfmoto-300nk-2020-plus': cfmoto300nkV2,
  'cfmoto-450mt-2024-plus': cfmoto450mtV2,
  'cfmoto-450nk-2023-plus': cfmoto450nkV2,
  'cfmoto-700clx-2021-plus': cfmoto700clXV2,
  'cfmoto-800nk-2024-plus': cfmoto800nkV2,
  'cfmoto-800mt-sport-explore-2023-plus': cfmoto800mtSportExploreV2,
  'cfmoto-800mt-x-2025-plus': cfmoto800mtxV2,
  'cfmoto-800mt-touring-2025-plus': cfmoto800mtSportExploreV2,
  'voge-ds525x-2024-plus': voge525dsxV2,
  'voge-ds625x-2025-plus': vogeDs625xV2,
  'voge-ds800x-rally-2025-plus': vogeDS800XRallyV2,
  'voge-ds900x-2025-plus': voge900dsxV2,
  'voge-r125-2025-plus': vogeR125V2,
  'voge-r625-2025-plus': vogeR625V2,
};

export function getLocalMotorcycleSheetV2(
  modelId: string
): MotorcycleSheetV2 | null {
  return motorcycleSheetV2Registry[modelId] ?? (modelId === 'honda-adv125-2027' ? adv1252027V2 : modelId === 'honda-sh125i-2026' ? sh125i2026V2 : Object.prototype.hasOwnProperty.call(SCOOTER_NEW_DRAFTS, modelId) ? SCOOTER_NEW_DRAFTS[modelId].v2 : null);
}
