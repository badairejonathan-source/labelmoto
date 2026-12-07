import type { MotorcycleSheetV2 } from '@/lib/motorcycle-sheet-v2';
/** Prévisualisation Honda 750 2026 non publiée. Les tarifs sont des relevés et non des devis. */
export const honda750DisplayData = {
  "brand": "Honda",
  "modelName": "Honda Forza 750",
  "model": "Forza 750",
  "year": "2026",
  "category": "Scooter GT 750",
  "hasVariants": false,
  "variants": [],
  "engine": {
    "type": "Bicylindre parallèle 4 temps, 270°, refroidissement liquide",
    "displacement": "745 cm³",
    "power": "43,1 kW (58 ch)",
    "torque": "69 Nm",
    "transmission": "DCT à six rapports, chaîne",
    "bridage": "Permis A2 : version 35 kW"
  },
  "dimensions": {
    "wetWeight": "236 kg",
    "seatHeight": "790 mm",
    "tank": "13,2 L",
    "storage": "22 L"
  },
  "cycleParts": {
    "frontTire": "120/70 R17 58H",
    "rearTire": "160/60 R15 67H"
  },
  "officialEquipment": {
    "windshield": "Électrique",
    "transmission": "DCT",
    "equipment": "Bulle électrique · Honda RoadSync et DCT selon finition"
  },
  "serviceSchedule": [],
  "knownIssues": [],
  "faq": [],
  "longevityTips": [],
  "introduction": "Le Forza 750 mise sur les kilomètres faciles. Il reprend le bicylindre et la boîte DCT du X-ADV, mais leur donne une vocation plus routière, avec un carénage protecteur et une bulle électrique. Son gros moteur se montre agréable en ville comme sur voie rapide ; il faut simplement garder à l'esprit qu'un tel scooter reste lourd à déplacer moteur coupé."
};
export const honda750V2 = {
  "layout_version": 2,
  "display_title": "Honda Forza 750 (2026)",
  "hero_subtitle": "Le Forza 750 mise sur les kilomètres faciles. Il reprend le bicylindre et la boîte DCT du X-ADV, mais leur donne une vocation plus routière, avec un carénage protecteur et une bulle électrique. Son gros moteur se montre agréable en ville comme sur voie rapide ; il faut simplement garder à l'esprit qu'un tel scooter reste lourd à déplacer moteur coupé.",
  "license_fr": "A",
  "license_fr_source": "https://moto.honda.fr/",
  "license_fr_verified_at": "2026-11-23",
  "quick_facts": [
    {
      "label": "CYLINDRÉE",
      "value": "745 cm³"
    },
    {
      "label": "CONSOMMATION",
      "value": "3,6 L/100 km"
    },
    {
      "label": "POIDS TOUS PLEINS FAITS",
      "value": "236 kg"
    },
    {
      "label": "HAUTEUR DE SELLE",
      "value": "790 mm"
    },
    {
      "label": "VOLUME DU COFFRE",
      "value": "22 L"
    },
    {
      "label": "AUTONOMIE",
      "value": "≈ 367 km (théorique)"
    }
  ],
  "quick_maintenance": [
    {
      "label": "Entretien périodique",
      "value": "Révisions principales à 12 000 et 24 000 km, plus rodage, suivi du temps et contrôles selon manuel",
      "confidence": "official_eu"
    },
    {
      "label": "Boîte et transmission",
      "value": "DCT, deux filtres à huile distincts, transmission finale par chaîne",
      "confidence": "technical_documentation"
    }
  ],
  "service_schedule_v2": [
  {
    "km": 1000,
    "title": "Révision de rodage",
    "price_estimate": "140–275 € (témoignages 2024–2025)",
    "price_type": "estimate",
    "operations": [
      {
        "label": "Contrôles et opérations de rodage selon carnet Honda",
        "source_type": "official_eu"
      }
    ],
    "note": "Tarifs déclarés par des propriétaires en France métropolitaine, sans facture vérifiée ; plusieurs concessions et dates. Demander le prix exact et les opérations à effectuer au concessionnaire, ne pas supposer cette révision gratuite."
  },
  {
    "km": 12000,
    "title": "Entretien 12 000 km (ou échéance annuelle)",
    "price_estimate": "149–310 € (forfait atelier et témoignage)",
    "price_type": "estimate",
    "operations": [
      {
        "label": "Vidange moteur 10W-30, filtre à huile et joint",
        "source_type": "observed"
      },
      {
        "label": "Contrôles de chaîne, freins, pneus et diagnostic",
        "source_type": "observed"
      }
    ],
    "note": "149 € : forfait La Maison du Scooter ; 310 € : témoignage sur X-ADV 750 à Antibes en 2024. Sur Forza, borne haute indicative par analogie mécanique, non observée directement. Les prestations peuvent différer : demander un devis détaillé."
  },
  {
    "km": 24000,
    "title": "Entretien renforcé + contrôle des soupapes",
    "price_estimate": "370–500 € (estimation atelier complète)",
    "price_type": "estimate",
    "operations": [
      {
        "label": "Opérations du forfait 12 000 km, filtre à air, filtre DCT et joint",
        "source_type": "observed"
      },
      {
        "label": "Contrôle jeu aux soupapes et bougies (sans remplacement systématique des bougies)",
        "source_type": "official_eu"
      }
    ],
    "note": "370–500 € : fourchette indicative, pas des devis vérifiés pour le millésime 2026 ; contrôle du jeu aux soupapes supposé inclus, réglage éventuel à confirmer. Le forfait 239 € cité ailleurs exclut les soupapes et ne doit pas être additionné. Opérations liées à l’âge et pièces d’usure à chiffrer séparément."
  }
],
  "budget": {
  "title": "Budget entretien sur 30 000 km",
  "summary": {
    "horizon_km": 30000,
    "total_cost": "659–1 085 € pour trois révisions (scénario indicatif hors fluides liés au temps et usure)",
    "cost_per_km": "0,022–0,036 €/km pour ces trois révisions uniquement, hors échéances temporelles et usure",
    "interval_rule": "1 000 km : 140–275 € observés ; 12 000 km : 149–310 € (borne haute X-ADV) ; 24 000 km : 370–500 € estimés, soupapes selon devis ; suivre aussi les échéances calendaires Honda",
    "note": "Scénario estimatif des révisions à 1 000, 12 000 et 24 000 km seulement, construit à partir de témoignages, forfaits d’atelier et estimation de la grosse révision. Il ne constitue pas un budget complet sur 30 000 km : ajouter les opérations dues au temps (vidanges supplémentaires, liquide de frein et de refroidissement), pneus, freins, batterie et transmission selon usure. Le contrôle/réglage effectif des soupapes et l’étendue des forfaits doivent être confirmés sur devis ; ne jamais additionner deux forfaits alternatifs pour la même échéance."
  },
  "note": "Estimation des trois grandes révisions, non assimilable à un coût total de possession sur 30 000 km. Fourchettes non contractuelles et prestations parfois différentes : demander un devis concession. Les kits de pièces seuls sont à comparer séparément, sans double comptage avec les forfaits atelier."
},
  "maintenance_details": [
  {
    "id": "huile",
    "title": "Huile moteur",
    "summary": "SAE 10W-30 · JASO MA · vidange avec filtres : 3,4 L",
    "observed_price": "Pack complet pièces Forza : 89,90 €",
    "rows": [
      {
        "label": "Huile préconisée",
        "value": "SAE 10W-30, JASO MA ; respecter les normes API et le manuel Honda",
        "confidence": "official_eu"
      },
      {
        "label": "Volume moteur",
        "value": "3,1 L après simple vidange ; 3,4 L avec filtre(s) ; 4,0 L après démontage du moteur (ne pas confondre)",
        "confidence": "official_eu"
      },
      {
        "label": "Pack pièces",
        "value": "Forza750Shop : 89,90 € pour 4 L Motul E-TEC, filtres et joints, sans main-d’œuvre",
        "confidence": "observed"
      },
      {
        "label": "Rappel",
        "value": "Huile déjà comprise dans le forfait d’atelier à 149 € ; ne pas l’ajouter une deuxième fois",
        "confidence": "observed"
      }
    ]
  },
  {
    "id": "filtre-huile",
    "title": "Filtre à huile moteur",
    "summary": "Honda 15410-MCJ-505",
    "observed_price": "16,90 € (Forza750Shop)",
    "rows": [
      {
        "label": "Référence",
        "value": "Honda 15410-MCJ-505 ; revendeur compatible Forza 750 2026",
        "confidence": "observed"
      },
      {
        "label": "Prix TTC",
        "value": "16,90 € relevés pour le filtre Forza 750, pièce seule, hors pose",
        "confidence": "observed"
      },
      {
        "label": "Échéance",
        "value": "Remplacement selon calendrier Honda et lors du forfait vidange applicable",
        "confidence": "official_eu"
      }
    ]
  },
  {
    "id": "filtre-dct",
    "title": "Filtre de boîte DCT",
    "summary": "Honda 15412-MGS-D21 · joint torique 91302-PA9-003",
    "observed_price": "Filtre env. 16,90 € ; joint env. 6,98 €",
    "rows": [
      {
        "label": "Références",
        "value": "Filtre DCT Honda 15412-MGS-D21 ; joint 91302-PA9-003",
        "confidence": "observed"
      },
      {
        "label": "Périodicité",
        "value": "Remplacement à 24 000 km suivant programme européen ; distinct du filtre à huile moteur",
        "confidence": "official_eu"
      },
      {
        "label": "Prix",
        "value": "Filtre : env. 16,90 € selon catalogue ; joint : ancien prix relevé 6,98 €, à confirmer",
        "confidence": "observed"
      },
      {
        "label": "Budget",
        "value": "Inclus dans le forfait renforcé 24 000 km à 239 € : ne pas additionner les pièces",
        "confidence": "observed"
      }
    ]
  },
  {
    "id": "air",
    "title": "Filtre à air",
    "summary": "Honda 17210-MKT-D00 · les deux modèles 2026",
    "observed_price": "48,90 € (Forza) / env. 47,90 € (X-ADV)",
    "rows": [
      {
        "label": "OEM",
        "value": "17210-MKT-D00, compatibilité Forza et X-ADV 2026 publiée par les deux catalogues",
        "confidence": "observed"
      },
      {
        "label": "Prix Forza",
        "value": "48,90 € TTC catalogue Forza750Shop",
        "confidence": "observed"
      },
      {
        "label": "Prix X-ADV",
        "value": "39,92 € HT chez XADVShop, soit 47,90 € TTC à TVA 20 % (prix calculé)",
        "confidence": "observed"
      },
      {
        "label": "Adaptable",
        "value": "Hiflofiltro HFA1716 référencé pour X-ADV ; correspondance précise 2026 à vérifier avant achat (ne pas utiliser HFA1717 sans preuve)",
        "confidence": "to_confirm"
      },
      {
        "label": "Entretien",
        "value": "Remplacement à 24 000 km dans le programme normal ; plus fréquent en milieu poussiéreux",
        "confidence": "official_eu"
      }
    ]
  },
  {
    "id": "bougie",
    "title": "Bougies",
    "summary": "NGK IFR6G-11K · Honda 12290-RSH-003",
    "observed_price": "36,90 € / pièce · 73,80 € les deux",
    "rows": [
      {
        "label": "Référence",
        "value": "NGK IFR6G-11K / Honda 12290-RSH-003, compatible Forza et X-ADV jusqu’en 2026 selon catalogues dédiés",
        "confidence": "observed"
      },
      {
        "label": "Périodicité",
        "value": "Contrôle à 24 000 km, remplacement à 48 000 km (ou avant si défaillance)",
        "confidence": "official_eu"
      },
      {
        "label": "Prix pièces",
        "value": "36,90 € TTC chacune ; deux bougies = 73,80 €, hors pose",
        "confidence": "observed"
      },
      {
        "label": "Budget 30 000 km",
        "value": "Aucun remplacement systématique à 24 000 km ; ne pas inclure 73,80 € dans le budget à 30 000 km",
        "confidence": "official_eu"
      }
    ]
  },
  {
    "id": "freinage",
    "title": "Freinage",
    "summary": "2 étriers avant · arrière · stationnement",
    "observed_price": "AV 107,80 € (2 jeux) · AR 57,90 € · parking 45,90 €",
    "rows": [
      {
        "label": "Avant",
        "value": "Honda 06455-MKH-D01 : 53,90 € TTC par étrier ; prévoir deux jeux, soit 107,80 € pièces",
        "confidence": "observed"
      },
      {
        "label": "Arrière",
        "value": "Honda 06435-MGS-D32 : 57,90 € TTC le jeu",
        "confidence": "observed"
      },
      {
        "label": "Frein de parking",
        "value": "Honda 06436-MCT-016 : 45,90 € TTC le jeu",
        "confidence": "observed"
      },
      {
        "label": "Compatibilité",
        "value": "Références affichées compatibles Forza ET X-ADV 2026 par les boutiques spécialisées ; vérifier par VIN avant commande",
        "confidence": "observed"
      },
      {
        "label": "Liquide de frein",
        "value": "DOT 4 ; remplacement tous les 2 ans ; ne pas confondre prix du flacon et prestation atelier",
        "confidence": "official_eu"
      },
      {
        "label": "Prix du liquide",
        "value": "Honda DOT 4 : 15,90 € TTC le flacon relevé chez Forza750Shop, hors pose et purge",
        "confidence": "observed"
      }
    ]
  },
  {
    "id": "chaine",
    "title": "Kit chaîne",
    "summary": "Transmission finale par chaîne · entretien tous les 1 000 km",
    "observed_price": "279 € adaptable posé / 379 € Honda posé",
    "rows": [
      {
        "label": "Contrôle",
        "value": "Inspection, nettoyage, lubrification et réglage régulièrement, au moins selon le manuel et après pluie",
        "confidence": "official_eu"
      },
      {
        "label": "Prix de remplacement",
        "value": "Forfait atelier relevé : 279 € adaptable posé ou 379 € Honda posé",
        "confidence": "observed"
      },
      {
        "label": "Quand le remplacer ?",
        "value": "Selon allongement, points durs et état pignon/couronne ; pas de kilométrage fixe de remplacement",
        "confidence": "official_eu"
      },
      {
        "label": "Attention budget",
        "value": "Pièce d’usure variable, non incluse systématiquement dans les révisions tarifées",
        "confidence": "observed"
      }
    ]
  },
  {
    "id": "pneus",
    "title": "Pneumatiques",
    "summary": "AV 120/70 R17 58H · AR 160/60 R15 67H",
    "rows": [
      {
        "label": "Dimensions homologuées",
        "value": "Avant 120/70 R17 58H ; arrière 160/60 R15 67H ; indices équivalents ou supérieurs seulement si homologués",
        "confidence": "official_fr"
      },
      {
        "label": "Choix conseillé",
        "value": "Forza : pneu route/GT homogène ; X-ADV : profil polyvalent adapté surtout à l’asphalte, avec marquages et montage approuvés",
        "confidence": "estimate"
      },
      {
        "label": "Prix",
        "value": "Variable selon paire, marque et montage ; ne pas afficher de faux « prix posé ». Demander un devis avant/arrière avec équilibrage",
        "confidence": "to_confirm"
      }
    ]
  },
  {
    "id": "batterie",
    "title": "Batterie",
    "summary": "Yuasa YTZ12S · Honda 31500-MGS-D32",
    "observed_price": "220,90 € (pièce OEM)",
    "rows": [
      {
        "label": "Référence",
        "value": "Yuasa YTZ12S / Honda 31500-MGS-D32, cataloguée compatible avec les deux modèles 2026",
        "confidence": "observed"
      },
      {
        "label": "Prix",
        "value": "220,90 € TTC relevés pour la batterie d’origine, hors pose",
        "confidence": "observed"
      },
      {
        "label": "Remplacement",
        "value": "Selon état et capacité réelle ; durée de vie variable avec stockage et usage",
        "confidence": "estimate"
      }
    ]
  },
  {
    "id": "refroidissement",
    "title": "Liquide de refroidissement",
    "summary": "Honda Pro HP Coolant ou équivalent agréé · tous les 3 ans",
    "rows": [
      {
        "label": "Périodicité",
        "value": "Remplacement tous les 3 ans, indépendamment du kilométrage",
        "confidence": "official_eu"
      },
      {
        "label": "Volume de circuit",
        "value": "Forza 750 : 1,44 L (donnée du manuel) ; contrôler la valeur spécifique du X-ADV",
        "confidence": "official_eu"
      },
      {
        "label": "Prix",
        "value": "À intégrer au devis de purge/vidange atelier ; produit et main-d’œuvre non chiffrés séparément",
        "confidence": "to_confirm"
      }
    ]
  }
],
  "consumables_v2": [],
  "known_issues_v2": [
    {
      "title": "Manœuvres à l’arrêt",
      "description": "Poids élevé ; tester demi-tour, stationnement et marche arrière sans moteur.",
      "type": "usage_limitation",
      "confidence": "observed"
    },
    {
      "title": "Volume du coffre",
      "description": "Tester son casque et son équipement dans le coffre plutôt que se fier uniquement aux litres annoncés.",
      "type": "usage_limitation",
      "confidence": "observed"
    }
  ],
  "warranty": {
  "duration": "Jusqu’à 6 ans",
  "market": "France",
  "coverage": "La garantie Honda débute par 2 ans de couverture constructeur. Elle peut ensuite être prolongée chaque année, jusqu’à 6 ans au total et sans limite de kilométrage, si les conditions du programme sont respectées. Les pièces d’usure, les consommables et l’entretien courant ne sont pas pris en charge par cette extension.",
  "maintenance_requirement": "Pour bénéficier des prolongations, respecte les échéances d’entretien prévues par Honda, en temps ou en kilomètres. À partir du deuxième entretien annuel, les révisions doivent être effectuées dans le réseau Honda agréé et enregistrées dans le carnet d’entretien numérique. Conserve les justificatifs.",
  "claim_requirement": "La prolongation concerne les défauts éligibles selon le contrat. Les dommages liés à une mauvaise utilisation, à un accident ou à des modifications non autorisées sont exclus. En cas de revente, le bénéfice de l’extension peut être transmis si toutes les conditions ont été respectées. Les garanties légales restent applicables.",
  "source_label": "Honda France — garantie 6 ans, conditions septembre 2025"
},
  "faq": [
  {
    "question": "Courroie ou chaîne ?",
    "answer": "La boîte DCT commande six vrais rapports. La transmission finale est une chaîne : il n’y a ni galets de variateur ni courroie CVT."
  },
  {
    "question": "Quelle huile et quelle quantité ?",
    "answer": "SAE 10W-30 JASO MA. Honda indique 3,1 L pour une vidange simple et 3,4 L avec changement des filtres : lire le manuel avant l’opération."
  },
  {
    "question": "Quand changer les bougies ?",
    "answer": "Contrôle à 24 000 km, remplacement prévu à 48 000 km ; deux NGK IFR6G-11K."
  },
  {
    "question": "Quel budget pour 30 000 km ?",
    "answer": "Pour les révisions à 1 000, 12 000 et 24 000 km, le scénario indicatif est de 659–1 085 €. Ce n’est pas le coût complet sur 30 000 km : les tarifs varient selon le garage, le contrôle ou réglage des soupapes doit être précisé au devis, et les fluides dus au temps ainsi que les pièces d’usure restent à ajouter."
  },
  {
    "question": "Quel permis ?",
    "answer": "Permis A en pleine puissance. Version 35 kW disponible pour permis A2."
  }
],
  "longevity_tips": [
    "Entretenir régulièrement la chaîne, surtout sous la pluie.",
    "Contrôler la pression et l’usure des pneus, ainsi que les plaquettes.",
    "Faire contrôler le jeu aux soupapes à l’échéance constructeur et suivre les échéances liées au temps."
  ],
  "verdict": {
    "title": "Notre avis : le grand GT qui avale les kilomètres",
    "text": "Le Forza 750 montre surtout ses qualités lorsque les kilomètres s'accumulent. Son moteur souple et sa boîte DCT permettent de passer de la ville à la voie rapide sans rupture : pas de variateur qui laisse monter le régime en continu, mais de vrais changements de rapports gérés automatiquement. À rythme stabilisé, la bulle électrique et le carénage améliorent le confort sur la durée, tandis que les 58 ch procurent des relances convaincantes. C'est davantage un voyageur quotidien qu'un scooter de démonstration. Sa selle à 790 mm rassure davantage que celle du X-ADV, sans faire disparaître les 236 kg de la machine : les manœuvres lentes et les déplacements moteur coupé restent exigeants. Autre concession, les 22 litres de coffre ne suffisent pas à remplacer un top-case pour tous les usages, surtout à deux. Et si la DCT est agréable, ceux qui aiment varier leur position de conduite et sentir davantage la partie-cycle trouveront le X-ADV plus vivant. Le Forza mise d'abord sur la sérénité, moins sur l'exubérance.",
    "strengths": [
      "Protection et bulle électrique",
      "DCT agréable en ville comme sur route",
      "Position plus accessible que le X-ADV"
    ],
    "weaknesses": [
      "236 kg à manœuvrer",
      "Coffre modeste pour un maxi-GT"
    ]
  },
  "conclusion": "Nous privilégierions le Forza 750 pour un motard qui enchaîne périphérique, autoroute et trajets domicile-travail étendus, particulièrement lorsqu'il roule toute l'année. La bulle électrique et l'assise plus basse apportent un bénéfice quotidien tangible si l'on reste sur l'asphalte. Pour le duo ou le transport régulier d'affaires, prévoir un top-case dès le calcul du budget. En revanche, si les routes dégradées et les petites départementales font partie du plaisir recherché, le X-ADV mérite davantage l'essai. Vérifie la protection à ta taille, le volume réel du coffre avec ton casque et les manœuvres à l'arrêt : ce sont ces détails qui départageront les deux Honda bien plus que leur moteur commun.",
  "data_quality": {
    "market": "France",
    "model_year": "2026",
    "manufacturer_fr_verified": false,
    "european_manual_verified": true,
    "technical_documentation_verified": false,
    "consumables_verified": false,
    "recall_checked": false,
    "last_verified": "23/11/2026",
    "sources": [
      {
        "label": "Manuel officiel Honda X-ADV 750 (entretien)",
        "type": "official_eu",
        "url": "https://webom.hondamotopub.com/webom/HMEE/MKT250/html/GMT004001.html"
      },
      {
        "label": "La Maison du Scooter — forfaits X-ADV et Forza 750",
        "type": "observed",
        "url": "https://lamaisonduscooter.fr/forfaits/forfait-entretien-forza-750-xadv/"
      },
      {
        "label": "Forza750Shop — freinage",
        "type": "observed",
        "url": "https://www.forza750shop.com/fr/22-freinage"
      },
      {
        "label": "Honda France · caractéristiques Forza 750",
        "type": "official_fr",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-750/specifications.html"
      }
    ]
  }
} as MotorcycleSheetV2;
