// V17 — pont explicite vers les 27 modèles de l'article. Aucun lien public déduit.
import { scooterNavigation, scooterPreviewHref, scooterPublicHref } from './scooter-sheet-navigation';
import { scooterVisual } from './scooter-sheet-visuals';
export const ARTICLE_SCOOTER_IDS: Readonly<Record<string,string>> = {
  "Honda PCX": "honda-pcx-125-2026",
  "Honda Forza": "honda-forza-125-2026",
  "Yamaha NMAX": "yamaha-nmax-125-2026",
  "Yamaha XMAX": "yamaha-xmax-125-2026",
  "Yamaha RayZR": "yamaha-rayzr",
  "Piaggio Medley": "piaggio-medley-125-2026",
  "Aprilia SR GT": "aprilia-sr-gt",
  "Zontes 125 X": "zontes-125-x",
  "Voge SR1": "voge-sr1",
  "Voge SR16": "voge-sr16",
  "Voge SR1 ADV": "voge-sr1-adv",
  "QJMotor Fort N": "qjmotor-fort-n",
  "QJMotor ATR": "qjmotor-atr",
  "QJMotor LTR": "qjmotor-ltr",
  "SYM Jet X": "sym-jet-x",
  "SYM ADX": "sym-adx",
  "Kymco Sky Town": "kymco-sky-town",
  "Kymco Downtown GT": "kymco-downtown-gt",
  "TVS Jupiter": "tvs-jupiter",
  "TVS NTORQ": "tvs-ntorq",
  "Orcal Vorei": "orcal-vorei",
  "Orcal Arios+": "orcal-arios",
  "Honda SH125i": "honda-sh125i-2026",
  "Honda SH Mode": "honda-sh-mode",
  "Piaggio Liberty": "piaggio-liberty",
  "Honda ADV125": "honda-adv125-2027",
  "Suzuki Burgman Street": "suzuki-burgman-street"
};
const FAMILY_ALIASES: Readonly<Record<string,string>> = {
  "Honda PCX": "honda-pcx-125-2026",
  "Honda Forza": "honda-forza-125-2026",
  "Yamaha NMAX": "yamaha-nmax-125-2026",
  "Yamaha XMAX": "yamaha-xmax-125-2026",
  "Yamaha RayZR": "yamaha-rayzr",
  "Piaggio Medley": "piaggio-medley-125-2026",
  "Aprilia SR GT": "aprilia-sr-gt",
  "Zontes 125 X": "zontes-125-x",
  "Voge SR1": "voge-sr1",
  "Voge SR16": "voge-sr16",
  "Voge SR1 ADV": "voge-sr1-adv",
  "QJMotor Fort N": "qjmotor-fort-n",
  "QJMotor ATR": "qjmotor-atr",
  "QJMotor LTR": "qjmotor-ltr",
  "SYM Jet X": "sym-jet-x",
  "SYM ADX": "sym-adx",
  "Kymco Sky Town": "kymco-sky-town",
  "Kymco Downtown GT": "kymco-downtown-gt",
  "TVS Jupiter": "tvs-jupiter",
  "TVS NTORQ": "tvs-ntorq",
  "Orcal Vorei": "orcal-vorei",
  "Orcal Arios+": "orcal-arios",
  "Honda SH125i": "honda-sh125i-2026",
  "Honda SH Mode": "honda-sh-mode",
  "Piaggio Liberty": "piaggio-liberty",
  "Honda ADV125": "honda-adv125-2027",
  "Suzuki Burgman Street": "suzuki-burgman-street",
  "Honda ADV 125": "honda-adv125-2027",
  "Honda Forza 125": "honda-forza-125-2026",
  "Honda PCX 125": "honda-pcx-125-2026",
  "Piaggio Medley 125": "piaggio-medley-125-2026",
  "Yamaha NMAX 125": "yamaha-nmax-125-2026",
  "Yamaha XMAX 125": "yamaha-xmax-125-2026"
};
export function scooterIdForArticleName(name:string):string|undefined {
 return Object.prototype.hasOwnProperty.call(FAMILY_ALIASES,name)?FAMILY_ALIASES[name]:undefined;
}
// Lien de famille documentaire, jamais preuve de compatibilité ou d'identité de millésime.
export function scooterCrosslink(name:string,scope:'preview'|'public') {
 const id=scooterIdForArticleName(name); if(!id)return undefined;
 const entry=scooterNavigation(id);if(!entry)return undefined;
 if(scope==='preview' && process.env.NODE_ENV!=='development')return undefined;
 const href=scope==='preview'?scooterPreviewHref(id):scooterPublicHref(id);
 const visual=scooterVisual(id,scope);
 return {id,name:entry.name,href,visual,scope};
}
