import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';

/**
 * LABEL MOTO — brouillon local Honda SH125i millésime 2026.
 * Ne pas enregistrer dans registry.ts, Firestore ou Git de production avant validation visuelle.
 * Sources vérifiées : constructeur Honda France / Honda Europe.
 * Programme d'entretien : trame 2025 à vérifier contre le carnet européen 2026 / VIN.
 * Montants : estimations éditoriales, NON tarifs constructeur ni devis.
 */
export const sh125i2026DisplayData = {
  brand: 'Honda',
  modelName: 'Honda SH125i',
  model: 'SH125i',
  year: '2026',
  category: 'Scooter urbain 125',
  hasVariants: false,
  variants: [],
  engine: {
    type: 'Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide',
    displacement: '125 cm³',
    power: '9,6 kW (13,1 ch) à 8 250 tr/min',
    torque: '12 Nm à 6 500 tr/min',
    alimentation: 'Injection électronique PGM-FI',
    bridage: 'A1 / permis B sous conditions réglementaires',
  },
  dimensions: { wetWeight: '138 kg', seatHeight: '799 mm', tank: '7 L' },
  cycleParts: {
    frontTire: '100/80-16 50P',
    rearTire: '120/80-16 60P',
    frontBrake: 'Disque 240 mm, ABS',
    rearBrake: 'Disque 240 mm, ABS',
  },
  serviceSchedule: [], knownIssues: [], faq: [], longevityTips: [],
  introduction: "En ville, le SH125i joue une partition bien à lui. Le plancher plat rend service dès qu'on transporte un sac, la position droite permet de voir loin dans le trafic et les grandes roues de 16 pouces donnent de l'assurance sur les rues irrégulières. Pour 2026, Honda soigne surtout le quotidien avec une selle revue, des suspensions retravaillées et un écran TFT connecté. Ce n'est pas le scooter le plus protecteur sur voie rapide, mais il sait rendre les déplacements de tous les jours moins contraignants.",
};

export const sh125i2026V2: MotorcycleSheetV2 = {
  layout_version: 2,
  display_title: 'Honda SH125i (2026)',
  hero_subtitle: 'Plancher plat, roues de 16 pouces et vraie facilité au quotidien : le SH125i privilégie la ville, sans jouer au petit scooter GT.',
  license_fr: 'A1',
  license_fr_source: 'https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html',
  license_fr_verified_at: '2026-11-23',
  quick_facts: [
    { label: 'CYLINDRÉE', value: '125 cm³' },
    { label: 'CONSOMMATION', value: '2,2 L/100 km' },
    { label: 'POIDS TOUS PLEINS FAITS', value: '138 kg' },
    { label: 'HAUTEUR DE SELLE', value: '799 mm' },
    { label: 'VOLUME DU COFFRE', value: '28 L sous la selle' },
    { label: 'AUTONOMIE', value: '≈ 318 km (théorique)' },
  ],
  quick_maintenance: [
    { label: 'Première révision', value: '1 000 km', confidence: 'multiple_sources' },
    { label: 'Vidange moteur', value: 'Première à 1 000 km, puis tous les 6 000 km ou 12 mois', confidence: 'multiple_sources' },
    { label: 'Courroie CVT', value: 'Contrôle 12 000 km, remplacement 24 000 km (base entretien 2025)', confidence: 'multiple_sources' },
    { label: 'Huile moteur', value: '10W-30 JASO MB (référence millésime précédent ; contrôle carnet 2026)', confidence: 'multiple_sources' },
    { label: 'Bougie', value: 'NGK LMAR8L-9 / Honda 31917-K0R-V01', confidence: 'multiple_sources' },
    { label: 'Liquide de frein', value: 'DOT 4 ; échéance temporelle à confirmer au carnet', confidence: 'multiple_sources' },
  ],
  service_schedule_v2: [
    { km: 1000, title: 'Première révision', price_estimate: '≈ 80–130 €', price_type: 'estimate', operations: [
      { label: 'Vidange moteur initiale et contrôles de rodage prévus au carnet', source_type: 'multiple_sources' },
    ] },
    { km: 6000, title: 'Révision périodique', price_estimate: '≈ 90–140 €', price_type: 'estimate', operations: [
      { label: 'Vidange moteur et contrôles généraux / freinage', source_type: 'multiple_sources' },
    ] },
    { km: 12000, title: 'Révision intermédiaire', price_estimate: '≈ 140–220 €', price_type: 'estimate', operations: [
      { label: 'Vidange, contrôle transmission et bougie selon échéance du carnet 2026', source_type: 'multiple_sources' },
    ] },
    { km: 18000, title: 'Révision périodique', price_estimate: '≈ 100–160 €', price_type: 'estimate', operations: [
      { label: 'Vidange, contrôles et filtre à air selon échéance / usage', source_type: 'multiple_sources' },
    ] },
    { km: 24000, title: 'Grande révision', price_estimate: '≈ 250–380 €', price_type: 'estimate', operations: [
      { label: 'Vidange, transmission CVT : courroie et galets selon carnet et usure, contrôles généraux', source_type: 'multiple_sources' },
    ] },
    { km: 30000, title: 'Révision périodique', price_estimate: '≈ 90–150 €', price_type: 'estimate', operations: [
      { label: 'Vidange et contrôles prévus au plan constructeur', source_type: 'multiple_sources' },
    ] },
  ],
  budget: {
    title: 'Budget entretien sur 30 000 km',
    summary: {
      horizon_km: 30000,
      total_cost: '≈ 750–1 180 €',
      cost_per_km: '≈ 0,025–0,039 €/km',
      interval_rule: '1 000 km, puis échéances de 6 000 à 30 000 km ; à valider au carnet 2026',
      note: 'Estimation éditoriale Label Moto, pièces et main-d’œuvre comprises ; somme des six révisions listées. Ni tarif Honda ni devis. Hors carburant, assurance, pneus et autres pièces d’usure non programmées.',
    },
    note: 'Calendrier utilisé comme base 2025 : vérifier les particularités du carnet européen 2026 et du VIN avant publication. Le coût varie selon atelier, région et état du véhicule.',
  },
  maintenance_details: [
    { id: 'huile', title: 'Huile moteur', summary: 'SAE 10W-30 · JASO MB · 0,8–0,9 L à la vidange', observed_price: '10–16 €/L', rows: [
      { label: 'Spécification', value: 'SAE 10W-30 JASO MB, à contrôler dans le manuel du modèle concerné', confidence: 'multiple_sources' },
      { label: 'Quantité', value: 'Environ 0,8–0,9 L lors d’une vidange ; vérifier la jauge et la procédure Honda', confidence: 'multiple_sources' },
      { label: 'Prix TTC indicatif', value: '10–16 €/L, selon marque et conditionnement ; hors main-d’œuvre', confidence: 'multiple_sources' },
      { label: 'Périodicité', value: '1 000 km puis tous les 6 000 km ou 12 mois (base 2025, carnet 2026 prioritaire)', confidence: 'multiple_sources' },
    ] },
    { id: 'bougie', title: 'Bougie', summary: 'NGK LMAR8L-9 · Honda 31917-K0R-V01', observed_price: '9–22 €', rows: [
      { label: 'Origine Honda', value: '31917-K0R-V01', confidence: 'multiple_sources' },
      { label: 'Alternative', value: 'NGK LMAR8L-9 (code NGK 91131)', confidence: 'multiple_sources' },
      { label: 'Prix TTC indicatif', value: 'NGK 9–13 € ; boîte Honda 18–22 €', confidence: 'multiple_sources' },
      { label: 'Entretien', value: 'Échéance de 12 000 km comme base 2025 ; vérifier le programme 2026', confidence: 'multiple_sources' },
    ] },
    { id: 'air', title: 'Filtre à air', summary: 'Honda 17210-K0R-V00 · Hiflofiltro HFA1135', observed_price: '12–26 €', rows: [
      { label: 'Origine Honda', value: '17210-K0R-V00', confidence: 'multiple_sources' },
      { label: 'Alternative', value: 'Hiflofiltro HFA1135 (et non HFA1133)', confidence: 'multiple_sources' },
      { label: 'Prix TTC indicatif', value: 'Honda 22–26 € ; Hiflofiltro 12–16 €', confidence: 'multiple_sources' },
      { label: 'Entretien', value: '18 000 km comme base 2025 ; plus tôt selon poussière et manuel', confidence: 'multiple_sources' },
    ] },
    { id: 'transmission', title: 'Transmission CVT', summary: 'Courroie et galets · remplacement courroie à 24 000 km', observed_price: 'Courroie 28–60 € · galets 12–18 €', rows: [
      { label: 'Courroie OEM 2026', value: 'Honda 23100-K0R-A01 (vue éclatée SH125ADT 2026)', confidence: 'official_eu' },
      { label: 'Prix courroie TTC indicatif', value: 'Honda 45–60 € ; prix exact de 23100-K0R-A01 non vérifié', confidence: 'multiple_sources' },
      { label: 'Courroie adaptable', value: 'Bando 928 × 24,8 × 10,6 mm / 30° : 28–35 € observés, MAIS équivalence avec Honda A01 non établie ; ne pas commander sans confirmation', confidence: 'multiple_sources' },
      { label: 'Entretien courroie', value: 'Contrôle 12 000 km, remplacement 24 000 km : base 2025, manuel 2026 prioritaire', confidence: 'multiple_sources' },
      { label: 'Galets OEM', value: 'Honda 22123-K0R-V00, jeu de 6 ; environ 16–17 g rapportés, poids constructeur 2026 non confirmé', confidence: 'multiple_sources' },
      { label: 'Prix galets TTC indicatif', value: 'Jeu Honda : 12–18 €', confidence: 'multiple_sources' },
      { label: 'Alternative galets', value: 'Malossi 6611534, 15,5 g : environ 14,25 € observés. Grammage différent de l’origine ; compatibilité 2026 non établie', confidence: 'multiple_sources' },
    ] },
    { id: 'freinage', title: 'Freinage', summary: 'Plaquettes avant et arrière · ABS deux canaux', observed_price: 'AV 18–48 € · AR 16–48 €', rows: [
      { label: 'Disques', value: '240 mm avant et arrière, ABS deux canaux', confidence: 'official_fr' },
      { label: 'Plaquettes avant OEM 2026', value: 'Honda 06455-K40-F12', confidence: 'official_eu' },
      { label: 'Prix avant TTC indicatif', value: 'Honda 38–48 € ; adaptables 18–27 € (référence et compatibilité exacte à vérifier)', confidence: 'multiple_sources' },
      { label: 'Plaquettes arrière OEM 2026', value: 'Honda 06435-K0R-D01', confidence: 'official_eu' },
      { label: 'Prix arrière TTC indicatif', value: 'Honda 40–48 € ; adaptables 16–25 € (référence et compatibilité exacte à vérifier)', confidence: 'multiple_sources' },
      { label: 'Quand remplacer ?', value: 'Selon l’usure et les témoins, pas à un kilométrage fixe', confidence: 'multiple_sources' },
    ] },
    { id: 'pneus', title: 'Pneumatiques', summary: '100/80-16 avant · 120/80-16 arrière', observed_price: 'AV 48–60 € · AR 60–75 €', rows: [
      { label: 'Pneu avant', value: '100/80-16 M/C 50P minimum ; environ 48–60 € TTC hors montage', confidence: 'official_eu' },
      { label: 'Pneu arrière', value: '120/80-16 M/C 60P minimum ; environ 60–75 € TTC hors montage', confidence: 'official_eu' },
      { label: 'Référence conseillée', value: 'Michelin City Grip 2, disponible selon les dimensions / indices requis', confidence: 'multiple_sources' },
      { label: 'Autres pistes', value: 'Pirelli Angel Scooter et Dunlop ScootSmart : vérifier disponibilité et indices par dimension', confidence: 'multiple_sources' },
      { label: 'Montage', value: 'Environ 15–25 € par roue selon atelier, hors prix des pneus', confidence: 'multiple_sources' },
    ] },
    { id: 'batterie', title: 'Batterie', summary: 'Yuasa YTZ8V · Honda 31500-K35-T02', observed_price: '40–105 €', rows: [
      { label: 'Origine Honda', value: '31500-K35-T02, correspondant au type Yuasa YTZ8V dans le catalogue 2026', confidence: 'official_eu' },
      { label: 'Spécification indicative', value: '12 V · 7 Ah · batterie AGM sans entretien ; contrôler dimensions et polarité', confidence: 'multiple_sources' },
      { label: 'Alternatives', value: 'BS Battery BTZ8V et Fulbat FTZ8V : correspondance exacte à vérifier', confidence: 'multiple_sources' },
      { label: 'Prix TTC indicatif', value: 'Yuasa 80–105 € ; autres marques 40–55 €', confidence: 'multiple_sources' },
    ] },
    { id: 'frein-liquide', title: 'Liquide de frein', summary: 'DOT 4 · remplacement selon le carnet', observed_price: '8–12 €/500 ml', rows: [
      { label: 'Type', value: 'DOT 4, conforme au manuel Honda', confidence: 'multiple_sources' },
      { label: 'Prix TTC indicatif', value: '8–12 € le flacon de 500 ml', confidence: 'multiple_sources' },
      { label: 'Échéance', value: 'Selon durée et programme constructeur, indépendamment du kilométrage', confidence: 'multiple_sources' },
    ] },
    { id: 'refroidissement', title: 'Liquide de refroidissement', summary: 'Liquide compatible Honda · périodicité selon le carnet', observed_price: '10–15 €/L', rows: [
      { label: 'Spécification', value: 'Liquide prêt à l’emploi compatible avec le circuit Honda ; vérifier manuel et technologie avant achat', confidence: 'to_confirm' },
      { label: 'Prix TTC indicatif', value: '10–15 €/L', confidence: 'multiple_sources' },
      { label: 'Échéance', value: 'Selon calendrier temporel constructeur, pas seulement le kilométrage', confidence: 'to_confirm' },
    ] },
  ],
  consumables_v2: [],
  known_issues_v2: [
    { title: 'Prendre le temps de s’asseoir dessus', description: 'Avec 799 mm de hauteur de selle, ce n’est pas le 125 le plus accessible. La largeur de l’assise compte autant que la mesure : vérifie tes appuis au sol, surtout en duo ou chargé.', type: 'usage_limitation', confidence: 'official_fr' },
    { title: 'L’essayer sur tes vraies routes', description: 'Les grandes roues rassurent sur le revêtement irrégulier, mais elles n’effacent pas les gros chocs. Un essai sur ton trajet habituel en dira plus qu’un tour de pâté de maisons.', type: 'usage_limitation', confidence: 'multiple_sources' },
    { title: 'Tester le casque et la protection', description: 'Honda annonce un intégral sous la selle, mais pas tous les gabarits. Avec ton propre casque, vérifie aussi l’utilité du top-case. Si tu roules souvent vite, évalue la protection au vent.', type: 'usage_limitation', confidence: 'official_fr' },
  ],
  warranty: {
    duration: 'Jusqu’à 6 ans pour les véhicules neufs éligibles', market: 'France',
    coverage: 'Soumis aux conditions de garantie Honda France et aux conditions d’éligibilité du véhicule.',
    maintenance_requirement: 'Respecter le programme d’entretien applicable et conserver les justificatifs.',
    claim_requirement: 'Vérifier les conditions du contrat au concessionnaire avec le numéro VIN.',
    source_label: 'Honda France',
  },
  faq: [
    { question: 'Quelle autonomie pour le SH125i ?', answer: 'Environ 318 km théoriques : 7 L divisés par une consommation homologuée de 2,2 L/100 km. L’autonomie réelle varie selon circulation, charge et météo.' },
    { question: 'Le SH125i est-il adapté à la ville ?', answer: 'Son plancher plat et ses roues de 16 pouces sont particulièrement intéressants pour les trajets quotidiens et les chaussées dégradées.' },
    { question: 'Quel est le volume du coffre ?', answer: '28 litres sous la selle : Honda indique qu’un casque intégral peut y entrer, selon sa forme et sa taille. Le Smart Top Box de 35 L offre un rangement supplémentaire sur la version équipée.' },
    { question: 'Quelle périodicité pour la courroie ?', answer: 'D’après la base d’entretien 2025, contrôle à 12 000 km et remplacement à 24 000 km. Vérifie la notice de ton VIN pour les éventuelles variations.' },
  ],
  longevity_tips: [
    'Vérifier les pressions et l’état des pneus de 16 pouces régulièrement.',
    'Respecter la fréquence des vidanges, même à faible kilométrage annuel.',
    'Surveiller la transmission CVT lors des échéances prévues, surtout pour un usage urbain intensif.',
  ],
  verdict: {
    title: 'Notre avis : le SH125i se juge mieux en ville que sur une fiche technique',
    text: 'Ce qui plaît sur le SH125i, c’est la facilité avec laquelle on enchaîne les trajets. On monte dessus sans y penser, on profite du plancher plat pour un sac ou quelques courses, et la position droite aide à anticiper ce qui se passe devant. Son moteur eSP+ n’a rien d’explosif, mais il répond comme il faut aux feux et aux relances. Les roues de 16 pouces apportent une stabilité appréciable sur le bitume irrégulier, sans le rendre lourd à manœuvrer. Honda a revu la selle et les suspensions pour 2026 : de quoi améliorer le confort sur les petites imperfections, même si les trous marqués se sentent encore. Le revers de cette formule, c’est une selle assez haute et peu de protection contre le vent. Sur les grands axes quotidiens, un Forza sera plus reposant. Le SH reste surtout un très bon compagnon pour ceux qui passent leur journée à traverser la ville, pas à la contourner par l’autoroute.',
    strengths: ['Plancher plat et position droite : de vrais atouts dans les trajets urbains', 'Roues de 16 pouces rassurantes et moteur agréable aux relances', 'Rangement sous la selle, complété par le top-case de la version équipée'],
    weaknesses: ['Selle de 799 mm : les appuis au sol méritent un essai', 'Protection limitée sur les trajets rapides ; gros chocs toujours perceptibles'],
  },
  conclusion: "Nous conseillerions le SH125i à quelqu'un qui roule presque tous les jours en ville, multiplie les arrêts et veut un scooter pratique sans sacrifier le plaisir de conduite. Son plancher plat et ses grandes roues font davantage la différence dans ce contexte que quelques dixièmes de seconde au démarrage. Face au PCX 125, le SH séduit si tu préfères une position plus droite et un comportement rassurant sur les chaussées irrégulières ; le PCX garde l'avantage pour une selle plus basse et un budget plus contenu. En revanche, si une grande partie de tes kilomètres se fait sur voie rapide, le Forza 125 nous paraît plus adapté grâce à sa meilleure protection. Notre conseil avant de choisir : essaie le SH sur une portion de ton trajet habituel, puis vérifie tes appuis au sol et si ton casque rentre réellement dans le coffre.",
  data_quality: {
    market: 'France', model_year: '2026', manufacturer_fr_verified: true,
    european_manual_verified: false, technical_documentation_verified: true,
    consumables_verified: false, recall_checked: false,
    pricing_type: 'estimate', last_verified: '23/11/2026',
    sources: [
      { label: 'Honda France — SH125i, caractéristiques et prix', type: 'official_fr', market: 'France', model_year: '2026', url: 'https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html' },
      { label: 'Honda France — SH125i, présentation et coffre', type: 'official_fr', market: 'France', model_year: '2026', url: 'https://moto.honda.fr/motorcycles/range/scooter/sh125i/overview.html' },
      { label: 'Honda Europe — présentation millésime 2026', type: 'official_eu', market: 'Europe', model_year: '2026', url: 'https://hondanews.eu/eu/lt/motorcycles/media/pressreleases/555000/26ym-honda-sh125i' },
      { label: 'Honda — manuel SH125 / SH150 2026, point de contrôle', type: 'official_eu', market: 'Europe', model_year: '2026', url: 'https://www.hondamotopub.com/model/HMED/K0R261', note: 'Document identifié mais tableau de maintenance non directement vérifié.' },
      { label: 'moto.care — calendrier SH125i 2025 utilisé comme base', type: 'multiple_sources', model_year: '2025', url: 'https://moto.care/maintenance/honda/sh125i/2025', note: 'Base indicative pour 2026 sous réserve de confirmation constructeur.' },
      { label: 'Pièces Honda Moto — SH125ADT 2026 courroie', type: 'technical_documentation', market: 'France', model_year: '2026', url: 'https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535690-cote-mene/' },
      { label: 'OEM Bike Parts — freins avant SH125ADT 2026', type: 'technical_documentation', model_year: '2026', url: 'https://oem-bike-parts.fr/fr/parts/honda/125cc-349cc/sh-125/sh-125-sh125adt-2026/f-18-front-brake-caliper' },
      { label: 'OEM Bike Parts — freins arrière SH125ADT 2026', type: 'technical_documentation', model_year: '2026', url: 'https://oem-bike-parts.com/fr/parts/honda/125cc-349cc/sh-125/sh-125-sh125adt-2026/f-21-rear-brake-caliper' },
      { label: 'Pièces Honda Moto — batterie SH125ADT 2026', type: 'technical_documentation', model_year: '2026', url: 'https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535726-batterie/' },
      { label: 'MotoPa — catalogue pièces SH125i 2020–2025', type: 'technical_documentation', model_year: '2025', url: 'https://www.motopa.com/fr/collections/honda-sh125i-k0r-2020-2025-parts', note: 'Ne confirme pas la compatibilité 2026.' },
    ],
  },
};
