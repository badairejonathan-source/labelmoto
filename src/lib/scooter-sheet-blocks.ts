// LABEL MOTO — rapprochements explicites de la V01. Aucune compatibilité déduite.
import type { MotorcycleConsumableV2, MotorcycleMaintenanceDetail } from '@/lib/motorcycle-sheet-v2';
export type ScooterOffer = { seller?: string; price?: string; url?: string; note?: string };
export type ScooterConsumable = MotorcycleConsumableV2 & { offers?: ScooterOffer[] };
const SECTION_BY_PART: Record<string, Record<string, string>> = {
  "piaggio-medley-125-2026": {
    "Filtre à huile": "huile",
    "Filtre à air": "admission",
    "Bougie": "allumage",
    "Courroie CVT": "transmission",
    "Galets et patins de variateur": "transmission",
    "Pneu avant": "pneus",
    "Pneu arrière": "pneus"
  },
  "yamaha-nmax-125-2026": {
    "Huile moteur": "huile",
    "Huile de réduction finale": "pont",
    "Bougie": "allumage",
    "Filtre à air": "admission",
    "Courroie CVT": "transmission",
    "Plaquettes avant": "freinage",
    "Plaquettes arrière": "freinage",
    "Pneu avant": "pneus",
    "Pneu arrière": "pneus"
  },
  "honda-adv350-2026": {},
  "honda-forza-350-2026": {},
  "honda-forza-125-2026": {
    "Huile moteur": "huile",
    "Bougie": "bougie",
    "Filtre à air": "air",
    "Courroie CVT": "transmission",
    "Galets de variateur": "transmission",
    "Plaquettes avant": "freinage",
    "Plaquettes arrière": "freinage",
    "Liquide de frein": "freinage"
  },
  "honda-pcx-125-2026": {
    "Huile moteur": "huile",
    "Bougie": "bougie",
    "Filtre à air": "air",
    "Courroie CVT": "transmission",
    "Galets": "transmission",
    "Plaquettes de frein": "freinage",
    "Liquide de frein": "freinage",
    "Huile de transmission finale": "pont",
    "Liquide de refroidissement": "refroidissement"
  },
  "honda-x-adv-750-2026": {},
  "honda-forza-750-2026": {},
  "honda-sh125i-2026": {},
  "yamaha-xmax-125-2026": {
    "Huile moteur": "huile",
    "Huile de réduction finale": "pont",
    "Bougie": "allumage",
    "Filtre à air": "admission",
    "Courroie CVT": "transmission",
    "Plaquettes avant": "freinage",
    "Plaquettes arrière": "freinage",
    "Pneu avant": "pneus",
    "Pneu arrière": "pneus"
  },
  "honda-adv125-2027": {}
};
export function isKnownScooterSheet(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(SECTION_BY_PART, id);
}
export type ScooterSection = MotorcycleMaintenanceDetail & { references: ScooterConsumable[] };
export function mergeScooterConsumables(modelId: string, sections: MotorcycleMaintenanceDetail[], references: ScooterConsumable[]): ScooterSection[] {
  const result: ScooterSection[] = sections.map(section => ({ ...section, references: [] }));
  // V09 : séparer uniquement le menu historique combiné du PCX, sans perdre de lignes.
  if (modelId === 'honda-pcx-125-2026') {
    const cooling = result.find(section => section.id === 'refroidissement');
    const transmissionRows = cooling?.rows.filter(row => row.label === 'Huile de transmission finale') || [];
    if (cooling && transmissionRows.length) {
      cooling.rows = cooling.rows.filter(row => row.label !== 'Huile de transmission finale');
      cooling.title = 'Liquide de refroidissement';
      cooling.summary = 'Circuit de refroidissement · remplacement tous les 3 ans (manuel historique)';
      const pont = result.find(section => section.id === 'pont');
      if (pont) pont.rows = [...pont.rows, ...transmissionRows];
      else result.splice(result.indexOf(cooling)+1, 0, {id:'pont', title:'Huile de transmission finale', summary:'Réducteur final · spécification et quantité 2026 à confirmer', rows:transmissionRows, references:[]});
    } else if (!result.some(section => section.id === 'pont') && references.some(ref => ref.part === 'Huile de transmission finale')) {
      result.push({id:'pont', title:'Huile de transmission finale', summary:'Réducteur final · spécification et quantité 2026 à confirmer', rows:[], references:[]});
    }
  }
  const map = Object.prototype.hasOwnProperty.call(SECTION_BY_PART, modelId) ? SECTION_BY_PART[modelId] : {};
  references.forEach((ref, index) => {
    const target = Object.prototype.hasOwnProperty.call(map, ref.part) ? map[ref.part] : undefined;
    const found = target ? result.find(section => section.id === target) : undefined;
    if (found) found.references.push(ref);
    else result.push({id: `reference-${index}`, title: ref.part, summary: ref.specification || ref.reference_oem || '', rows: [], references: [ref]});
  });
  return result;
}
export function closedPrices(section: ScooterSection): {label: string; value: string}[] {
  const prices = section.observed_price?.trim() ? [{label: '', value: section.observed_price.trim()}] : [];
  for (const ref of section.references) {
    const value = ref.observed_price?.trim();
    if (value) prices.push({label: ref.part, value});
  }
  return prices;
}
