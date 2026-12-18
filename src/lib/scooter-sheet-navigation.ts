// V15 — Identités exactes ; aucune création de fiche publique ni requête réseau.
export interface ScooterNavigationEntry { name:string; previewHref:string; legacyRegistry:boolean; draft:boolean }
export const SCOOTER_NAVIGATION: Readonly<Record<string,ScooterNavigationEntry>> = {
  "honda-adv125-2027": {
    "name": "Honda ADV 125",
    "previewHref": "/dev/adv125-2027-preview",
    "legacyRegistry": false,
    "draft": false
  },
  "honda-adv350-2026": {
    "name": "Honda ADV 350",
    "previewHref": "/dev/adv350-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "honda-forza-125-2026": {
    "name": "Honda Forza 125",
    "previewHref": "/dev/forza-125-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "honda-forza-350-2026": {
    "name": "Honda Forza 350",
    "previewHref": "/dev/forza-350-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "honda-forza-750-2026": {
    "name": "Honda Forza 750",
    "previewHref": "/dev/honda-forza-750-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "honda-pcx-125-2026": {
    "name": "Honda PCX 125",
    "previewHref": "/dev/pcx-125-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "honda-sh125i-2026": {
    "name": "Honda SH125i",
    "previewHref": "/dev/sh125i-2026-preview",
    "legacyRegistry": false,
    "draft": false
  },
  "honda-x-adv-750-2026": {
    "name": "Honda X-ADV 750",
    "previewHref": "/dev/honda-x-adv-750-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "piaggio-medley-125-2026": {
    "name": "Piaggio Medley 125",
    "previewHref": "/dev/medley-125-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "yamaha-nmax-125-2026": {
    "name": "Yamaha NMAX 125",
    "previewHref": "/dev/nmax-125-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "yamaha-xmax-125-2026": {
    "name": "Yamaha XMAX 125",
    "previewHref": "/dev/xmax-125-2026-preview",
    "legacyRegistry": true,
    "draft": false
  },
  "aprilia-sr-gt": {
    "name": "Aprilia SR GT",
    "previewHref": "/dev/scooters-31-preview?model=aprilia-sr-gt",
    "legacyRegistry": false,
    "draft": true
  },
  "honda-sh-mode": {
    "name": "Honda SH Mode",
    "previewHref": "/dev/scooters-31-preview?model=honda-sh-mode",
    "legacyRegistry": false,
    "draft": true
  },
  "kymco-downtown-gt": {
    "name": "Kymco Downtown GT",
    "previewHref": "/dev/scooters-31-preview?model=kymco-downtown-gt",
    "legacyRegistry": false,
    "draft": true
  },
  "kymco-sky-town": {
    "name": "Kymco Sky Town",
    "previewHref": "/dev/scooters-31-preview?model=kymco-sky-town",
    "legacyRegistry": false,
    "draft": true
  },
  "orcal-arios": {
    "name": "Orcal Arios+",
    "previewHref": "/dev/scooters-31-preview?model=orcal-arios",
    "legacyRegistry": false,
    "draft": true
  },
  "orcal-vorei": {
    "name": "Orcal Vorei",
    "previewHref": "/dev/scooters-31-preview?model=orcal-vorei",
    "legacyRegistry": false,
    "draft": true
  },
  "piaggio-liberty": {
    "name": "Piaggio Liberty",
    "previewHref": "/dev/scooters-31-preview?model=piaggio-liberty",
    "legacyRegistry": false,
    "draft": true
  },
  "qjmotor-atr": {
    "name": "QJMotor ATR",
    "previewHref": "/dev/scooters-31-preview?model=qjmotor-atr",
    "legacyRegistry": false,
    "draft": true
  },
  "qjmotor-fort-n": {
    "name": "QJMotor Fort N",
    "previewHref": "/dev/scooters-31-preview?model=qjmotor-fort-n",
    "legacyRegistry": false,
    "draft": true
  },
  "qjmotor-ltr": {
    "name": "QJMotor LTR",
    "previewHref": "/dev/scooters-31-preview?model=qjmotor-ltr",
    "legacyRegistry": false,
    "draft": true
  },
  "suzuki-burgman-street": {
    "name": "Suzuki Burgman Street",
    "previewHref": "/dev/scooters-31-preview?model=suzuki-burgman-street",
    "legacyRegistry": false,
    "draft": true
  },
  "sym-adx": {
    "name": "SYM ADX",
    "previewHref": "/dev/scooters-31-preview?model=sym-adx",
    "legacyRegistry": false,
    "draft": true
  },
  "sym-jet-x": {
    "name": "SYM Jet X",
    "previewHref": "/dev/scooters-31-preview?model=sym-jet-x",
    "legacyRegistry": false,
    "draft": true
  },
  "tvs-jupiter": {
    "name": "TVS Jupiter",
    "previewHref": "/dev/scooters-31-preview?model=tvs-jupiter",
    "legacyRegistry": false,
    "draft": true
  },
  "tvs-ntorq": {
    "name": "TVS NTORQ",
    "previewHref": "/dev/scooters-31-preview?model=tvs-ntorq",
    "legacyRegistry": false,
    "draft": true
  },
  "voge-sr1-adv": {
    "name": "Voge SR1 ADV",
    "previewHref": "/dev/scooters-31-preview?model=voge-sr1-adv",
    "legacyRegistry": false,
    "draft": true
  },
  "voge-sr1": {
    "name": "Voge SR1",
    "previewHref": "/dev/scooters-31-preview?model=voge-sr1",
    "legacyRegistry": false,
    "draft": true
  },
  "voge-sr16": {
    "name": "Voge SR16",
    "previewHref": "/dev/scooters-31-preview?model=voge-sr16",
    "legacyRegistry": false,
    "draft": true
  },
  "yamaha-rayzr": {
    "name": "Yamaha RayZR",
    "previewHref": "/dev/scooters-31-preview?model=yamaha-rayzr",
    "legacyRegistry": false,
    "draft": true
  },
  "zontes-125-x": {
    "name": "Zontes 125 X",
    "previewHref": "/dev/scooters-31-preview?model=zontes-125-x",
    "legacyRegistry": false,
    "draft": true
  }
};
// Slugs canoniques du lot de publication ; la route fiche conserve le contrôle du statut Firestore.
const PUBLIC_SLUGS: Readonly<Record<string,string>> = {
  "honda-adv350-2026": "honda-adv350-2026",
  "honda-forza-125-2026": "honda-forza-125-2026",
  "honda-forza-350-2026": "honda-forza-350-2026",
  "honda-forza-750-2026": "honda-forza-750-2026",
  "honda-pcx-125-2026": "honda-pcx-125-2026",
  "honda-x-adv-750-2026": "honda-x-adv-750-2026",
  "piaggio-medley-125-2026": "piaggio-medley-125-2026",
  "yamaha-nmax-125-2026": "yamaha-nmax-125-2026",
  "yamaha-xmax-125-2026": "yamaha-xmax-125-2026",
  "honda-adv125-2027": "honda-adv125-2027",
  "honda-sh125i-2026": "honda-sh125i-2026",
  "aprilia-sr-gt": "aprilia-sr-gt",
  "honda-sh-mode": "honda-sh-mode",
  "kymco-downtown-gt": "kymco-downtown-gt",
  "kymco-sky-town": "kymco-sky-town",
  "orcal-arios": "orcal-arios",
  "orcal-vorei": "orcal-vorei",
  "piaggio-liberty": "piaggio-liberty",
  "qjmotor-atr": "qjmotor-atr",
  "qjmotor-fort-n": "qjmotor-fort-n",
  "qjmotor-ltr": "qjmotor-ltr",
  "suzuki-burgman-street": "suzuki-burgman-street",
  "sym-adx": "sym-adx",
  "sym-jet-x": "sym-jet-x",
  "tvs-jupiter": "tvs-jupiter",
  "tvs-ntorq": "tvs-ntorq",
  "voge-sr1-adv": "voge-sr1-adv",
  "voge-sr1": "voge-sr1",
  "voge-sr16": "voge-sr16",
  "yamaha-rayzr": "yamaha-rayzr",
  "zontes-125-x": "zontes-125-x"
};
export function scooterNavigation(id:string): ScooterNavigationEntry | undefined {
 return Object.prototype.hasOwnProperty.call(SCOOTER_NAVIGATION,id) ? SCOOTER_NAVIGATION[id] : undefined;
}
export function scooterPreviewHref(id:string): string | undefined { return scooterNavigation(id)?.previewHref; }
export function scooterPublicHref(id:string): string | undefined {
 if(!scooterNavigation(id) || !Object.prototype.hasOwnProperty.call(PUBLIC_SLUGS,id)) return undefined;
 const slug=PUBLIC_SLUGS[id]; return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? `/fiches/${slug}` : undefined;
}
