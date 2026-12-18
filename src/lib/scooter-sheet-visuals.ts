// V16 — Fichiers réels vérifiés, réservés à la prévisualisation. Publication non autorisée.
import { scooterNavigation } from './scooter-sheet-navigation';
export interface ScooterVisual {
 modelId:string; variantLabel:string; alt:string; width:number; height:number;
 webp:string; webm?:string; mp4?:string; publicApproved:boolean;
}
const APPROVED_VISUALS: Readonly<Record<string,ScooterVisual>> = {
  "suzuki-burgman-street": {modelId:"suzuki-burgman-street",variantLabel:"Suzuki Burgman Street 125EX — illustration du comparatif, millésime à confirmer",alt:"Suzuki Burgman Street 125EX — illustration au crayon",width:768,height:512,publicApproved:false,webp:"/dev/scooters-31-preview/media/suzuki-burgman-street/poster.webp",webm:"/dev/scooters-31-preview/media/suzuki-burgman-street/animation.webm"},
  "honda-forza-125-2026": {
    "modelId": "honda-forza-125-2026",
    "variantLabel": "Honda Forza 125 — illustration de la version archivée",
    "alt": "Honda Forza 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-forza-125-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-forza-125-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-forza-125-2026/animation.mp4"
  },
  "yamaha-xmax-125-2026": {
    "modelId": "yamaha-xmax-125-2026",
    "variantLabel": "Yamaha XMAX 125 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Yamaha XMAX 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/yamaha-xmax-125-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/yamaha-xmax-125-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/yamaha-xmax-125-2026/animation.mp4"
  },
  "honda-pcx-125-2026": {
    "modelId": "honda-pcx-125-2026",
    "variantLabel": "Honda PCX 125 DX — finition représentée",
    "alt": "Honda PCX 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-pcx-125-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-pcx-125-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-pcx-125-2026/animation.mp4"
  },
  "yamaha-nmax-125-2026": {
    "modelId": "yamaha-nmax-125-2026",
    "variantLabel": "Yamaha NMAX 125 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Yamaha NMAX 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/yamaha-nmax-125-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/yamaha-nmax-125-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/yamaha-nmax-125-2026/animation.mp4"
  },
  "piaggio-medley-125-2026": {
    "modelId": "piaggio-medley-125-2026",
    "variantLabel": "Piaggio Medley 125 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Piaggio Medley 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/piaggio-medley-125-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/piaggio-medley-125-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/piaggio-medley-125-2026/animation.mp4"
  },
  "honda-adv125-2027": {
    "modelId": "honda-adv125-2027",
    "variantLabel": "Honda ADV 125 — contrôle de l’artefact avant publication",
    "alt": "Honda ADV 125 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-adv125-2027/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-adv125-2027/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-adv125-2027/animation.mp4"
  },
  "zontes-125-x": {
    "modelId": "zontes-125-x",
    "variantLabel": "Zontes 125 X — V2, traces de détourage à vérifier",
    "alt": "Zontes 125 X — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/zontes-125-x/poster.webp",
    "webm": "/dev/scooters-31-preview/media/zontes-125-x/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/zontes-125-x/animation.mp4"
  },
  "voge-sr1": {
    "modelId": "voge-sr1",
    "variantLabel": "Voge SR1 — export de reprise, rotation et détourage à vérifier",
    "alt": "Voge SR1 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/voge-sr1/poster.webp",
    "webm": "/dev/scooters-31-preview/media/voge-sr1/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/voge-sr1/animation.mp4"
  },
  "voge-sr16": {
    "modelId": "voge-sr16",
    "variantLabel": "Voge SR16 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Voge SR16 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/voge-sr16/poster.webp",
    "webm": "/dev/scooters-31-preview/media/voge-sr16/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/voge-sr16/animation.mp4"
  },
  "voge-sr1-adv": {
    "modelId": "voge-sr1-adv",
    "variantLabel": "Voge SR1 ADV — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Voge SR1 ADV — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/voge-sr1-adv/poster.webp",
    "webm": "/dev/scooters-31-preview/media/voge-sr1-adv/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/voge-sr1-adv/animation.mp4"
  },
  "qjmotor-fort-n": {
    "modelId": "qjmotor-fort-n",
    "variantLabel": "QJMotor Fort N — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "QJMotor Fort N — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/qjmotor-fort-n/poster.webp",
    "webm": "/dev/scooters-31-preview/media/qjmotor-fort-n/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/qjmotor-fort-n/animation.mp4"
  },
  "qjmotor-atr": {
    "modelId": "qjmotor-atr",
    "variantLabel": "QJMotor ATR — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "QJMotor ATR — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/qjmotor-atr/poster.webp",
    "webm": "/dev/scooters-31-preview/media/qjmotor-atr/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/qjmotor-atr/animation.mp4"
  },
  "qjmotor-ltr": {
    "modelId": "qjmotor-ltr",
    "variantLabel": "QJMotor LTR — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "QJMotor LTR — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/qjmotor-ltr/poster.webp",
    "webm": "/dev/scooters-31-preview/media/qjmotor-ltr/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/qjmotor-ltr/animation.mp4"
  },
  "sym-jet-x": {
    "modelId": "sym-jet-x",
    "variantLabel": "SYM Jet X — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "SYM Jet X — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/sym-jet-x/poster.webp",
    "webm": "/dev/scooters-31-preview/media/sym-jet-x/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/sym-jet-x/animation.mp4"
  },
  "sym-adx": {
    "modelId": "sym-adx",
    "variantLabel": "SYM ADX — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "SYM ADX — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/sym-adx/poster.webp",
    "webm": "/dev/scooters-31-preview/media/sym-adx/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/sym-adx/animation.mp4"
  },
  "kymco-sky-town": {
    "modelId": "kymco-sky-town",
    "variantLabel": "Kymco Sky Town — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Kymco Sky Town — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/kymco-sky-town/poster.webp",
    "webm": "/dev/scooters-31-preview/media/kymco-sky-town/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/kymco-sky-town/animation.mp4"
  },
  "kymco-downtown-gt": {
    "modelId": "kymco-downtown-gt",
    "variantLabel": "Kymco Downtown GT — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Kymco Downtown GT — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/kymco-downtown-gt/poster.webp",
    "webm": "/dev/scooters-31-preview/media/kymco-downtown-gt/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/kymco-downtown-gt/animation.mp4"
  },
  "tvs-jupiter": {
    "modelId": "tvs-jupiter",
    "variantLabel": "TVS Jupiter — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "TVS Jupiter — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/tvs-jupiter/poster.webp",
    "webm": "/dev/scooters-31-preview/media/tvs-jupiter/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/tvs-jupiter/animation.mp4"
  },
  "tvs-ntorq": {
    "modelId": "tvs-ntorq",
    "variantLabel": "TVS NTORQ — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "TVS NTORQ — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/tvs-ntorq/poster.webp",
    "webm": "/dev/scooters-31-preview/media/tvs-ntorq/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/tvs-ntorq/animation.mp4"
  },
  "orcal-vorei": {
    "modelId": "orcal-vorei",
    "variantLabel": "Orcal Vorei — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Orcal Vorei — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/orcal-vorei/poster.webp",
    "webm": "/dev/scooters-31-preview/media/orcal-vorei/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/orcal-vorei/animation.mp4"
  },
  "orcal-arios": {
    "modelId": "orcal-arios",
    "variantLabel": "Orcal Arios+ — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Orcal Arios+ — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/orcal-arios/poster.webp",
    "webm": "/dev/scooters-31-preview/media/orcal-arios/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/orcal-arios/animation.mp4"
  },
  "honda-sh125i-2026": {
    "modelId": "honda-sh125i-2026",
    "variantLabel": "Honda SH125i — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda SH125i — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-sh125i-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-sh125i-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-sh125i-2026/animation.mp4"
  },
  "honda-sh-mode": {
    "modelId": "honda-sh-mode",
    "variantLabel": "Honda SH Mode — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda SH Mode — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-sh-mode/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-sh-mode/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-sh-mode/animation.mp4"
  },
  "piaggio-liberty": {
    "modelId": "piaggio-liberty",
    "variantLabel": "Piaggio Liberty S 125 — finition représentée",
    "alt": "Piaggio Liberty — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/piaggio-liberty/poster.webp",
    "webm": "/dev/scooters-31-preview/media/piaggio-liberty/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/piaggio-liberty/animation.mp4"
  },
  "yamaha-rayzr": {
    "modelId": "yamaha-rayzr",
    "variantLabel": "Yamaha RayZR — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Yamaha RayZR — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/yamaha-rayzr/poster.webp",
    "webm": "/dev/scooters-31-preview/media/yamaha-rayzr/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/yamaha-rayzr/animation.mp4"
  },
  "aprilia-sr-gt": {
    "modelId": "aprilia-sr-gt",
    "variantLabel": "Aprilia SR GT — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Aprilia SR GT — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/aprilia-sr-gt/poster.webp",
    "webm": "/dev/scooters-31-preview/media/aprilia-sr-gt/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/aprilia-sr-gt/animation.mp4"
  },
  "honda-x-adv-750-2026": {
    "modelId": "honda-x-adv-750-2026",
    "variantLabel": "Honda X-ADV 750 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda X-ADV 750 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-x-adv-750-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-x-adv-750-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-x-adv-750-2026/animation.mp4"
  },
  "honda-forza-750-2026": {
    "modelId": "honda-forza-750-2026",
    "variantLabel": "Honda Forza 750 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda Forza 750 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-forza-750-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-forza-750-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-forza-750-2026/animation.mp4"
  },
  "honda-adv350-2026": {
    "modelId": "honda-adv350-2026",
    "variantLabel": "Honda ADV 350 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda ADV 350 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-adv350-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-adv350-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-adv350-2026/animation.mp4"
  },
  "honda-forza-350-2026": {
    "modelId": "honda-forza-350-2026",
    "variantLabel": "Honda Forza 350 — version illustrée dans l’archive (millésime à confirmer)",
    "alt": "Honda Forza 350 — illustration au crayon, trois vues",
    "width": 768,
    "height": 512,
    "publicApproved": false,
    "webp": "/dev/scooters-31-preview/media/honda-forza-350-2026/poster.webp",
    "webm": "/dev/scooters-31-preview/media/honda-forza-350-2026/animation.webm",
    "mp4": "/dev/scooters-31-preview/media/honda-forza-350-2026/animation.mp4"
  }
};
export function scooterVisual(id:string,scope:'preview'|'public'): ScooterVisual | undefined {
 if(!scooterNavigation(id) || !Object.prototype.hasOwnProperty.call(APPROVED_VISUALS,id)) return undefined;
 const a=APPROVED_VISUALS[id];
 const validPath=(p:string,ext:string)=>p.startsWith('/dev/scooters-31-preview/media/') && /^\/dev\/scooters-31-preview\/media\/[a-z0-9_/-]+\.[a-z0-9]+$/.test(p) && p.endsWith('.'+ext) && !p.includes('//');
 if(a.modelId!==id || !a.variantLabel.trim() || !a.alt.trim() || !Number.isInteger(a.width) || !Number.isInteger(a.height) || a.width<=0 || a.height<=0 || !validPath(a.webp,'webp')) return undefined;
 if(scope==='public') {
  // Les médias validés sont statiques ; le statut de la fiche reste contrôlé par la route publique.
  const base=`/scooter-fiches-v31/${id}/`;
  return {...a,publicApproved:true,webp:base+'poster.webp',webm:base+'animation.webm',mp4:a.mp4?base+'animation.mp4':undefined};
 }
 if(process.env.NODE_ENV!=='development') return undefined;
 if(id==='suzuki-burgman-street') return {...a,webp:'/scooter-fiches-v31/suzuki-burgman-street/poster.webp',webm:'/scooter-fiches-v31/suzuki-burgman-street/animation.webm'};
 return {...a,webm:a.webm&&validPath(a.webm,'webm')?a.webm:undefined,mp4:a.mp4&&validPath(a.mp4,'mp4')?a.mp4:undefined};
}
