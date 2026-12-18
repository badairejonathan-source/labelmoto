import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';

/**
 * LABEL MOTO — Honda ADV125 2027 — prévisualisation, NON PUBLIÉE.
 * Fiche de précommercialisation : données Honda confirmées ; entretien seulement
 * par analogie avec PCX 125, aucune référence OEM ADV125 ni tarif de révision inventé.
 * Image : détourage de la photographie ADV125 rouge fournie par l'utilisateur.
 */
export const adv1252027DisplayData = {
  brand: 'Honda',
  modelName: 'Honda ADV125', model: 'ADV125', year: '2027',
  category: 'Scooter aventure urbain 125',
  hasVariants: false, variants: [],
  engine: {
    type: 'Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide',
    displacement: '125 cm³',
    power: '9,2 kW (12,5 ch) à 8 750 tr/min',
    torque: '11,7 Nm à 6 500 tr/min',
    alimentation: 'Injection électronique PGM-FI',
    boreStroke: '53,5 × 55,5 mm', compression: '11,5:1',
    oilCapacity: '0,9 L (capacité annoncée, pas quantité par vidange)',
    consumption: '2,1 L/100 km (WMTC)', co2: '49 g/km (WMTC)',
    starting: 'Électrique avec Idling Stop',
    bridage: 'Permis A1 · permis B français sous conditions',
  },
  dimensions: { wetWeight: '133 kg', seatHeight: '780 mm', tank: '8,1 L',
    overallLength: '1 950 mm', overallWidth: '763 mm', wheelbase: '1 324 mm',
    groundClearance: '165 mm', steeringAngle: '26,5°', trail: '85 mm',
    turningRadius: '2 m', totalStorage: '31 L (29 L sous la selle + 2 L boîte à gants)' },
  cycleParts: {
    frontTire: '110/80-14', rearTire: '130/70-13',
    frontBrake: 'Disque 240 mm · ABS avant',
    rearBrake: 'Disque 220 mm',
    frontSuspension: 'Fourche télescopique Showa 31 mm, course 130 mm, débattement roue 116 mm',
    rearSuspension: 'Double amortisseur Showa, course 110 mm, débattement roue 103 mm',
    frontWheel: '14 × MT2.50', rearWheel: '13 × MT3.50',
    tires: 'Pirelli Tourance',
  },
  officialEquipment: {
    display: 'TFT 5 pouces', connectivity: 'Honda RoadSync', usb: 'USB-C',
    smartKey: true, hstc: true, ess: true, lighting: 'LED avant et arrière',
    windshield: 'Réglable manuellement sur deux positions',
    topBox: '40 L en option', heatedGrips: 'En option', centerStand: true,
    battery: 'AGM 12 V · 7 Ah',
  },
  serviceSchedule: [], knownIssues: [], faq: [], longevityTips: [],
  introduction: 'Nouveau scooter ADV de 125 cm³ annoncé pour l’Europe : mécanique proche du PCX, suspensions plus généreuses et équipements pensés pour les trajets urbains du quotidien.',
};

export const adv1252027V2: MotorcycleSheetV2 = {
  layout_version: 2,
  display_title: 'Honda ADV125 (2027)',
  hero_subtitle: 'Le moteur du PCX dans un scooter plus haut sur ses suspensions : l’ADV125 vise surtout la ville et les trajets périurbains, pas le tout-terrain.',
  license_fr: 'A1',
  license_fr_source: 'https://moto.honda.fr/motorcycles/range/scooter/adv125/specifications.html',
  license_fr_verified_at: '2026-11-23',
  quick_facts: [
    { label: 'CYLINDRÉE', value: '125 cm³' },
    { label: 'CONSOMMATION', value: '2,1 L/100 km' },
    { label: 'POIDS TOUS PLEINS FAITS', value: '133 kg' },
    { label: 'HAUTEUR DE SELLE', value: '780 mm' },
    { label: 'VOLUME DU COFFRE', value: '29 L sous la selle' },
    { label: 'AUTONOMIE', value: '≈ 386 km (théorique)' },
  ],
  quick_maintenance: [
    { label: 'Base mécanique', value: 'Moteur eSP+ apparenté au PCX125 2026', confidence: 'official_eu' },
    { label: 'Première révision', value: '1 000 km — base PCX, à confirmer pour ADV125', confidence: 'to_confirm' },
    { label: 'Révisions', value: 'Repères PCX à 6 000 km ; carnet ADV125 non encore disponible', confidence: 'to_confirm' },
    { label: 'Transmission', value: 'Variateur automatique CVT · référence de courroie ADV125 indisponible', confidence: 'official_eu' },
  ],
  // Aucun prix : le scooter n'est pas commercialisé et les devis ADV125 n'existent pas encore.
  // Ce calendrier est une base de comparaison PCX, pas un carnet d'entretien certifié ADV125.
  service_schedule_v2: [
    { km: 1000, title: 'Première révision — base PCX', operations: [
      { label: 'Vidange initiale et contrôles de rodage : repère PCX125, à confirmer au carnet ADV125', source_type: 'to_confirm' },
    ], note: 'Échéance indicative, non encore publiée pour l’ADV125 2027. Aucun prix ADV125 confirmé.' },
    { km: 6000, title: 'Révision périodique — base PCX', operations: [
      { label: 'Vidange moteur et contrôles de sécurité selon le programme PCX, à confirmer pour ADV125', source_type: 'to_confirm' },
    ] },
    { km: 12000, title: 'Révision intermédiaire — base PCX', operations: [
      { label: 'Vidange, vérifications moteur et transmission ; opérations exactes ADV125 non communiquées', source_type: 'to_confirm' },
    ] },
    { km: 18000, title: 'Révision périodique — base PCX', operations: [
      { label: 'Vidange et vérification du filtre à air : échéances PCX à confirmer pour ADV125', source_type: 'to_confirm' },
    ] },
    { km: 24000, title: 'Transmission CVT — base PCX', operations: [
      { label: 'Contrôle de la transmission ; remplacement de courroie prévu à 24 000 km sur PCX, non certifié ADV125', source_type: 'to_confirm' },
    ] },
    { km: 30000, title: 'Révision périodique — base PCX', operations: [
      { label: 'Vidange et contrôles usuels : échéance et détail ADV125 à confirmer au carnet', source_type: 'to_confirm' },
    ] },
  ],
  // Pas de budget affiché : aucun forfait atelier et aucune périodicité ADV125 vérifiés.
  maintenance_details: [
    { id: 'huile', title: 'Huile moteur', summary: 'Moteur eSP+ proche du PCX · spécification ADV125 à confirmer', rows: [
      { label: 'Architecture', value: 'Monocylindre eSP+ refroidi par liquide', confidence: 'official_fr' },
      { label: 'Base PCX 125', value: 'SAE 10W-30 / JASO MB et 0,8 L à la vidange simple sur PCX125 récent ; ne pas présenter comme prescription ADV125', confidence: 'to_confirm' },
      { label: 'Entretien ADV125', value: 'Quantité de vidange et fréquence officielles non publiées', confidence: 'to_confirm' },
    ] },
    { id: 'bougie', title: 'Bougie d’allumage', summary: 'Référence OEM ADV125 non confirmée', rows: [
      { label: 'Base PCX125', value: 'NGK LMAR8L-9 sur PCX125 récent : parenté moteur, compatibilité ADV125 à confirmer', confidence: 'to_confirm' },
      { label: 'Remplacement', value: 'Échéance ADV125 non communiquée', confidence: 'to_confirm' },
    ] },
    { id: 'air', title: 'Filtre à air', summary: 'Boîte à air ADV125 : OEM et prix non communiqués', rows: [
      { label: 'Référence', value: 'Non confirmée : ne pas reprendre le filtre PCX sans catalogue de pièces ADV125', confidence: 'to_confirm' },
    ] },
    { id: 'transmission', title: 'Transmission automatique CVT', summary: 'Courroie et galets : références ADV125 non confirmées', rows: [
      { label: 'Type', value: 'Transmission automatique à variateur', confidence: 'official_eu' },
      { label: 'Courroie', value: 'Référence, prix et échéance ADV125 non publiés. PCX : remplacement à 24 000 km à titre de comparaison uniquement', confidence: 'to_confirm' },
      { label: 'Galets', value: 'Ni dimension ni poids d’origine ADV125 officiellement confirmés', confidence: 'to_confirm' },
    ] },
    { id: 'freinage', title: 'Freinage', summary: 'Disques 240 mm AV / 220 mm AR · ABS avant', rows: [
      { label: 'Avant', value: 'Disque 240 mm avec ABS sur roue avant', confidence: 'official_fr' },
      { label: 'Arrière', value: 'Disque 220 mm ; ABS arrière non annoncé', confidence: 'official_fr' },
      { label: 'Plaquettes', value: 'Références OEM et prix ADV125 non communiqués', confidence: 'to_confirm' },
    ] },
    { id: 'pneus', title: 'Pneumatiques', summary: '110/80-14 AV · 130/70-13 AR', rows: [
      { label: 'Avant', value: '110/80-14', confidence: 'official_fr' },
      { label: 'Arrière', value: '130/70-13', confidence: 'official_fr' },
      { label: 'Monte de présentation', value: 'Pirelli Tourance ; homologation, indices et prix à vérifier sur la version française', confidence: 'multiple_sources' },
    ] },
    { id: 'batterie', title: 'Batterie', summary: '12 V · AGM · 7 Ah', rows: [
      { label: 'Caractéristiques annoncées', value: 'AGM 12 V, 7 Ah', confidence: 'official_eu' },
      { label: 'Référence OEM', value: 'Non publiée ; ne pas déduire la compatibilité d’une batterie PCX', confidence: 'to_confirm' },
    ] },
    { id: 'liquides', title: 'Liquides de frein et de refroidissement', summary: 'Préconisations spécifiques ADV125 à confirmer', rows: [
      { label: 'Liquide de frein', value: 'Type et fréquence à confirmer sur la notice ADV125 2027', confidence: 'to_confirm' },
      { label: 'Liquide de refroidissement', value: 'Type, quantité et périodicité non encore communiqués', confidence: 'to_confirm' },
    ] },
  ],
  // Laisser vide : évite le double tableau « Références & prix observés » et les badges de prix sans source.
  consumables_v2: [],
  known_issues_v2: [
    { title: 'ABS uniquement sur la roue avant', description: 'Honda annonce un ABS à un canal : le disque arrière ne bénéficie pas du même dispositif antiblocage.', type: 'usage_limitation', confidence: 'official_fr' },
    { title: 'Vitesse maxi annoncée : 97 km/h', description: 'Même puissance que le PCX125 : sur de longues portions rapides et face au vent, le Forza 125 dispose d’une réserve de puissance supérieure.', type: 'usage_limitation', confidence: 'official_fr' },
    { title: 'Confort réel à confirmer', description: 'Les suspensions à plus grand débattement sont prometteuses, mais ne permettent pas de conclure sans essai sur pavés, ralentisseurs et en duo.', type: 'usage_limitation', confidence: 'to_confirm' },
  ],
  warranty: {
    duration: 'Conditions Honda France applicables à confirmer à la commercialisation',
    market: 'France',
    coverage: 'Contrat et éventuelle extension de garantie non communiqués pour l’ADV125 2027 français.',
    maintenance_requirement: 'Programme et justificatifs selon carnet Honda livré avec le véhicule.',
    source_label: 'Honda France · conditions définitives en attente',
  },
  faq: [
    { question: 'Quand sort le Honda ADV125 en France ?', answer: 'Présenté à l’EICMA le 3 novembre 2026 comme modèle 2027. La date française précise de livraison n’est pas confirmée dans nos sources.' },
    { question: 'Combien coûtera le Honda ADV125 ?', answer: 'Aucun tarif catalogue français vérifié : nous le compléterons après publication par Honda France.' },
    { question: 'Le moteur est-il le même que celui du Forza 125 ?', answer: 'Non : l’ADV125 est beaucoup plus proche du PCX125 récent, avec 9,2 kW et 11,7 Nm. Le Forza 125 est plus puissant.' },
    { question: 'Combien de casques entrent sous la selle ?', answer: 'Honda annonce 29 litres sous la selle et la place pour un casque intégral selon sa forme ; le rangement avant apporte 2 litres supplémentaires.' },
    { question: 'Quelle est l’autonomie théorique ?', answer: 'Environ 386 km : calcul à partir de 8,1 L et de 2,1 L/100 km homologués. Ce n’est pas une autonomie réelle garantie.' },
    { question: 'Quels équipements de série possède le Honda ADV125 2027 ?', answer: 'Honda annonce un écran TFT 5 pouces avec RoadSync, Smart Key, USB-C, contrôle de traction HSTC, Idling Stop et bulle réglable sur deux positions. Poignées chauffantes et top-case de 40 L sont en option.' },
    { question: 'Quelles sont les dimensions et la garde au sol ?', answer: 'Honda annonce 1 950 mm de longueur, 763 mm de largeur, 1 324 mm d’empattement et 165 mm de garde au sol, avec une selle à 780 mm.' },
    { question: 'Quel budget d’entretien prévoir ?', answer: 'Les prix de révision du modèle ADV125 2027 ne sont pas encore vérifiés. Les échéances affichées sont des repères issus du PCX, pas un forfait ADV125.' },
  ],
  longevity_tips: [
    'En ville, surveiller surtout les pneus, les freins et les suspensions après passages répétés sur chaussées dégradées.',
    'À la livraison, suivre le carnet ADV125 plutôt que les échéances provisoires reprises du PCX.',
    'Ne pas commander une courroie ou des galets « compatibles PCX » avant d’avoir la référence ADV125 exacte.',
  ],
  verdict: {
    title: 'Un PCX taillé pour les rues abîmées ? C’est la promesse à vérifier',
    text: 'L’ADV125 n’essaie pas de gagner la bataille de la puissance. Il reprend les 12,5 ch du PCX, mais change ce qui peut compter dans le quotidien d’un motard urbain : davantage de débattement de suspension, une garde au sol supérieure et une position plus haute. Pour les rues mal entretenues et les trajets où les ralentisseurs s’enchaînent, cette approche nous paraît plus intéressante que son simple style baroudeur. Reste une vraie inconnue : la qualité de l’amortissement sur route et avec un passager. Les chiffres ne remplacent pas un essai, et la vitesse annoncée de 97 km/h ne fait pas de lui un petit GT autoroutier.',
    strengths: ['Moteur eSP+ proche du PCX, architecture éprouvée', '29 L sous selle et 2 L à l’avant', 'Suspensions à plus grand débattement et 133 kg annoncés'],
    weaknesses: ['ABS limité à la roue avant', 'Puissance identique au PCX : aucune réserve supplémentaire sur voie rapide', 'Prix français et ressenti routier encore inconnus'],
  },
  conclusion: 'Si ton quotidien, c’est la ville avec des rues défoncées, des ralentisseurs et quelques trajets de banlieue, l’ADV125 mérite d’être comparé au PCX. La partie-cycle promet davantage de marge sur les irrégularités sans sacrifier le faible poids ni la sobriété. En revanche, nous ne le conseillerions pas d’emblée à la place du Forza pour des déplacements rapides répétés : il est moins puissant et moins orienté protection. Notre choix dépendra surtout de deux éléments encore inconnus : le prix français et un véritable essai sur les routes que l’on emprunte tous les jours.',
  data_quality: {
    market: 'France', model_year: '2027', manufacturer_fr_verified: true,
    european_manual_verified: false, technical_documentation_verified: false,
    consumables_verified: false, recall_checked: false,
    last_verified: '23/11/2026',
    sources: [
      { label: 'Honda France — ADV125, caractéristiques officielles 2027', type: 'official_fr', market: 'France', model_year: '2027', url: 'https://moto.honda.fr/motorcycles/range/scooter/adv125/specifications.html' },
      { label: 'Honda Global — Présentation EICMA du 3 novembre 2026', type: 'official_eu', model_year: '2027', url: 'https://global.honda/en/newsroom/news/2026/2261103aeng.html' },
      { label: 'Honda Espagne — Données techniques ADV125 2027', type: 'official_eu', model_year: '2027', url: 'https://www.honda.es/motorcycles/range/scooter/adv125/specifications.html' },
      { label: 'Honda — Manuel propriétaire PCX125 2025 : base provisoire et NON spécifique ADV125', type: 'official_eu', model_year: '2025', url: 'https://2rom-prd-data.hondamotopub.com/om/HMEE/WW125S_A%20%28PCX%29/2025/WW125SA_OM_32K1YE00_web.pdf', note: 'Le calendrier ADV125 ne doit pas être publié comme programme constructeur tant que son manuel n’est pas disponible.' },
    ],
  },
};
