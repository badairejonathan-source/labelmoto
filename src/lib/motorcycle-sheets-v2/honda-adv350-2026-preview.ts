import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
/** LABEL MOTO — fiche honda-adv350-2026 en prévisualisation locale uniquement. Aucune publication.
 * Données constructeur 2026 ; entretien 2025 à confronter au carnet 2026.
 * Tarifs des consommables observés ; jamais des devis de révision.
 */
export const adv3502026DisplayData = {
 brand: 'Honda', modelName: "Honda ADV350", model: "ADV350", year: '2026',
 category: "Scooter crossover 350", hasVariants: false, variants: [],
 engine: { type: 'Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide',
  displacement: '330 cm³', power: '21,5 kW (29 ch) à 7 500 tr/min',
  torque: '31,5 Nm à 5 250 tr/min', alimentation: 'Injection PGM-FI',
  boreStroke: '77 × 70,8 mm', transmission: 'Variateur V-Matic CVT',
  bridage: 'Permis A2' },
 dimensions: { wetWeight: "186 kg", seatHeight: "795 mm", tank: '11,7 L',
  storage: "48 L · 2 casques intégraux*" },
 cycleParts: { frontTire: "120/70-15", rearTire: "140/70-14",
  frontSuspension: "Fourche inversée 37 mm", frontBrake: 'Disque avant, ABS',rearBrake: 'Disque arrière, ABS' },
 officialEquipment: { windshield: "Bulle manuelle réglable sur 4 positions", display: 'TFT couleur 5 pouces',
  connectivity: 'Honda RoadSync', smartKey: true, hstc: true, usb: 'USB-C',
  battery: "12 V · 8,6 Ah" },
 serviceSchedule: [], knownIssues: [], faq: [], longevityTips: [],
 introduction: "L'ADV350 partage son moteur avec le Forza 350, mais pas sa façon d'aborder la route. La position plus haute, le guidon large et la suspension avant à grand débattement le rendent intéressant sur les rues abîmées et les petites routes. Le coffre de 48 litres reste un vrai atout au quotidien. En contrepartie, l'arrière peut se montrer ferme et la protection au vent reste plus limitée que sur un GT.",
};

export const adv3502026V2 = {
 layout_version: 2, display_title: "Honda ADV350 (2026)",
 hero_subtitle: "L'ADV350 partage son moteur avec le Forza 350, mais pas sa façon d'aborder la route. La position plus haute, le guidon large et la suspension avant à grand débattement le rendent intéressant sur les rues abîmées et les petites routes. Le coffre de 48 litres reste un vrai atout au quotidien. En contrepartie, l'arrière peut se montrer ferme et la protection au vent reste plus limitée que sur un GT.",
 license_fr: 'A2', license_fr_source: "https://moto.honda.fr/motorcycles/range/scooter/adv350/specification-and-price.html", license_fr_verified_at: '2026-11-23',
 quick_facts: [
  {label:'CYLINDRÉE',value:'330 cm³'},
  {label:'CONSOMMATION',value:"3,5 L/100 km"},
  {label:'POIDS TOUS PLEINS FAITS',value:"186 kg"},
  {label:'HAUTEUR DE SELLE',value:"795 mm"},
  {label:'VOLUME DU COFFRE',value:"48 L · 2 casques intégraux*"},
  {label:'AUTONOMIE',value:"≈ 334 km (théorique)"},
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
      total_cost: '≈ 938 € (scénario indicatif)',
      cost_per_km: '0,031–0,031 €/km',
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
    { id: "freinage", title: "Freinage", summary: "Plaquettes avant et arrière · références à confirmer", observed_price: "AV 47,51 € · AR 41,53 €", rows: [
      { label: "Plaquettes arrière Honda 2026", value: "06435-K40-F11 · 41,53 € OEM relevés", confidence: "technical_documentation" },
      { label: "OEM Honda 2026 · tarif relevé", value: "Plaquettes avant Honda 06455-K40-F12 · 47,51 €", confidence: "technical_documentation" },
      { label: "Avant / arrière", value: "Références OEM et prix à relever séparément, les parties-cycles diffèrent", confidence: "to_confirm" },
      { label: "Liquide", value: "DOT 4 selon les spécifications du carnet, remplacement sur base temporelle 2 ans", confidence: "official_eu" },
    ] },
    { id: "pneus", title: "Pneumatiques", summary: "120/70-15 AV · 140/70-14 AR", observed_price: "125–150 € le train (hors montage)", rows: [
      { label: "Dimensions constructeur", value: "Avant 120/70-15 56P · arrière 140/70-14 62P, tubeless (TL) ; indices de remplacement au moins équivalents", confidence: "official_fr" },
      { label: "Michelin City Grip 2 · 125,15 € le train", value: "AV 120/70-15 56S : 60,20 € · AR 140/70-14 68S : 64,95 € · prix relevés chez Dafy Moto, hors pose", confidence: "observed" },
      { label: "Pirelli Angel Scooter · 127,88 € le train", value: "AV 120/70-15 56S : 61,39 € · AR 140/70-14 68S : 66,49 € · prix relevés chez CentralePneus, hors pose", confidence: "observed" },
      { label: "Dunlop ScootSmart 2 · 149,45 € le train", value: "AV 120/70-15 56P : 68,71 € · AR 140/70-14 68S : 80,74 € · prix relevés chez AllPneus, hors pose", confidence: "observed" },
      { label: "Montage", value: "Prix indicatifs TTC des pneus seuls, hors montage, valves et équilibrage. Vérifier les indices homologués avant achat.", confidence: "observed" },
    ] },
    { id: "batterie", title: "Batterie", summary: "12 V · 8,6 Ah (fiche Honda)", observed_price: "42–118 € (alternatives)", rows: [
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
  {title:"Selle et appui au sol",description:"Avec ses 795 mm de selle, vérifier que les manœuvres à basse vitesse restent confortables, notamment avec un passager.",type:'usage_limitation',confidence:'observed'},
  {title:"Amortissement arrière",description:"Essayer le scooter sur une route bosselée : le train avant filtre bien, mais certains chocs remontent encore à l’arrière.",type:'usage_limitation',confidence:'observed'},
  {title:"Largeur du guidon",description:"Tester les passages étroits et les manœuvres urbaines si le trajet comporte souvent des remontées de files.",type:'usage_limitation',confidence:'observed'},
  {title:"Protection au vent",description:"Vérifier le confort sur voie rapide avec la bulle manuelle, en particulier selon sa taille.",type:'usage_limitation',confidence:'observed'},
 ],
 warranty: {duration:'Selon les conditions Honda France du véhicule neuf',market:'France', coverage:'Conditions de garantie constructeur applicables au véhicule livré',maintenance_requirement:'Respecter le carnet constructeur et conserver les factures',source_label:'Honda France'},
 faq: [
  {question:'Quelle est la capacité du coffre ?',answer:"48 L · 2 casques intégraux* ; les casques doivent être essayés dans le coffre."},
  {question:'Quel est le coût d’entretien ?',answer:'Des formules d’atelier à 85 €, 199 € et 399 € ont été relevées mais pas associées à des kilomètres précis : demander un devis pour chaque échéance.'},
  {question:'Quelle est la fréquence de remplacement de la courroie ?',answer:'La documentation ADV350 2025 indique une grande échéance autour de 24 000 km : à vérifier avec le carnet 2026 et son VIN.'},
  {question:'Quelle est l’autonomie théorique ?',answer:"≈ 334 km à partir du réservoir 11,7 L et de la consommation homologuée ; le résultat varie sur route."},
 ],
 longevity_tips:['Surveiller les pneus et les plaquettes en usage urbain régulier.','Respecter les vidanges même à faible kilométrage annuel.','Prévoir l’entretien de la transmission CVT aux échéances constructeur.'],
 verdict: {title:"Notre avis : un scooter qui donne envie de prendre les petites routes",text:"Ce qui distingue vraiment l'ADV350 du Forza, c'est son comportement. On est assis plus haut, les bras davantage écartés, avec une impression de mieux dominer la route. Dans les essais, le train avant est particulièrement apprécié : il encaisse bien les irrégularités et donne confiance lorsqu'on enchaîne les virages ou les changements de direction. C'est aussi ce qui rend l'ADV intéressant en ville. Sur des rues déformées, des raccords de bitume ou des ralentisseurs, sa partie-cycle apporte un avantage sensible. Mais attention à ne pas imaginer un confort parfait : l'arrière reste plus ferme sur certains chocs, et le guidon large demande davantage d'attention entre les voitures. Le moteur de 330 cm³ lui va bien. Il reprend franchement, sans brutalité, et permet de rouler à deux ou de rejoindre les voies rapides sans avoir constamment l'impression de lui demander le maximum. En revanche, la bulle réglable manuellement protège moins bien que celle du Forza lorsque la vitesse augmente. Ce que nous aimons surtout, c'est son côté vivant et facile à conduire. Il ne transforme pas chaque trajet en aventure, mais il donne davantage de plaisir sur les routes secondaires qu'un scooter GT traditionnel. Son style n'est pas qu'une affaire de carénage : il y a une vraie différence de comportement derrière.",strengths:["Train avant rassurant sur les routes dégradées", "Position haute et comportement agréable sur petites routes"],weaknesses:["Amortisseurs arrière fermes sur certains chocs", "Guidon large et protection au vent limitée"]},
 conclusion: "Nous conseillons l'ADV350 à celui qui traverse la ville et la périphérie tous les jours, mais apprécie aussi les petites routes le week-end. Il a du sens si le trajet comporte des chaussées fatiguées et si l'on préfère une position haute à celle d'un scooter GT. En revanche, pour des kilomètres répétés sur autoroute, surtout en hiver, le Forza 350 sera probablement plus reposant grâce à sa protection. Avant de choisir, nous essaierions l'ADV sur une route bosselée, pas seulement autour de la concession : c'est là que se voit son intérêt. Et nous vérifierions les 795 mm de selle ainsi que la largeur du guidon lors des manœuvres.",
 data_quality: { market:'France', model_year:'2026', manufacturer_fr_verified:true,european_manual_verified:false,technical_documentation_verified:true,consumables_verified:false,recall_checked:false,last_verified:'23/11/2026', sources:[
  {label:'Honda France · caractéristiques 2026',type:'official_fr',market:'France',model_year:'2026',url:"https://moto.honda.fr/motorcycles/range/scooter/adv350/specification-and-price.html"},
  {label:'Honda · manuel ADV350 2025, base entretien des deux 350 à valider',type:'official_eu',model_year:'2025',url:"https://2rom-prd-data.hondamotopub.com/om/HMEE/ADV350A/2025/ADV350A_32K2LA10_eng_WEB.pdf"},
  {label:'Catalogue OEM Honda · filtre à air',type:'technical_documentation',model_year:'2026',url:'https://www.pieces-honda-moto.com/adv350a-MAT-PEARL-COOL-WHITE-NHB44-2026/adv350at/528996-filtre-a-air/'},
  {label:'Hiflofiltro · HFA1305 (couverture 2026 à contrôler)',type:'technical_documentation',url:"https://www.hiflofiltro.com/catalogue/filter/HFA1305"},
  {label:'Forza125shop · kit révision Forza 350',type:'observed',url:'https://www.forza125shop.com/fr/entretien/377-pack-entretien-2400048000km-350.html'},
  {label:'La Maison du Scooter · forfaits atelier observés',type:'observed',url:'https://lamaisonduscooter.fr/forfait-revision-forza-350/'},
 ]},
} as MotorcycleSheetV2;
