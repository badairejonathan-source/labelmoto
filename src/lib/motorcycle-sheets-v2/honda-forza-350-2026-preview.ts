import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
/** LABEL MOTO — fiche honda-forza-350-2026 en prévisualisation locale uniquement. Aucune publication.
 * Données constructeur 2026 ; entretien 2025 à confronter au carnet 2026.
 * Tarifs des consommables observés ; jamais des devis de révision.
 */
export const forza3502026DisplayData = {
 brand: 'Honda', modelName: "Honda Forza 350", model: "Forza 350", year: '2026',
 category: "Scooter GT 350", hasVariants: false, variants: [],
 engine: { type: 'Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide',
  displacement: '330 cm³', power: '21,5 kW (29 ch) à 7 500 tr/min',
  torque: '31,5 Nm à 5 250 tr/min', alimentation: 'Injection PGM-FI',
  boreStroke: '77 × 70,8 mm', transmission: 'Variateur V-Matic CVT',
  bridage: 'Permis A2' },
 dimensions: { wetWeight: "186 kg (base)", seatHeight: "780 mm", tank: '11,7 L',
  storage: "2 casques intégraux* · litres non confirmés" },
 cycleParts: { frontTire: "120/70-15", rearTire: "140/70-14",
  frontSuspension: "Fourche télescopique conventionnelle 33 mm", frontBrake: 'Disque avant, ABS',rearBrake: 'Disque arrière, ABS' },
 officialEquipment: { windshield: "Bulle électrique, réglage de 180 mm", display: 'TFT couleur 5 pouces',
  connectivity: 'Honda RoadSync', smartKey: true, hstc: true, usb: 'USB-C',
  battery: "12 V · 9,1 Ah" },
 serviceSchedule: [], knownIssues: [], faq: [], longevityTips: [],
 introduction: "Le Forza 350 privilégie le confort et la protection sur les trajets quotidiens comme sur les longues distances. Son moteur de 330 cm³ permet d’alterner ville et voies rapides sans difficulté.",
};

export const forza3502026Recommendation = {
  "usage": "À privilégier si tu enchaînes les voies rapides, les trajets exposés au vent ou les déplacements en duo. Sa protection et sa position reposante sont de vrais atouts pour rouler toute l’année.",
  "alternative": {
    "modelId": "honda-adv350-2026",
    "name": "Honda ADV 350",
    "label": "Autre utilisation",
    "title": "Pour les petites routes et chaussées dégradées",
    "reason": "Même moteur, mais un train avant plus tolérant sur mauvais revêtement et une position plus haute. À choisir si le plaisir sur les routes secondaires prime sur la protection au vent."
  },
  "advice": "Essaie la bulle à vitesse stabilisée, puis passe sur une route irrégulière. Vérifie aussi que tes casques entrent sous la selle."
};

export const forza3502026V2 = {
 layout_version: 2, display_title: "Honda Forza 350 (2026)",
 hero_subtitle: "Le Forza 350 privilégie le confort et la protection sur les trajets quotidiens comme sur les longues distances. Son moteur de 330 cm³ permet d’alterner ville et voies rapides sans difficulté.",
 license_fr: 'A2', license_fr_source: "https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html", license_fr_verified_at: '2026-11-23',
 quick_facts: [
  {label:'CYLINDRÉE',value:'330 cm³'},
  {label:'CONSOMMATION',value:"3,4 L/100 km"},
  {label:'POIDS TOUS PLEINS FAITS',value:"186 kg (base)"},
  {label:'HAUTEUR DE SELLE',value:"780 mm"},
  {label:'VOLUME DU COFFRE',value:"2 casques intégraux* · litres non confirmés"},
  {label:'AUTONOMIE',value:"≈ 344 km (théorique)"},
 ],
 quick_maintenance: [
  {label:'Vidange moteur', value:'1 000 km puis tous les 6 000 km, base manuel ADV350 2025',confidence:'official_eu'},
  {label:'Courroie CVT', value:'24 000 km, base programme 2025',confidence:'official_eu'},
  {label:'Tarifs atelier constatés',value:'85 € vidange · 199 € entretien · 399 € formule complète (atelier indépendant ; attribution aux km indicative)',confidence:'observed'},
 ],
 service_schedule_v2: [
    { km: 1000, title: "Première révision", price_estimate: "≈ 85 €", price_type: "estimate", operations: [{label: "Vidange initiale et contrôles de sécurité / rodage", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
    { km: 6000, title: "Entretien périodique", price_estimate: "≈ 85 €", price_type: "estimate", operations: [{label: "Vidange moteur et contrôles périodiques", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
    { km: 12000, title: "Entretien constructeur", price_estimate: "≈ 199 €", price_type: "estimate", operations: [{label: "Vidange, bougie et contrôles selon carnet 2025", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
    { km: 18000, title: "Vidange intermédiaire", price_estimate: "≈ 85 €", price_type: "estimate", operations: [{label: "Vidange et contrôles d’usage", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
    { km: 24000, title: "Grande révision CVT", price_estimate: "≈ 399 €", price_type: "estimate", operations: [{label: "Courroie CVT, filtre à air et contrôle des soupapes ; galets selon usure et carnet", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
    { km: 30000, title: "Entretien périodique", price_estimate: "≈ 85 €", price_type: "estimate", operations: [{label: "Vidange moteur et contrôles", source_type: 'official_eu'}], note: "Échéances issues de la génération 2025, contrôles à confirmer au carnet 2026. Tarifs atelier sur devis." },
 ],
 budget: {
    title: 'Budget entretien sur 30 000 km',
    summary: {
      horizon_km: 30000,
      total_cost: '≈ 938 €',
      cost_per_km: '≈ 0,031 €/km',
      interval_rule: '1 000, 6 000, 12 000, 18 000, 24 000 et 30 000 km ; base de calendrier 2025 à confronter au carnet 2026',
      note: 'Simulation : 4 vidanges à 85 € + 1 entretien à 199 € + 1 révision CVT à 399 €. Forfaits publiés par La Maison du Scooter (Levallois-Perret), non liés officiellement à ces kilométrages. Hors pneus, batterie, plaquettes, opérations supplémentaires et entretiens liés au temps.',
    },
    note: 'Scénario éditorial Label Moto, non un devis Honda : demander à l’atelier le contenu précis de chaque intervention et vérifier le carnet du millésime 2026.',
  },
 maintenance_details: [
    { id: "huile", title: "Huile moteur", summary: "SAE 10W-30 · env. 1,3 L vidange / 1,5 L avec filtre", observed_price: "2 L à 19,08 € (offre relevée)", rows: [
      { label: "Grade", value: "SAE 10W-30 selon les prescriptions Honda 2025", confidence: "official_eu" },
      { label: "Vidange", value: "1 000 km puis 6 000 km / 12 mois, base 2025", confidence: "official_eu" },
      { label: "Quantité", value: "Environ 1,3 L à la vidange simple ; 1,5 L avec filtre ; 1,8 L après démontage (base notice ADV350 2025)", confidence: "official_eu" },
    ] },
    { id: "filtre-huile", title: "Filtre à huile", summary: "Honda 15410-MFJ-D02 · compatibilité exacte à comparer", observed_price: "16,86 € (OEM, relevé)", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Honda 15410-MFJ-D02 · prix Honda relevé : 16,86 €", confidence: "technical_documentation" },
      { label: "Référence connue", value: "Honda 15410-MFJ-D02 identifiée sur ADV350 ; vérifier l’équivalence sur Forza 2026", confidence: "technical_documentation" },
      { label: "Intervalles", value: "Se reporter au tableau constructeur / VIN ; ne pas changer le filtre systématiquement à chaque vidange sans prescription", confidence: "official_eu" },
    ] },
    { id: "bougie", title: "Bougie d’allumage", summary: "NGK LMAR8L-9 (référence du pack Forza 350)", observed_price: "19,34 € (OEM, relevé)", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Honda 31917-K0R-V01 · bougie NGK LMAR8L-9 · 19,34 € relevés", confidence: "technical_documentation" },
      { label: "Référence", value: "NGK LMAR8L-9 dans un kit Forza 350 ; correspondance OEM ADV350 à vérifier", confidence: "observed" },
      { label: "Entretien", value: "12 000 km comme base commune 2025 ; vérifier la notice du modèle", confidence: "official_eu" },
    ] },
    { id: "air", title: "Filtre à air", summary: "Honda 17210-K1B-D00 · commun aux deux 350", observed_price: "26,14–65,10 € (OEM, selon vendeur)", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Honda 17210-K1B-D00 · 26,14–65,10 € selon catalogue OEM", confidence: "technical_documentation" },
      { label: "OEM", value: "Honda 17210-K1B-D00 confirmé par catalogues sur les deux modèles 2026", confidence: "technical_documentation" },
      { label: "Adaptable", value: "Hiflofiltro HFA1305 ; vérifier couverture millésime 2026", confidence: "technical_documentation" },
      { label: "Entretien", value: "24 000 km selon programme 2025, plus tôt en environnement poussiéreux", confidence: "official_eu" },
    ] },
    { id: "courroie", title: "Courroie CVT", summary: "Honda 23100-K1B-T02 · commune aux deux 350", observed_price: "90,00 € (OEM, relevé)", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Honda 23100-K1B-T02 · 90,00 € relevés en OEM", confidence: "technical_documentation" },
      { label: "OEM", value: "Honda 23100-K1B-T02, catalogues ADV350 et Forza 350", confidence: "technical_documentation" },
      { label: "Entretien", value: "Remplacement vers 24 000 km, base programme Honda 2025", confidence: "official_eu" },
    ] },
    { id: "galets", title: "Galets de variateur", summary: "Jeu de galets · dimensions et OEM à confirmer", observed_price: "67,88 € (OEM, relevé)", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Honda 22123-K1B-T00 · 67,88 € relevés pour le jeu", confidence: "technical_documentation" },
      { label: "Tarif", value: "Honda 22123-K1B-T00 : 67,88 € relevés sur microfiche 2026 ; vérifier le lot et le grammage", confidence: "observed" },
      { label: "Compatibilité", value: "Ne pas attribuer ce prix et le grammage au modèle ADV sans vue éclatée", confidence: "to_confirm" },
    ] },
    { id: "freinage", title: "Freinage", summary: "Plaquettes avant et arrière · références à confirmer", observed_price: "AV 47,51 €", rows: [
      { label: "OEM Honda 2026 · tarif relevé", value: "Plaquettes avant Honda 06455-K40-F12 · 47,51 €", confidence: "technical_documentation" },
      { label: "Avant / arrière", value: "Avant et arrière distincts ; jeu arrière 06435-K40-F11 documenté par deux catalogues 2026, vérifier le VIN", confidence: "to_confirm" },
      { label: "Liquide", value: "DOT 4 selon les spécifications du carnet, remplacement sur base temporelle 2 ans", confidence: "official_eu" },
    ] },
    { id: "pneus", title: "Pneumatiques", summary: "120/70-15 AV · 140/70-14 AR", observed_price: "AV 60–69 € · AR 65–81 € · train 125–150 € (hors montage)", rows: [
      { label: "Dimensions constructeur", value: "Avant 120/70-15 56P · arrière 140/70-14 68P, tubeless (TL) ; indices de remplacement au moins équivalents", confidence: "official_fr" },
      { label: "Michelin City Grip 2 · 125,15 € le train", value: "AV 120/70-15 56S : 60,20 € · AR 140/70-14 68S : 64,95 € · prix relevés chez Dafy Moto, hors pose", confidence: "observed" },
      { label: "Pirelli Angel Scooter · 127,88 € le train", value: "AV 120/70-15 56S : 61,39 € · AR 140/70-14 68S : 66,49 € · prix relevés chez CentralePneus, hors pose", confidence: "observed" },
      { label: "Dunlop ScootSmart 2 · 149,45 € le train", value: "AV 120/70-15 56P : 68,71 € · AR 140/70-14 68S : 80,74 € · prix relevés chez AllPneus, hors pose", confidence: "observed" },
      { label: "Montage", value: "Prix indicatifs TTC des pneus seuls, hors montage, valves et équilibrage. Vérifier les indices homologués avant achat.", confidence: "observed" },
    ] },
    { id: "batterie", title: "Batterie", summary: "12 V · 9,1 Ah (fiche Honda)", observed_price: "42–118 € (alternatives)", rows: [
      { label: "Référence Honda", value: "Honda 31500-MJE-DB3 (famille YTZ10) ; relevée sur ADV350 2026. Sur Forza 350 2026, confirmation OEM par code modèle/VIN conseillée.", confidence: "technical_documentation" },
      { label: "Fulbat FTZ10S · 41,50 €", value: "Batterie scellée SLA 12 V · alternative économique, prix La Bécanerie ; confirmer format, bornes et compatibilité du scooter", confidence: "observed" },
      { label: "BS Battery BTZ10S · 72,80 €", value: "Batterie scellée SLA 12 V · prix La Bécanerie ; confirmer dimensions et polarité", confidence: "observed" },
      { label: "Yuasa YTZ10S · 118,00 €", value: "Batterie AGM 12 V · prix La Bécanerie ; ne pas confondre ce prix avec le tarif d'une pièce Honda OEM", confidence: "observed" },
      { label: "Avant achat", value: "Vérifier les cotes, la polarité, la technologie, le code exact (YTZ10/YTZ10S) et l'aptitude au système Idling Stop.", confidence: "technical_documentation" },
    ] },
    { id: "refroidissement", title: "Liquide de refroidissement", summary: "Remplacement temporel selon carnet", rows: [
      { label: "Entretien", value: "Tous les 3 ans, base manuel ADV350 2025", confidence: "official_eu" },
      { label: "Prix", value: "Non renseigné pour un produit de spécification vérifiée", confidence: "to_confirm" },
    ] },
 ],
 consumables_v2: [], // aucun tableau redondant « Références & prix observés »
 known_issues_v2: [
  {title:"Protection de la bulle",description:"Essayer le Forza à vitesse stabilisée : selon sa taille, les turbulences peuvent changer sensiblement.",type:'usage_limitation',confidence:'observed'},
  {title:"Confort des suspensions",description:"Faire un passage sur une route irrégulière pour juger les réactions sur les chocs.",type:'usage_limitation',confidence:'observed'},
  {title:"Freinage et reprises",description:"Tester le freinage progressif et les relances sur voie rapide, sans attendre la réponse d’un maxi-scooter plus puissant.",type:'usage_limitation',confidence:'observed'},
  {title:"Coffre et casques",description:"Vérifier que ses propres casques entrent réellement sous la selle, même si Honda annonce deux places.",type:'usage_limitation',confidence:'observed'},
 ],
 warranty: {duration:'Selon les conditions Honda France du véhicule neuf',market:'France', coverage:'Conditions de garantie constructeur applicables au véhicule livré',maintenance_requirement:'Respecter le carnet constructeur et conserver les factures',source_label:'Honda France'},
 faq: [
  {question:'Quelle est la capacité du coffre ?',answer:"2 casques intégraux* · litres non confirmés ; les casques doivent être essayés dans le coffre."},
  {question:'Quel est le coût d’entretien ?',answer:'Des formules d’atelier à 85 €, 199 € et 399 € ont été relevées mais pas associées à des kilomètres précis : demander un devis pour chaque échéance.'},
  {question:'Quelle est la fréquence de remplacement de la courroie ?',answer:'La documentation ADV350 2025 indique une grande échéance autour de 24 000 km : à vérifier avec le carnet 2026 et son VIN.'},
  {question:'Quelle est l’autonomie théorique ?',answer:"≈ 344 km à partir du réservoir 11,7 L et de la consommation homologuée ; le résultat varie sur route."},
 ],
 longevity_tips:['Surveiller les pneus et les plaquettes en usage urbain régulier.','Respecter les vidanges même à faible kilométrage annuel.','Prévoir l’entretien de la transmission CVT aux échéances constructeur.'],
 verdict: {"title": "Notre avis : un GT qui prend tout son sens sur la durée", "text": "Le Forza 350 se révèle surtout quand les kilomètres s’accumulent. Sa selle large, sa position détendue et sa bulle électrique permettent d’adapter le confort au trajet. Le moteur répond avec douceur et dispose d’assez de réserve pour s’insérer sur voie rapide, même si les dépassements à vitesse élevée demandent de l’anticipation. Les essais soulignent un freinage correct au quotidien, moins convaincant à rythme soutenu, et un amortissement perfectible sur chaussée dégradée.", "strengths": ["Bulle électrique : protection modulable, visibilité en ville", "Selle large et position détendue, pieds vers l’avant", "Moteur souple et reprises adaptées aux voies rapides", "Rangement pour deux casques selon leur forme"], "weaknesses": ["Suspensions moins à l’aise sur chaussée dégradée", "Dépassements à haute vitesse à anticiper", "Freinage moins convaincant à rythme soutenu"]},
 conclusion: forza3502026Recommendation.usage + " " + forza3502026Recommendation.alternative.name + " : " + forza3502026Recommendation.alternative.reason + " " + forza3502026Recommendation.advice,
 data_quality: { market:'France', model_year:'2026', manufacturer_fr_verified:true,european_manual_verified:false,technical_documentation_verified:true,consumables_verified:false,recall_checked:false,last_verified:'23/11/2026', sources:[
  {label:'Honda France · caractéristiques 2026',type:'official_fr',market:'France',model_year:'2026',url:"https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html"},
  {label:'Honda · manuel ADV350 2025, base entretien des deux 350 à valider',type:'official_eu',model_year:'2025',url:"https://2rom-prd-data.hondamotopub.com/om/HMEE/ADV350A/2025/ADV350A_32K2LA10_eng_WEB.pdf"},
  {label:'Catalogue OEM Honda · filtre à air',type:'technical_documentation',model_year:'2026',url:'https://www.pieces-honda-moto.com/adv350a-MAT-PEARL-COOL-WHITE-NHB44-2026/adv350at/528996-filtre-a-air/'},
  {label:'Hiflofiltro · HFA1305 (couverture 2026 à contrôler)',type:'technical_documentation',url:"https://www.hiflofiltro.com/catalogue/filter/HFA1305"},
  {label:'Forza125shop · kit révision Forza 350',type:'observed',url:'https://www.forza125shop.com/fr/entretien/377-pack-entretien-2400048000km-350.html'},
  {label:'La Maison du Scooter · forfaits atelier observés',type:'observed',url:'https://lamaisonduscooter.fr/forfait-revision-forza-350/'},
 ]},
} as MotorcycleSheetV2;
