// LABEL MOTO V08 — Rédaction documentaire, pas de validation de publication.
export interface ScooterEditorialAlternative { id:string; name:string; reason:string; registered:boolean }
export interface ScooterEditorial { title:string; text:string; strengths:string[]; weaknesses:string[]; usage:string; alternatives:ScooterEditorialAlternative[]; advice:string; sources:{label:string;url:string}[] }
const EDITORIAL: Record<string, ScooterEditorial> = {
  "honda-pcx-125-2026": {
    "title": "Notre choix pour la ville",
    "text": "Si tes journées se résument à des trajets domicile-travail, des arrêts fréquents et du stationnement dans des espaces étroits, le PCX a beaucoup de sens. Son faible appétit en carburant et ses 30,4 L de rangement sont de vrais avantages. En revanche, si tu passes tous les jours du temps sur voie rapide, la protection d’un Forza sera plus appréciable.",
    "strengths": [
      "133 kg en standard",
      "Consommation annoncée de 2,1 L/100 km",
      "Coffre de 30,4 L et Smart Key"
    ],
    "weaknesses": [
      "Protection au vent limitée",
      "ABS avant seulement selon version documentée",
      "Courroie à prévoir à 24 000 km"
    ],
    "usage": "Pour la ville, les arrêts fréquents et les trajets domicile-travail avec un seul casque.",
    "alternatives": [
      {
        "id": "yamaha-nmax-125-2026",
        "name": "Yamaha NMAX 125",
        "reason": "Pour l’ABS sur les deux roues.",
        "registered": true
      },
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Pour davantage de protection lors de trajets rapides réguliers.",
        "registered": true
      }
    ],
    "advice": "Je choisirais le PCX standard pour un usage presque exclusivement urbain : les 30,4 L sous selle permettent souvent de se passer de top case. Si tu roules fréquemment sous la pluie, le NMAX mérite le supplément éventuel pour son ABS sur les deux roues. En occasion, intègre la révision des 24 000 km au prix négocié si elle n’a pas été faite.",
    "sources": [
      {
        "label": "Bennetts, guide occasion PCX 2021–2026",
        "url": "https://www.bennetts.co.uk/bikesocial/reviews/bikes/honda/pcx125-2021-used-review"
      },
      {
        "label": "Le Repaire des Motards, comparatif 2023",
        "url": "https://www.lerepairedesmotards.com/essais/comparo/honda-pcx-yamaha-nmax-125.php"
      }
    ]
  },
  "honda-forza-125-2026": {
    "title": "Le GT pour rouler toute l’année",
    "text": "Le Forza prend tout son sens quand ton trajet ne se limite plus à la ville. Sa bulle électrique permet d’adapter la protection, son coffre évite souvent d’ajouter un top case et son moteur exploite bien la catégorie 125. Pour cinq kilomètres de ville et des manœuvres répétées, un PCX plus léger te coûtera moins cher à l’achat.",
    "strengths": [
      "Bulle électrique et protection",
      "Coffre annoncé pour deux casques",
      "TFT 5 pouces"
    ],
    "weaknesses": [
      "Poids à l’arrêt",
      "Prix d’achat élevé",
      "Grande révision à chiffrer"
    ],
    "usage": "Pour les déplacements périurbains et les trajets rapides quotidiens, notamment en duo.",
    "alternatives": [
      {
        "id": "yamaha-xmax-125-2026",
        "name": "Yamaha XMAX 125",
        "reason": "Concurrent GT : compare position, amortissement et rangement.",
        "registered": true
      },
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Plus compact pour les petits trajets urbains.",
        "registered": true
      }
    ],
    "advice": "Le Forza est un achat cohérent si tu fais régulièrement de longs trajets, pas uniquement quelques kilomètres en ville. Je partirais sur la version standard si tes deux casques entrent dans le coffre : le supplément Top Box se justifie surtout quand tu dois aussi transporter des affaires. Si la majorité de tes trajets se fait en centre-ville, le PCX est un investissement plus rationnel.",
    "sources": [
      {
        "label": "Bennetts, Forza 2015–2018",
        "url": "https://www.bennetts.co.uk/bikesocial/reviews/bikes/honda/forza-125-2015-review-used-price-spec"
      },
      {
        "label": "1000PS, guide occasion",
        "url": "https://www.1000ps.com/fr-fr/article/3014039/acheter-un-honda-forza-125-doccasion-forces-faiblesses-conseils"
      },
      {
        "label": "Honda France — finitions et tarifs 2026",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-125/specifications-and-price.html"
      }
    ]
  },
  "honda-sh125i-2026": {
    "title": "Un urbain à grandes roues vraiment pratique",
    "text": "Le SH est un excellent candidat si tu veux un plancher plat pour les courses et une position droite pour circuler au quotidien. Les roues de 16 pouces sont intéressantes sur les rues irrégulières. Mais sa selle haute peut gêner les petits gabarits : sur ce point, un SH Mode ou un PCX sera souvent plus rassurant.",
    "strengths": [
      "Roues de 16 pouces",
      "Plancher plat",
      "Rangement de 28 L"
    ],
    "weaknesses": [
      "Hauteur de selle",
      "Protection sur voie rapide",
      "Gros chocs perceptibles"
    ],
    "usage": "Pour la ville, les courses et les trajets avec de nombreux arrêts.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Selle plus basse et budget d’achat plus contenu.",
        "registered": true
      },
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Protection supérieure si tu roules souvent sur voie rapide.",
        "registered": true
      }
    ],
    "advice": "Le SH125i est mon choix si tu transportes régulièrement des courses et souhaites conserver un plancher plat. Les grandes roues sont intéressantes lorsque les rues sont irrégulières. Si tu as du mal à poser les pieds au sol, je privilégierais le SH Mode plutôt que de subir chaque arrêt avec une selle trop haute.",
    "sources": [
      {
        "label": "Honda, dossier SH125i 2020",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/196146/dossier-de-presse-honda-sh125i-2020"
      },
      {
        "label": "Honda SH125i 2026",
        "url": "https://hondanews.eu/eu/en/motorcycles/media/pressreleases/555000"
      },
      {
        "label": "Le Repaire des Motards, essai SH125i 2020",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/honda-sh-125-i.php"
      },
      {
        "label": "Honda — fiche constructeur",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html"
      },
      {
        "label": "Forum Matmut — avis SH125, mai 2026",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/AVIS-SCOOT-HONDA-SH/5598176/571"
      },
      {
        "label": "Forum Matmut — à-coups SH125 2020, juillet 2025",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/PROBLEME-D-A-COUPS/5451873/571"
      }
    ]
  },
  "honda-adv125-2027": {
    "title": "Pour les rues abîmées et les petites routes",
    "text": "L’ADV 125 s’adresse à ceux qui aiment la compacité du PCX mais veulent une position plus droite et une partie-cycle adaptée aux chaussées imparfaites. Les premiers essais sont encourageants sur le confort. Avec 12,5 ch, ce n’est pas un GT puissant pour dépasser sur les grands axes.",
    "strengths": [
      "Position droite",
      "Partie-cycle orientée confort",
      "Coffre annoncé de 29 L"
    ],
    "weaknesses": [
      "Reprises limitées en dépassement",
      "ABS avant",
      "Entretien spécifique non établi"
    ],
    "usage": "Pour les trajets mixtes à rythme modéré et les chaussées irrégulières.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Pour une mécanique mieux documentée et un budget plus contenu.",
        "registered": true
      },
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Pour les longues portions rapides et la protection.",
        "registered": true
      }
    ],
    "advice": "Je retiendrais l’ADV plutôt que le PCX si une bonne partie de ton trajet emprunte des routes abîmées et que tu apprécies une position droite. Pour des rues bien entretenues, le surcoût est moins convaincant. Si tu roules quotidiennement sur des voies rapides, le Forza reste plus adapté : ne choisis pas l’ADV en pensant obtenir les reprises d’un GT de 15 ch.",
    "sources": [
      {
        "label": "Honda France ADV125",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/adv125/overview.html"
      },
      {
        "label": "Bennetts, guide occasion PCX 2021–2026",
        "url": "https://www.bennetts.co.uk/bikesocial/reviews/bikes/honda/pcx125-2021-used-review"
      },
      {
        "label": "1000PS, premier essai ADV125 2027, novembre 2026",
        "url": "https://www.1000ps.com/fr-fr/article/3015097/essai-honda-adv125-2027-plus-de-debattement-plus-de-confort"
      }
    ]
  },
  "yamaha-nmax-125-2026": {
    "title": "Compact, avec l’ABS sur les deux roues",
    "text": "Le NMAX est un choix convaincant pour le quotidien, surtout si tu privilégies le freinage et les manœuvres faciles. Le PCX offre davantage de place sous la selle ; le NMAX répond mieux à ceux qui veulent un ABS avant et arrière dans un petit gabarit. Les grands pilotes devraient vérifier leur position avant de choisir.",
    "strengths": [
      "ABS sur les deux roues",
      "Moteur sobre",
      "Maniabilité urbaine"
    ],
    "weaknesses": [
      "Coffre plus petit que le PCX",
      "Protection modeste sur longue distance",
      "Place limitée pour les grands"
    ],
    "usage": "Pour les trajets urbains fréquents, avec priorité au freinage et à la maniabilité.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Si le coffre et le coût d’usage priment.",
        "registered": true
      },
      {
        "id": "yamaha-xmax-125-2026",
        "name": "Yamaha XMAX 125",
        "reason": "Pour une protection et un rangement de GT.",
        "registered": true
      }
    ],
    "advice": "Je privilégierais le NMAX si tu roules toute l’année en ville : l’ABS sur les deux roues est un argument concret sur chaussée glissante. Je garderais la finition standard pour les déplacements utilitaires, sauf si les équipements du Tech MAX te servent vraiment. Le PCX reste plus logique si tu transportes régulièrement des affaires volumineuses sous la selle.",
    "sources": [
      {
        "label": "Bennetts, NMAX occasion",
        "url": "https://www.bennetts.co.uk/bikesocial/reviews/bikes/yamaha/nmax-125-scooter-used"
      },
      {
        "label": "Moto-Net, campagne Yamaha 2021",
        "url": "https://www.moto-net.com/article/yamaha-rappelle-5434-motos-et-scooters-pour-verifier-les-numeros-de-serie.html"
      },
      {
        "label": "Le Repaire des Motards, essai NMAX Euro 5+",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/yamaha-nmax-125-euro5.php"
      }
    ]
  },
  "yamaha-xmax-125-2026": {
    "title": "Le GT qui évite de transporter un sac",
    "text": "Le XMAX est à considérer si tu transportes beaucoup d’affaires et roules régulièrement hors de la ville. Sa position et ses rangements sont de vrais atouts. L’arrière peut toutefois paraître ferme, notamment en duo, et sa puissance reste celle d’un 125 : ne l’achète pas en attendant les reprises d’un 300.",
    "strengths": [
      "Rangements généreux",
      "Position accueillante",
      "Protection en ville"
    ],
    "weaknesses": [
      "Amortissement arrière sec",
      "Peu de réserve sur voie rapide",
      "167 kg à manœuvrer"
    ],
    "usage": "Pour les trajets quotidiens avec bagages et les déplacements périurbains.",
    "alternatives": [
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Compare puissance, bulle et confort de suspension.",
        "registered": true
      }
    ],
    "advice": "Le XMAX se justifie lorsque tu as besoin de rangement et que tes trajets dépassent la ville. En revanche, si tu roules essentiellement en solo sur des trajets courts, le NMAX sera plus facile à stationner. Pour des portions rapides prolongées en duo, je consacrerais plutôt le budget d’une finition très équipée à une cylindrée supérieure, si ton permis le permet.",
    "sources": [
      {
        "label": "RappelConso France, 29/06/2022",
        "url": "https://rappel.conso.gouv.fr/fiche-rappel/7463/Interne"
      },
      {
        "label": "RappelConso / Safety Gate, lots 2022",
        "url": "https://rappel.conso.gouv.fr/fiche-rappel/48228/Rapex"
      },
      {
        "label": "Forum Matmut, témoignages",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/X-MAX/FIABILITE-YAMAHA/4342534/669"
      },
      {
        "label": "Forum Matmut, expériences contrastées de propriétaires",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/X-MAX/FIABILITE-MARQUE-DE-SCOOTER/5406592/669"
      }
    ]
  },
  "piaggio-medley-125-2026": {
    "title": "L’alternative aux gros GT",
    "text": "Le Medley est intéressant si tu veux la puissance maximale autorisée en 125 sans forcément passer à un gros scooter GT. Ses grandes roues et son coffre généreux le rendent polyvalent. La selle haute et la protection plus limitée qu’un Forza sont les deux points à éprouver sur ton trajet.",
    "strengths": [
      "Grandes roues 16/14 pouces",
      "Moteur 11 kW et deux disques",
      "Coffre généreux annoncé"
    ],
    "weaknesses": [
      "Selle à 799 mm",
      "Plancher à tester pour les gros colis",
      "Forfaits à détailler"
    ],
    "usage": "Pour la ville, les départementales et le transport régulier d’affaires.",
    "alternatives": [
      {
        "id": "honda-sh125i-2026",
        "name": "Honda SH125i",
        "reason": "Autre grande-roue, avec position droite.",
        "registered": false
      },
      {
        "id": "yamaha-nmax-125-2026",
        "name": "Yamaha NMAX 125",
        "reason": "Pour une selle plus basse et davantage d’arrêts urbains.",
        "registered": true
      }
    ],
    "advice": "Le Medley est celui que je regarderais en priorité si tu veux un 125 de 11 kW sans passer au gabarit d’un GT. Son coffre et ses grandes roues font la différence pour un usage quotidien polyvalent. Je ne paierais le supplément de la version S que pour les équipements qui t’intéressent, pas pour les performances. Si tu roules longtemps sur voie rapide, le Forza offre une protection plus adaptée.",
    "sources": [
      {
        "label": "Autorité croate, Safety Gate 2017",
        "url": "https://dirh.gov.hr/safety-gate-rapex/304?pid=635"
      },
      {
        "label": "Bike Reliability, agrégation MOT",
        "url": "https://bikereliability.co.uk/bikes/piaggio/medley-125"
      },
      {
        "label": "DVSA, données MOT officielles",
        "url": "https://open.data.dvsa.gov.uk/mot-anonymised/index.html"
      },
      {
        "label": "ADAC, essai Medley deuxième génération",
        "url": "https://www.adac.de/rund-ums-fahrzeug/zweirad/motorrad-roller/roller/piaggio-medley-125/"
      },
      {
        "label": "Piaggio, version 2025",
        "url": "https://www.piaggio.com/en_EN/models/medley/medley-125-4s4v-2025/"
      }
    ]
  },
  "honda-forza-350-2026": {
    "title": "Le bon compromis pour les trajets rapides",
    "text": "Le Forza 350 offre une réserve de puissance appréciable pour s’insérer et dépasser sans passer au poids d’un maxi-scooter. La bulle électrique et la position détendue sont particulièrement utiles si tu roules loin et souvent. Sur une mauvaise chaussée, les essais montrent un confort de suspension moins convaincant.",
    "strengths": [
      "Bulle électrique",
      "Position détendue",
      "Moteur souple",
      "Rangement pour deux casques selon leur forme"
    ],
    "weaknesses": [
      "Suspensions sur route abîmée",
      "Reprises à haute vitesse",
      "Freinage à rythme soutenu"
    ],
    "usage": "Pour les trajets rapides réguliers, le duo et les longs déplacements quotidiens.",
    "alternatives": [
      {
        "id": "honda-adv350-2026",
        "name": "Honda ADV 350",
        "reason": "Même moteur, train avant plus tolérant sur chaussée dégradée et position plus haute.",
        "registered": true
      }
    ],
    "advice": "Pour un trajet quotidien comportant de longues portions rapides, le Forza 350 me paraît plus rationnel qu’un maxi-scooter de 750 cm³ : tu bénéficies d’une réserve de puissance sans porter le même poids à chaque arrêt. Si ton trajet est surtout constitué de chaussées dégradées, je privilégierais l’ADV 350. Le choix se joue davantage sur la partie-cycle et la protection que sur le moteur.",
    "sources": []
  },
  "honda-adv350-2026": {
    "title": "Pour les routes qui ne sont pas toujours parfaites",
    "text": "Face au Forza 350, l’ADV privilégie la position de conduite, le train avant et la polyvalence sur les petites routes. Le moteur offre des relances souples sans alourdir inutilement le scooter. Son guidon large et sa selle haute demandent toutefois plus d’attention en ville.",
    "strengths": [
      "Train avant rassurant",
      "Position haute",
      "Reprises souples",
      "Coffre de 48 L"
    ],
    "weaknesses": [
      "Arrière ferme",
      "Guidon large",
      "Protection au vent moindre",
      "Selle de 795 mm"
    ],
    "usage": "Pour les déplacements mixtes et les routes secondaires irrégulières.",
    "alternatives": [
      {
        "id": "honda-forza-350-2026",
        "name": "Honda Forza 350",
        "reason": "Même moteur, meilleure protection pour les portions rapides répétées.",
        "registered": true
      }
    ],
    "advice": "Je choisirais l’ADV 350 plutôt que le Forza si mes trajets alternaient centre-ville et petites routes abîmées. Son intérêt tient au train avant et à la position de conduite, pas à une puissance supérieure. Pour de longues distances sur autoroute, je donnerais la priorité à la protection du Forza. En stationnement serré, le guidon large de l’ADV peut aussi devenir un inconvénient quotidien.",
    "sources": []
  },
  "honda-forza-750-2026": {
    "title": "Un vrai GT pour les gros rouleurs",
    "text": "Le Forza 750 est intéressant si tu alternes bouchons, voies rapides et longs trajets : le bicylindre et la boîte DCT rendent les relances agréables sans embrayage manuel. Mais ses 236 kg se font sentir à l’arrêt, et son coffre est modeste pour un GT. Un 350 reste souvent plus judicieux pour la ville seule.",
    "strengths": [
      "Protection et bulle électrique",
      "Bicylindre et DCT",
      "Selle à 790 mm"
    ],
    "weaknesses": [
      "236 kg à déplacer",
      "Coffre de 22 L"
    ],
    "usage": "Pour les longs trajets rapides et les conducteurs recherchant l’agrément d’un bicylindre.",
    "alternatives": [
      {
        "id": "honda-x-adv-750-2026",
        "name": "Honda X-ADV 750",
        "reason": "Pour davantage de polyvalence sur les routes secondaires et irrégulières.",
        "registered": true
      }
    ],
    "advice": "Si tu fais beaucoup d’autoroute ou de longs trajets en duo, le bicylindre et la DCT du Forza 750 justifient son gabarit. Pour un usage surtout urbain, je choisirais le 350 : les 236 kg du 750 et l’entretien supplémentaire de la chaîne sont difficiles à justifier. Prévois un top case si tu voyages à deux, car les 22 L sous selle sont vite occupés.",
    "sources": []
  },
  "honda-x-adv-750-2026": {
    "title": "Pour varier les routes, pas pour franchir",
    "text": "Le X-ADV a du sens si tu veux le confort d’une transmission automatique et une partie-cycle adaptée aux routes secondaires. La position haute et le bicylindre rendent la conduite agréable, mais son poids et sa selle imposante compliquent les manœuvres. Ce n’est pas un trail léger de franchissement.",
    "strengths": [
      "Partie-cycle polyvalente",
      "Position haute",
      "Agrément du bicylindre et de la DCT"
    ],
    "weaknesses": [
      "237 kg et selle de 820 mm",
      "Protection moins enveloppante",
      "Coffre modeste"
    ],
    "usage": "Pour les trajets mixtes, les petites routes et les longues sorties à rythme varié.",
    "alternatives": [
      {
        "id": "honda-forza-750-2026",
        "name": "Honda Forza 750",
        "reason": "Pour davantage de protection et une selle plus basse sur les trajets autoroutiers.",
        "registered": true
      }
    ],
    "advice": "Le X-ADV est pertinent si tu veux une conduite proche d’une moto, sans embrayage manuel, et que tu empruntes souvent des routes secondaires. Pour la ville seule, l’ADV 350 serait mon choix : moins de masse à déplacer et un coffre plus pratique. Pour voyager principalement sur autoroute, le Forza 750 est à privilégier pour sa protection. N’achète pas le X-ADV uniquement pour son allure de trail.",
    "sources": []
  },
  "aprilia-sr-gt": {
    "title": "Un 125 pour sortir du centre-ville",
    "text": "Le SR GT est intéressant si tes trajets alternent ville, petites routes et revêtements irréguliers. Sa puissance proche de 15 ch le distingue des petits urbains. Ne confonds pas allure adventure et suspension forcément moelleuse : les essais de l’ancienne version invitaient déjà à vérifier le confort. La génération 2027 mérite un nouvel essai.",
    "strengths": [
      "Puissance proche de 15 ch",
      "Réservoir de 9 L",
      "Partie-cycle orientée trajets mixtes"
    ],
    "weaknesses": [
      "Protection des jambes limitée sur la génération 2022",
      "Confort arrière à éprouver",
      "Rangement et transmission 2027 à confirmer en usage réel"
    ],
    "usage": "Pour les trajets entre ville et petites routes, lorsque le plaisir de conduite compte autant que la praticité.",
    "alternatives": [
      {
        "id": "piaggio-medley-125-2026",
        "name": "Piaggio Medley 125",
        "reason": "À privilégier si tu transportes quotidiennement un casque et des affaires : un scooter à grandes roues davantage orienté vers l’usage utilitaire.",
        "registered": true
      },
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "À privilégier si tu passes beaucoup de temps sur voie rapide : sa bulle et sa protection répondent mieux à cet usage.",
        "registered": true
      }
    ],
    "advice": "Je choisirais le SR GT pour des trajets mêlant ville et petites routes, plutôt que pour son seul look adventure. Si tu transportes un ordinateur, un casque et des affaires tous les jours, le Medley est plus orienté vers cet usage. Pour de longues portions rapides, je privilégierais la protection du Forza 125. En occasion, un SR GT bien entretenu peut être plus intéressant que le millésime 2027 si les nouveautés ne répondent pas à un besoin réel.",
    "sources": [
      {
        "label": "Piaggio Group, lancement SR GT",
        "url": "https://wide.piaggiogroup.com/en/articles/products/aprilia-sr-gt-the-first-urban-adventure-scooter-by-aprilia/index.html"
      },
      {
        "label": "Bike Reliability, MOT SR GT",
        "url": "https://bikereliability.co.uk/bikes/aprilia/sr-gt-125"
      },
      {
        "label": "Le Repaire des Motards, essai SR GT 2022",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/aprilia-sr-gt-125.php"
      },
      {
        "label": "Discussion propriétaires, fiabilité",
        "url": "https://forum-auto.matmut.fr/forum/APRILIA/SR/QUELLE-FIABILITE-POUR-UN-SR-GT-125/5521687/24274"
      },
      {
        "label": "Essai 2022, consommation",
        "url": "https://www.asso-scooter.org/Essai-Aprilia-SR-GT-taille-mini"
      },
      {
        "label": "Retour utilisateur autodéclaré 2024",
        "url": "https://www.reddit.com/r/scooters/comments/1dw34fy/"
      },
      {
        "label": "Essai coffre 2022",
        "url": "https://www.motomag.com/essai-aprilia-sr-gt-125-un-vrai-seducteur/"
      },
      {
        "label": "Annonce officielle EICMA 2026",
        "url": "https://www.aprilia.com/en_EN/aprilia-world/events-aprilia/news-2027/"
      },
      {
        "label": "Présentation des évolutions 2027",
        "url": "https://www.lerepairedesmotards.com/actualites/2026/scooter-aprilia-sr-gt-125-2027.php"
      }
    ]
  },
  "honda-sh-mode": {
    "title": "Petit gabarit, grandes roues",
    "text": "Le SH Mode est particulièrement pertinent pour ceux qui recherchent un scooter facile à manier plutôt qu’une longue liste d’équipements. Sa selle basse et son plancher plat simplifient les courses et les arrêts. Le petit coffre et le freinage combiné sans ABS sont les compromis à accepter.",
    "strengths": [
      "Plancher plat",
      "Selle basse",
      "118 kg",
      "TFT et connexion annoncés en 2027"
    ],
    "weaknesses": [
      "CBS sans ABS",
      "Coffre de 18,5 L",
      "Peu de retours longue durée"
    ],
    "usage": "Pour les petits trajets urbains, les courses et les conducteurs recherchant une selle basse.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Pour davantage de rangement et l’ABS avant si le plancher plat n’est pas essentiel.",
        "registered": true
      }
    ],
    "advice": "Je privilégierais le SH Mode si tes critères principaux sont les appuis au sol, le plancher plat et la facilité de stationnement. N’ajoute pas un gros top case par réflexe : il réduit une partie de l’intérêt de ce petit gabarit. Si tu roules régulièrement sur des axes rapides ou sous la pluie, le NMAX, avec son ABS sur les deux roues, mérite une comparaison sérieuse.",
    "sources": [
      {
        "label": "Honda — dossier de presse SH Mode 2027",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/586974/dossier-de-presse-honda-sh-mode-125-2027"
      },
      {
        "label": "Honda France, SH Mode",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh-mode-125/overview.html"
      },
      {
        "label": "Honda — fiche constructeur",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh-mode-125/specifications.html"
      }
    ]
  },
  "yamaha-rayzr": {
    "title": "La légèreté avant les chevaux",
    "text": "À 99 kg, le RayZR est vraiment intéressant si tu dois sortir ton scooter d’un garage étroit ou le déplacer souvent à la main. Son moteur de 8,2 ch est adapté aux petits trajets urbains, pas aux dépassements répétés sur les grands axes. L’absence d’ABS mérite aussi d’être prise en compte.",
    "strengths": [
      "99 kg tous pleins faits",
      "Consommation annoncée de 1,8 L/100 km",
      "Prix d’achat contenu"
    ],
    "weaknesses": [
      "Pas d’ABS",
      "Puissance modeste",
      "Retours longue durée français insuffisants"
    ],
    "usage": "Pour les déplacements courts en ville et les stationnements difficiles.",
    "alternatives": [
      {
        "id": "honda-sh-mode",
        "name": "Honda SH Mode",
        "reason": "Pour un plancher plat et plus de puissance, avec un gabarit plus lourd.",
        "registered": false
      }
    ],
    "advice": "Le RayZR est intéressant pour ses 99 kg si tu dois le déplacer à la main chaque jour. En occasion, vérifie auprès de Yamaha si le numéro de série est concerné par la campagne de rappel du frein avant. Pour les voies rapides régulières, un 125 plus puissant avec ABS, comme le NMAX, sera plus adapté.",
    "sources": [
      {
        "label": "HT Auto, 45 000 km déclarés",
        "url": "https://auto.hindustantimes.com/new-bikes/yamaha/rayzr125/user-reviews/long-term-reliability-a-detailed-view-68c806cb14370eb05e9ca384"
      },
      {
        "label": "HT Auto, 15 000 km déclarés",
        "url": "https://auto.hindustantimes.com/new-bikes/yamaha/rayzr125/user-reviews/my-detailed-1-year-experience-690cbefdfb7cc090367ed340"
      },
      {
        "label": "Reddit Inde, réfection moteur déclarée",
        "url": "https://www.reddit.com/r/indianbikes/comments/1upz5uk/yamaha_rayzr_125_2021_engine_rebuild_after/"
      },
      {
        "label": "Témoignage individuel, utilisateur italien RayZR européen 2025 Euro 5+, 20 000 km",
        "url": "https://www.reddit.com/r/indianbikes/comments/1towsu0/how_is_yamaha_rayzr_125_fi_hybrid/"
      },
      {
        "label": "Essai européen, 2026",
        "url": "https://www.1000ps.com/fr-fr/article/3014217/test-du-yamaha-rayzr-verification-dun-scooter-125cc-abordable"
      },
      {
        "label": "RappelConso, référence SR/00712/26, 13 mars 2026, mise à jour 4 septembre 2026 ; période d'identification 01/01/2024–30/09/2025",
        "url": "https://rappel.conso.gouv.fr/fiche-rappel/49399/rapex"
      },
      {
        "label": "Yamaha France, présentation RayZR",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/urban-mobility/pdp/rayzr/"
      },
      {
        "label": "Yamaha France, présentation RayZR — lien complémentaire",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/urban-mobility/pdp/rayzr-2026/"
      },
      {
        "label": "QJMotor France, version Euro 5 et caractéristiques",
        "url": "https://qjmotor.fr/product/ltr-125-qjmotor-scooter/"
      }
    ]
  },
  "piaggio-liberty": {
    "title": "Le plancher plat qui facilite le quotidien",
    "text": "Le Liberty garde un intérêt très concret : grandes roues, plancher plat et moteur refroidi par air, sans circuit de refroidissement à entretenir. C’est un bon choix pour faire les courses ou aller travailler en ville. Son coffre limité peut toutefois imposer un top case dès l’achat.",
    "strengths": [
      "Plancher plat",
      "Grandes roues",
      "ABS avant",
      "Refroidissement par air"
    ],
    "weaknesses": [
      "Coffre limité",
      "Protection à évaluer pour les grands axes"
    ],
    "usage": "Pour les courses, le centre-ville et les petits trajets domicile-travail.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Si tu veux ranger un intégral et des affaires sous la selle.",
        "registered": true
      }
    ],
    "advice": "Je choisirais le Liberty pour sa position droite, ses grandes roues et son plancher plat, à condition que le coffre ne soit pas un critère central. Si tu dois ajouter un top case dès l’achat, compare le prix équipé à celui du PCX, dont le coffre sous selle peut éviter cet achat. Pour les courses régulières, le Liberty conserve toutefois l’avantage du plancher plat.",
    "sources": [
      {
        "label": "Piaggio France, Liberty 2025",
        "url": "https://www.piaggio.com/fr_FR/models/liberty/liberty-125-4t3v-2025/"
      },
      {
        "label": "1000PS, essai Liberty 2025",
        "url": "https://www.1000ps.com/fr-fr/article/3012461/essai-piaggio-liberty-125-modele-2025"
      },
      {
        "label": "Piaggio — fiche constructeur",
        "url": "https://www.piaggio.com/fr_FR/configurator/liberty/"
      },
      {
        "label": "Forum Matmut — fiabilité du Liberty, août 2025",
        "url": "https://forum-auto.matmut.fr/forum/PIAGGIO/LIBERTY/FIABILITE-ET-CONSO/5471611/493"
      }
    ]
  },
  "zontes-125-x": {
    "title": "Beaucoup d’équipement dans un petit gabarit",
    "text": "Le 125 X mérite un essai si tu veux un scooter urbain puissant, bien équipé et facile à ranger. Son ABS double canal, son antipatinage et son coffre généreux le distinguent des petits 125. En revanche, la protection au vent est modeste et la jeunesse du modèle ne permet pas encore de juger sa longévité.",
    "strengths": [
      "Équipement de freinage et antipatinage",
      "15 ch annoncés",
      "Coffre testé avec deux intégraux"
    ],
    "weaknesses": [
      "Protection au vent limitée",
      "Poids et consommation à qualifier",
      "Recul à fort kilométrage"
    ],
    "usage": "Pour les trajets urbains avec priorité à l’équipement et aux performances de la catégorie 125.",
    "alternatives": [
      {
        "id": "yamaha-nmax-125-2026",
        "name": "Yamaha NMAX 125",
        "reason": "Pour comparer deux urbains avec ABS double canal et le service local.",
        "registered": true
      }
    ],
    "advice": "Avec ses 15 ch annoncés et ses aides au freinage, le 125 X mérite un essai. Pour ton budget carburant, pars plutôt du relevé individuel à 2,8 L/100 km que de la valeur homologuée de 1,8. Si le scooter est ton seul moyen de déplacement, le suivi par un atelier proche compte aussi : nous manquons encore de recul sur les immobilisations à fort kilométrage.",
    "sources": [
      {
        "label": "Zontes France, 125 X",
        "url": "https://www.zontes.fr/scooter-125cc/125-x/"
      },
      {
        "label": "Motociclismo Espagne, essai 2026",
        "url": "https://www.motociclismo.es/pruebas/zontes-125x-nuevo-scooter-con-altas-perspectivas-exito_327424_102.html"
      },
      {
        "label": "Motociclismo, essai 2026",
        "url": "https://www.motociclismo.es/pruebas/zontes-125x-nuevo-scooter-con-altas-perspectivas-exito_327424_102_amp.html"
      },
      {
        "label": "Zontes Espagne — consommation homologuée",
        "url": "https://zontesmotos.es/modelo/125x/"
      },
      {
        "label": "Propriétaire espagnol, bilan du 22 novembre 2026, 1 000 km, consommation calculée aux pleins",
        "url": "https://foro125.com/threads/zontes-125x-por-fdx.21816/page-2"
      },
      {
        "label": "Essai espagnol de lancement 2026, ergonomie, moteur, coffre et protection",
        "url": "https://www.moto1pro.com/pruebas-motos/zontes-125-x-15-cv-15-kg-menos-y-2688-euros-madera-de-superventas"
      }
    ]
  },
  "voge-sr1": {
    "title": "Un urbain à considérer face aux références japonaises",
    "text": "Le SR1 combine un coffre de 29 L et l’ABS sur les deux roues, deux arguments solides pour le quotidien. Il faut toutefois comparer le coût d’entretien, pas uniquement l’équipement au prix d’achat. Des propriétaires ont évoqué des bruits ou vibrations sur certains exemplaires : cela justifie un essai attentif, pas une condamnation du modèle.",
    "strengths": [
      "ABS double canal",
      "Coffre annoncé de 29 L",
      "Selle de 775 mm"
    ],
    "weaknesses": [
      "Bruits ou vibrations signalés ponctuellement",
      "Coût d’usage à comparer",
      "Poids annoncé sans essence"
    ],
    "usage": "Pour la ville et les trajets quotidiens avec priorité à l’équipement.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Si la sobriété et le coût d’usage passent avant l’équipement.",
        "registered": true
      }
    ],
    "advice": "Je retiendrais le SR1 si son équipement et son prix neuf sont sensiblement plus intéressants que ceux du PCX. Sur 30 000 km, le budget atelier estimé à 1 650 € mérite cependant d’être intégré au prix d’achat. Si l’écart de prix est faible et que tu roules beaucoup, je privilégierais la sobriété du PCX. Le SR1 garde l’avantage pour qui souhaite l’ABS sur les deux roues.",
    "sources": [
      {
        "label": "Voge, historique constructeur",
        "url": "https://www.vogeglobal.com/about-voge"
      },
      {
        "label": "Xcar Chine, lancement SR150GT 2022",
        "url": "https://info.xcar.com.cn/202206/news_2066931_1.html"
      },
      {
        "label": "Forum Voge Espagne, plusieurs messages",
        "url": "https://www.forovoge.com/Foro/Debate/ruido-vibraciones-en-tren-delantero-sin-solucion/"
      },
      {
        "label": "Témoignage propriétaire, 7200 km déclarés",
        "url": "https://www.motosiklet.net/forum/konu/voge-sr1-sorunlari-hakkinda.224489/"
      },
      {
        "label": "Voge — fiche constructeur",
        "url": "https://vogefrance.fr/product/sr1/"
      }
    ]
  },
  "voge-sr16": {
    "title": "Pour les grandes roues et le coffre supplémentaire",
    "text": "Le SR16 mérite d’être comparé au SH125i si tu transportes souvent des affaires. Les grandes roues, le top case de 34 L dans l’offre étudiée et la place passager sont utiles au quotidien. L’espace pour les pieds et le coffre sous selle sont moins convaincants dans les essais.",
    "strengths": [
      "Top case de 34 L",
      "Grandes roues",
      "Espace passager apprécié"
    ],
    "weaknesses": [
      "Place pour les pieds limitée",
      "Coffre sous selle à tester",
      "Budget de révisions à confirmer"
    ],
    "usage": "Pour les trajets urbains avec bagages et les déplacements réguliers en duo.",
    "alternatives": [
      {
        "id": "honda-sh125i-2026",
        "name": "Honda SH125i",
        "reason": "Compare deux grandes-roues, en tenant compte du rangement équipé et de l’entretien.",
        "registered": false
      }
    ],
    "advice": "Je regarderais le SR16 en priorité si tu transportes régulièrement des affaires avec un passager et que le top case de 34 L est bien compris dans le prix. Si le transport se fait surtout sur le plancher, je privilégierais le SH125i, plus orienté vers les courses. À prix équipé comparable, tiens compte du budget atelier et de la disponibilité des pièces : le top case seul ne doit pas décider de ton achat.",
    "sources": [
      {
        "label": "Voge, historique constructeur",
        "url": "https://www.vogeglobal.com/about-voge"
      },
      {
        "label": "Voge France SR16",
        "url": "https://vogefrance.fr/product/sr16/"
      },
      {
        "label": "Urbaanews, essai SR16 2026",
        "url": "https://urbaanews.com/voge-sr16-125-scooter-grande-roue-prix-2026/"
      }
    ]
  },
  "voge-sr1-adv": {
    "title": "La bulle électrique fait la différence",
    "text": "La bulle électrique est le principal intérêt du SR1 ADV face au SR1 classique. Elle adapte la protection, mais un propriétaire de 1,77 m reçoit encore du vent sur le casque en position haute. Ne compte pas sur elle pour remplacer la protection d’un grand GT. La selle à 810 mm et le volume sous selle, distinct des 29 L cumulés annoncés, sont aussi à prendre en compte.",
    "strengths": [
      "Bulle électrique",
      "Position droite",
      "Espace passager"
    ],
    "weaknesses": [
      "Selle haute",
      "Volume sous selle seul non chiffré",
      "Peu de recul sur la durée"
    ],
    "usage": "Pour les trajets mixtes où la protection réglable apporte un vrai bénéfice.",
    "alternatives": [
      {
        "id": "voge-sr1",
        "name": "Voge SR1",
        "reason": "Si tu n’as pas besoin de la bulle électrique au quotidien.",
        "registered": false
      }
    ],
    "advice": "Si tu roules essentiellement en ville, le SR1 classique suffit souvent. Sur le SR1 ADV, essaie les deux positions de la bulle à ton allure habituelle et vérifie le rangement de ton casque : ce sont ces deux détails qui déterminent si le supplément te sera utile.",
    "sources": [
      {
        "label": "Voge France SR1 ADV",
        "url": "https://vogefrance.fr/product/sr1-adv/"
      },
      {
        "label": "Forum Voge Espagne, plusieurs messages",
        "url": "https://www.forovoge.com/Foro/Debate/ruido-vibraciones-en-tren-delantero-sin-solucion/"
      },
      {
        "label": "Urbaanews, essai SR1 ADV",
        "url": "https://urbaanews.com/voge-sr1-adv-125-essai-scooter-urbain/"
      },
      {
        "label": "Propriétaire allemand, 1 150 km, 14 mai 2026, message édité le 22 octobre",
        "url": "https://www.voge-forum.de/viewtopic.php?t=1793"
      },
      {
        "label": "Propriétaire français, bilan du 27 juillet 2026 à plus de 1 200 km",
        "url": "https://forum-auto.caradisiac.com/topic/671352-pr%C3%A9sentation-voge-sr1-adv-125-2e-chinoiserie-%F0%9F%9B%B5/page/2/"
      }
    ]
  },
  "qjmotor-fort-n": {
    "title": "Un GT généreusement équipé, mais à comparer sur la durée",
    "text": "Si tu transportes régulièrement un casque et des affaires, le Fort N est une alternative intéressante aux GT japonais. Le top case de 45 L fourni dans l’offre française évite un achat supplémentaire. Sous la selle, un essai a logé un intégral et un jet : ne compte pas d’emblée sur deux intégraux. Avec 160 kg annoncés, il faut accepter le gabarit d’un GT ; le coût exact des révisions et la longévité restent à documenter.",
    "strengths": [
      "Top case de 45 L de série",
      "Bulle électrique réglable",
      "ABS double canal et antipatinage"
    ],
    "weaknesses": [
      "160 kg à manœuvrer",
      "Coût des révisions encore incertain",
      "Peu de recul sur la longévité"
    ],
    "usage": "Pour les longs trajets quotidiens avec bagages, les voies rapides et les déplacements en duo.",
    "alternatives": [
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Un GT de référence avec bulle électrique et coffre généreux. Compare la version Top Box et les tarifs des révisions, pas seulement le prix de départ.",
        "registered": true
      }
    ],
    "advice": "Compare le prix du Fort N déjà équipé avec celui du Forza Top Box. Si tu gardes ton scooter plusieurs années, ajoute le budget d’entretien : le calendrier et les tarifs français du Fort N ne sont pas encore suffisamment établis pour promettre une économie.",
    "sources": [
      {
        "label": "Moto125.cc, premier contact Fort N",
        "url": "https://www.moto125.cc/scooter-gt-qj-motor-fort-125-n"
      },
      {
        "label": "QJMotor Espagne, gamme 125",
        "url": "https://qjmotor.es/"
      },
      {
        "label": "Motojornal Portugal, essai Fort N 2026",
        "url": "https://motojornal.pt/teste-qj-motor-fort-125n-fort-no-equipamento/"
      },
      {
        "label": "QJMotor — fiche constructeur",
        "url": "https://qjmotor.fr/product/fort-125-n/"
      },
      {
        "label": "Essai espagnol, 9 décembre 2025",
        "url": "https://www.motorbikemag.es/prueba-qj-fort-125n-un-gt-para-todos/"
      },
      {
        "label": "Essai espagnol, confort, coffre intégral + jet",
        "url": "https://soymotero.net/pruebas/prueba-qj-motor-fort-125n/"
      },
      {
        "label": "Présentation et essai du système microhybride espagnol",
        "url": "https://motosx1000.com/qjmotor-fort-125n-el-scooter-mild-hybrid-que-desafia-al-segmento-125/"
      },
      {
        "label": "Témoignage individuel, 27 novembre 2026, Espagne",
        "url": "https://foro125.com/threads/qj-fort-125n.21861/"
      }
    ]
  },
  "qjmotor-atr": {
    "title": "Une alternative pour les trajets mixtes",
    "text": "L’ATR s’adresse à ceux qui veulent un 125 plus polyvalent qu’un petit urbain, avec une protection modulable et un moteur proche de 15 ch. En revanche, le rangement sous selle est limité dans les essais. Si tu transportes tous les jours un intégral et des affaires, le top case devient un vrai critère de choix.",
    "strengths": [
      "Top case",
      "Protection modulable",
      "Positionnement crossover"
    ],
    "weaknesses": [
      "Coffre sous selle limité selon l’essai",
      "Millésime et homologation à vérifier",
      "Entretien CVT incertain"
    ],
    "usage": "Pour les trajets urbains et périurbains avec besoin de protection et de bagages.",
    "alternatives": [
      {
        "id": "aprilia-sr-gt",
        "name": "Aprilia SR GT",
        "reason": "Compare l’amortissement, la protection et la capacité de rangement réelle.",
        "registered": false
      }
    ],
    "advice": "L’ATR se défend sur les trajets mêlant ville et départementales, surtout si tu utilises le top case et la bulle. Sur l’ancien modèle, deux retours trouvent l’ABS un peu trop intrusif et un essai relève environ 100 km/h au compteur : si tu passes beaucoup de temps sur voie rapide, un GT mieux adapté à cet usage mérite aussi ton attention. Ces observations ne sont pas encore confirmées sur l’Euro 5+ français.",
    "sources": [
      {
        "label": "QJMotor Espagne, gamme 125",
        "url": "https://qjmotor.es/"
      },
      {
        "label": "QJMotor France ATR",
        "url": "https://qjmotor.fr/product/atr-125/"
      },
      {
        "label": "Scooter 3 Roues, présentation ATR France",
        "url": "https://scooter-3-roues.com/scooters-3-et-2-roues-a-la-une/scooter-atr-125-qj-motors-un-adn-de-crossover"
      },
      {
        "label": "Témoignage italien autodéclaré daté du 18 juin 2024, environ 1 000 km",
        "url": "https://www.moto.it/social/recensioni/qj-motor/atr-125"
      },
      {
        "label": "Essai longue durée italien, 29 août 2024",
        "url": "https://www.dueruote.it/prove/anteprime/2024/08/29/un-estate-con-il-qj-motor-atr-125.html"
      }
    ]
  },
  "qjmotor-ltr": {
    "title": "Un plancher plat avec un moteur plus ambitieux",
    "text": "Le LTR intéresse ceux qui veulent la praticité d’un plancher plat sans renoncer à la puissance d’un 125 proche de 15 ch. Les essais soulignent ses relances, mais le coffre sous selle est petit. Il faut aussi vérifier la disponibilité de la version française, notamment si tu cherches un véhicule neuf en 2027.",
    "strengths": [
      "Plancher plat",
      "Vivacité relevée en essai"
    ],
    "weaknesses": [
      "Coffre sous selle limité",
      "Équipement et disponibilité France à confirmer",
      "Recul insuffisant"
    ],
    "usage": "Pour les trajets urbains avec arrêts fréquents et besoin de relances.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Si le rangement sous selle importe davantage que le plancher plat.",
        "registered": true
      }
    ],
    "advice": "Le LTR est pertinent si tu veux un plancher plat et un moteur puissant pour la catégorie. Pour de petits trajets de centre-ville, je privilégierais toutefois le SH Mode si la facilité de manœuvre compte davantage que les relances. Si tu dois ranger un casque intégral chaque jour, le PCX peut éviter de monter un top case. Je ne retiendrais le LTR qu’avec une version française et une disponibilité des pièces clairement établies.",
    "sources": [
      {
        "label": "QJMotor Espagne, gamme 125",
        "url": "https://qjmotor.es/"
      },
      {
        "label": "QJMotor France LTR",
        "url": "https://qjmotor.fr/product/ltr-125-qjmotor-scooter/"
      },
      {
        "label": "Solo Moto, essai LTR/MTX 2024",
        "url": "https://www.mundodeportivo.com/solomoto/pruebas-motos/20240423/1002233317/prueba-qjmotor-mtx-125-ltr-125-gente-viene-fuerte.html"
      }
    ]
  },
  "sym-jet-x": {
    "title": "Un urbain sportif à essayer avant de choisir",
    "text": "Le Jet X a des arguments pour le quotidien : un gabarit urbain, une conduite dynamique et un freinage apprécié lors des essais de la version ABS. Il faut néanmoins vérifier le coût des interventions sur la transmission. Des retours étrangers font état de réparations moteur à fort kilométrage, sans établir de défaut généralisé.",
    "strengths": [
      "Maniabilité",
      "Freinage progressif en version ABS"
    ],
    "weaknesses": [
      "Configuration de freinage à vérifier",
      "Calendrier français à confirmer",
      "Recul local insuffisant"
    ],
    "usage": "Pour la ville et les trajets quotidiens où l’agilité est prioritaire.",
    "alternatives": [
      {
        "id": "yamaha-nmax-125-2026",
        "name": "Yamaha NMAX 125",
        "reason": "Compare deux urbains compacts et le freinage selon la version.",
        "registered": true
      }
    ],
    "advice": "Je considérerais le Jet X si tu veux un urbain au comportement dynamique et que la version proposée dispose bien de l’ABS. Face au NMAX, je comparerais les tarifs des grosses révisions autant que le prix neuf. En occasion, un exemplaire avec factures complètes vaut mieux qu’une affaire affichant un kilométrage faible mais sans historique, notamment à l’approche des échéances de transmission.",
    "sources": [
      {
        "label": "Caradisiac, lancement 125 France",
        "url": "https://www.caradisiac.com/nouveaute-2021-sym-jet-x-125-l-urbain-sportif-188959.htm"
      },
      {
        "label": "MForce/SYM, lancement 150 Malaisie",
        "url": "https://www.sym.mforce.my/news/list/2021/SYMJETX150HASBEENOFFICIALLYLAUNCHEDINTHEMALAYSIANMARKET/"
      },
      {
        "label": "Témoignage propriétaire, 49600 km déclarés",
        "url": "https://www.sikayetvar.com/sym-motor/sym-jet-x-125de-iki-kez-krank-arizasi-ve-garanti-disi-masraflar"
      },
      {
        "label": "Urbaanews, essai Jet X 2022",
        "url": "https://urbaanews.com/essai-sym-jet-x-125-style-et-compacite-assumes/"
      },
      {
        "label": "SYM — fiche constructeur",
        "url": "https://www.symfrance.com/fr/models/jet-x-125-abs-tcs-e5.html"
      }
    ]
  },
  "sym-adx": {
    "title": "Pour espacer les passages à la pompe",
    "text": "Le réservoir de 15 L est le véritable argument de l’ADX pour ceux qui roulent beaucoup. Son positionnement crossover et sa dotation en aides à la conduite sont intéressants pour des trajets variés. Mais à 153 kg à vide et avec une selle haute, il n’est pas le plus pratique pour les stationnements exigus.",
    "strengths": [
      "Réservoir de 15 L",
      "Positionnement trajets variés"
    ],
    "weaknesses": [
      "Selle haute",
      "Gabarit à éprouver",
      "Top case non compris",
      "Coût des révisions encore inconnu"
    ],
    "usage": "Pour les trajets mixtes réguliers et les conducteurs qui veulent espacer les ravitaillements.",
    "alternatives": [
      {
        "id": "voge-sr1-adv",
        "name": "Voge SR1 ADV",
        "reason": "Pour comparer un crossover moins centré sur l’autonomie, sans confondre les conventions de poids.",
        "registered": false
      }
    ],
    "advice": "Si tu accumules les kilomètres, les 15 L du réservoir font vraiment la différence. En revanche, pour cinq kilomètres de ville, tu profites peu de cette autonomie et tu dois quand même manœuvrer un scooter imposant. Compare-le au SR1 ADV si la protection au vent compte autant que la fréquence des pleins.",
    "sources": [
      {
        "label": "Le Repaire des Motards, lancement 2023",
        "url": "https://www.lerepairedesmotards.com/actualites/2023/scooter-sym-adx-125.php"
      },
      {
        "label": "SYM France ADX",
        "url": "https://www.symfrance.com/fr/models/adx-125-abs-e5_.html"
      },
      {
        "label": "Témoignage de propriétaire turc à 21 000 km, juillet 2025, extrait indexé (ouverture directe non disponible)",
        "url": "https://www.reddit.com/r/motorsikleTR/comments/1lr02yr/"
      },
      {
        "label": "Propriétaire portugais, modèle 2026, comparaison d'achat et usage",
        "url": "https://clubeportuguesmaxiscooters.org/forum/index.php/topic,41707.0.html"
      },
      {
        "label": "Avis clients diffusés par le réseau britannique, 1 et 2 juin 2026, kilométrage non précisé",
        "url": "https://symuk.co.uk/model/2025-sym-adx-125cc-lc-1388/pmw-scooters-bikes-54"
      },
      {
        "label": "Voge France, caractéristiques et équipements",
        "url": "https://vogefrance.fr/product/sr1-adv/"
      },
      {
        "label": "Essai français 2026, ergonomie, consommation et freinage",
        "url": "https://urbaanews.com/voge-sr1-adv-125-essai-scooter-urbain/"
      }
    ]
  },
  "kymco-sky-town": {
    "title": "Un scooter pensé pour partir déjà équipé",
    "text": "Le Sky Town est intéressant pour ceux qui souhaitent une bulle haute et un top case sans multiplier les achats d’accessoires. Son équilibre est apprécié en essai, mais les grands gabarits doivent tester leur place. Le freinage CBS de la version française étudiée est moins rassurant qu’un ABS sur chaussée glissante.",
    "strengths": [
      "Bulle haute et coffre documentés",
      "Équilibre apprécié en essai"
    ],
    "weaknesses": [
      "Place limitée pour les grands",
      "CBS sur version France étudiée",
      "Calendrier d’entretien contradictoire"
    ],
    "usage": "Pour les déplacements urbains utilitaires avec besoin de rangement extérieur et de protection.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Pour un coffre sous selle et l’ABS avant.",
        "registered": true
      }
    ],
    "advice": "Je retiendrais le Sky Town si le top case et la bulle inclus te permettent de partir avec un scooter déjà adapté au travail. En revanche, pour une utilisation toute l’année sur chaussée glissante, je privilégierais un modèle équipé d’ABS plutôt que le CBS de la version étudiée. Compare le prix réellement équipé et le coût des révisions avant de considérer le Sky Town comme une économie.",
    "sources": [
      {
        "label": "Kymco Espagne, lancement",
        "url": "https://www.kymco.es/prensa/nota-de-prensa/kymco-espana-anuncia-sky-town-125-abs-2/"
      },
      {
        "label": "OCU Espagne, réclamations",
        "url": "https://www.ocu.org/reclamar/lista-reclamaciones-publicas?companyId=11303A2C-2111BBE10"
      },
      {
        "label": "Le Repaire des Motards, essai Sky Town 2024",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/kymco-sky-town-125.php"
      },
      {
        "label": "Kymco — fiche constructeur",
        "url": "https://www.kymco.fr/fr/scooters/sky-town-125/"
      },
      {
        "label": "125 Attitude — fuite signalée, décembre 2025",
        "url": "https://www.125attitude.com/t34504-micro-fuite-d-huile-kymco-skytown-125cc"
      }
    ]
  },
  "kymco-downtown-gt": {
    "title": "Un GT à privilégier pour le duo",
    "text": "Le Downtown GT mérite surtout d’être essayé si tu transportes régulièrement un passager et recherches de la protection. Son espace à bord est un vrai argument face aux scooters urbains, mais le gabarit est moins adapté aux manœuvres quotidiennes. Le coût d’entretien de cette génération n’est pas encore établi.",
    "strengths": [
      "Espace à bord",
      "Protection appréciée",
      "Positionnement GT"
    ],
    "weaknesses": [
      "Coût des révisions encore inconnu",
      "Recul propre à la génération GT",
      "Extension de garantie limitée"
    ],
    "usage": "Pour les déplacements réguliers en duo et les trajets périurbains.",
    "alternatives": [
      {
        "id": "honda-forza-125-2026",
        "name": "Honda Forza 125",
        "reason": "Compare le confort, la bulle et le prix des forfaits.",
        "registered": true
      }
    ],
    "advice": "Le Downtown GT a du sens si tu roules souvent à deux et que tu as besoin de protection. Pour un usage essentiellement urbain en solo, je ne choisirais pas un GT aussi encombrant. Face au Forza, l’écart de prix à équipement équivalent doit rester significatif, car les forfaits de cette génération GT ne sont pas encore établis. N’intègre pas une extension de garantie dans ton calcul avant d’en connaître les conditions.",
    "sources": [
      {
        "label": "Kymco Espagne, Super Dink GT",
        "url": "https://www.kymco.es/prensa/nota-de-prensa/super-dink-gt-125-vuelve-el-kymco-mas-emblematico/"
      },
      {
        "label": "Kymco France Downtown GT",
        "url": "https://www.kymco.fr/fr/scooters/downtown-gt-125/"
      },
      {
        "label": "Kymco Allemagne, compte rendu de l’essai Motoretta",
        "url": "https://www.kymco.de/service/news/kymco-news/news/motoretta-testet-den-neuen-kymco-downtown-gt-125-komfort-trifft-auf-touring-qualitaeten"
      }
    ]
  },
  "tvs-jupiter": {
    "title": "Le côté pratique avant la performance",
    "text": "Avec son plancher plat et ses 33 L de rangement, le Jupiter répond bien aux petits trajets et aux courses. C’est surtout son prix et sa facilité d’usage qui peuvent faire la différence. Les retours indiens sont utiles, mais ne garantissent ni les délais de pièces ni la fiabilité de la version française.",
    "strengths": [
      "Plancher plat",
      "Coffre de 33 L",
      "Prix d’achat contenu"
    ],
    "weaknesses": [
      "Délais de pièces à vérifier",
      "Recul français limité",
      "Programme local à confirmer"
    ],
    "usage": "Pour les petits trajets urbains et le transport fréquent de courses.",
    "alternatives": [
      {
        "id": "yamaha-rayzr",
        "name": "Yamaha RayZR",
        "reason": "Si la légèreté pour les manœuvres importe davantage que le coffre.",
        "registered": false
      }
    ],
    "advice": "Le Jupiter est un choix logique pour les courses si tu veux un plancher plat et un grand coffre sans ajouter d’accessoires. Si c’est ton unique moyen de déplacement, je le retiendrais seulement avec un atelier proche disposant des pièces courantes. Sinon, le Liberty ou le SH Mode peuvent constituer un achat plus rassurant malgré un éventuel supplément. Le RayZR reste intéressant si les manœuvres sont ta principale difficulté.",
    "sources": [
      {
        "label": "JD Power 2023",
        "url": "https://www.jdpower.com/business/press-releases/2023-india-two-wheeler-initial-quality-study-2wiqs/"
      },
      {
        "label": "JD Power 2024",
        "url": "https://www.jdpower.com/business/press-releases/2024-india-two-wheeler-initial-quality-study-2wiqs/"
      },
      {
        "label": "Team-BHP, 10 000 km",
        "url": "https://www.team-bhp.com/news/10000-km-update-my-tvs-jupiter-125-now-back-pune-bangalore"
      },
      {
        "label": "Témoignage propriétaire, 3000 km déclarés",
        "url": "https://www.team-bhp.com/news/my-tvs-jupiter-125-ownership-review-after-15-years-and-3000km"
      }
    ]
  },
  "tvs-ntorq": {
    "title": "Un urbain plus joueur, sans prétention GT",
    "text": "Le NTORQ se destine aux motards qui apprécient une conduite vive en ville et un look sportif. Ses 9,4 ch restent modestes pour les grands axes. Des propriétaires évoquent des vibrations ; un essai et un réseau de proximité sont plus utiles que des promesses de longévité.",
    "strengths": [
      "Puissance annoncée de 9,4 ch",
      "Positionnement urbain dynamique"
    ],
    "weaknesses": [
      "Vibrations signalées dans des témoignages",
      "Freinage selon version",
      "Programme France non confirmé"
    ],
    "usage": "Pour les déplacements urbains en solo, avec priorité à la vivacité.",
    "alternatives": [
      {
        "id": "tvs-jupiter",
        "name": "TVS Jupiter",
        "reason": "Pour les courses et le volume de rangement.",
        "registered": false
      }
    ],
    "advice": "Je choisirais le NTORQ pour son orientation urbaine dynamique, pas pour les trajets rapides prolongés. Si tu transportes chaque jour des courses ou un sac volumineux, je préférerais le Jupiter. Pour un usage intensif, l’accès aux pièces de transmission doit peser autant que le prix neuf : les tarifs français sont encore trop peu documentés pour affirmer qu’il coûte moins cher à entretenir.",
    "sources": [
      {
        "label": "Autocar India, bilan final",
        "url": "https://www.autocarindia.com/bike-reviews/2018-tvs-ntorq-125-long-term-review-final-report-413484"
      },
      {
        "label": "Autocar India, deuxième rapport",
        "url": "https://www.autocarindia.com/bike-reviews/2018-tvs-ntorq-125-long-term-review-second-report-409690"
      },
      {
        "label": "Autocar India, troisième rapport",
        "url": "https://www.autocarindia.com/bike-long-termer/2018-tvs-ntorq-125-long-term-review-third-report-411869"
      },
      {
        "label": "Témoignage propriétaire, 29000 km déclarés",
        "url": "https://www.team-bhp.com/forum/motorbikes/299758-any-major-concerns-before-buying-tvs-scooters.html?nojs=1"
      },
      {
        "label": "Témoignage propriétaire, 37000 km déclarés",
        "url": "https://www.team-bhp.com/forum/motorbikes/213390-tvs-ntorq-125-race-edition-launched-rs-62-995-a-6.html"
      }
    ]
  },
  "orcal-vorei": {
    "title": "Un plancher plat sans sacrifier la puissance",
    "text": "Le Vorei est à considérer si tu recherches un 125 pratique pour les courses avec un moteur proche de la limite de puissance et l’ABS double canal. Son équipement est séduisant, mais le poids annoncé et le coût de certaines pièces électroniques invitent à comparer avec les concurrents.",
    "strengths": [
      "Plancher plat",
      "Puissance proche de 15 ch",
      "ABS sur les deux roues"
    ],
    "weaknesses": [
      "Recul limité",
      "Coût de certains composants électroniques",
      "Poids à qualifier"
    ],
    "usage": "Pour la ville, les courses et les conducteurs qui veulent une dotation complète.",
    "alternatives": [
      {
        "id": "zontes-125-x",
        "name": "Zontes 125 X",
        "reason": "Compare deux urbains proches de 15 ch et les garanties, sans mélanger les poids.",
        "registered": false
      }
    ],
    "advice": "Le Vorei est intéressant si tu veux combiner plancher plat, puissance et ABS double canal à un prix contenu. Je le retiendrais si l’écart de prix avec les concurrents reste réel après ajout des révisions et si l’atelier est facilement accessible. Si tu comptes garder longtemps le scooter, le prix et la disponibilité des pièces électriques doivent aussi entrer dans le choix, pas seulement la dotation de série.",
    "sources": [
      {
        "label": "Dayang DY125T-30",
        "url": "https://dayangmotor.com/scooter/252.html"
      },
      {
        "label": "Orcal Vorei",
        "url": "https://orcal-motor.fr/scooters/vorei-125cc/"
      }
    ]
  },
  "orcal-arios": {
    "title": "Un GT compact à essayer selon ta taille",
    "text": "L’Arios+ propose un compromis entre puissance, protection et gabarit. Son pare-brise réglable peut être utile pour un trajet périurbain quotidien. Les essais invitent toutefois à vérifier la place des jambes et la souplesse de l’arrière. Avec 23 L de coffre, il faut aussi tenir compte de tes bagages.",
    "strengths": [
      "Pare-brise réglable",
      "Agrément urbain",
      "Puissance"
    ],
    "weaknesses": [
      "Espace jambes limité pour certains grands gabarits",
      "Amortissement arrière à éprouver",
      "Coffre de 23 L"
    ],
    "usage": "Pour les trajets mixtes avec besoin de protection au vent sans passer à un gros GT.",
    "alternatives": [
      {
        "id": "piaggio-medley-125-2026",
        "name": "Piaggio Medley 125",
        "reason": "Si le rangement et les grandes roues priment.",
        "registered": true
      },
      {
        "id": "honda-sh125i-2026",
        "name": "Honda SH125i",
        "reason": "Pour comparer la position droite et la facilité d’usage.",
        "registered": false
      }
    ],
    "advice": "Je choisirais l’Arios+ si son pare-brise réglable t’apporte un vrai gain sur ton trajet périurbain. Pour les courses et le transport quotidien d’un casque avec des affaires, je donnerais la priorité au Medley et à son rangement plus généreux. Si tu es grand et roules souvent sur des chaussées dégradées, la place des jambes et l’amortissement doivent départager ces modèles plutôt que leurs fiches d’équipement.",
    "sources": [
      {
        "label": "Orcal Arios+",
        "url": "https://orcal-motor.fr/scooters/arios-125cc/"
      },
      {
        "label": "Dayang, catalogue scooters",
        "url": "https://www.dayangmotor.com/scooter"
      },
      {
        "label": "Urbaanews, essai Arios+",
        "url": "https://urbaanews.com/essai-orcal-arios-125-le-scooter-urbain-qui-fait-du-bien/"
      },
      {
        "label": "Caradisiac, essai Arios+ 2022",
        "url": "https://www.caradisiac.com/essai-orcal-arios-125v-adv-un-x-adv-125-avant-l-heure-197330.htm"
      }
    ]
  },
  "suzuki-burgman-street": {
    "title": "Le confort urbain, sans chercher la puissance",
    "text": "Le nouveau Burgman Street s’adresse surtout aux motards qui roulent en ville et veulent un plancher plat et un coffre utilisable. Ses 8,4 ch ne le destinent pas aux grands axes réguliers. Sa mécanique évolue en 2027 : les retours de l’ancien EX ne suffisent pas à juger cette génération.",
    "strengths": [
      "Plancher plat",
      "Coffre annoncé de 25,9 L",
      "Garantie annoncée sous conditions"
    ],
    "weaknesses": [
      "Puissance modeste",
      "Prix France et entretien non établis",
      "Nouvelle mécanique sans recul"
    ],
    "usage": "Pour les trajets urbains courts, lorsque le rangement compte plus que la puissance.",
    "alternatives": [
      {
        "id": "honda-pcx-125-2026",
        "name": "Honda PCX 125",
        "reason": "Pour comparer avec un urbain déjà documenté sur le rangement et l’entretien.",
        "registered": true
      }
    ],
    "advice": "Le nouveau Burgman prend son sens en ville : plancher plat, coffre annoncé pour un intégral et consommation homologuée basse. Si tu hésites avec un EX d’occasion, compare les équipements et le prix, mais ne reprends pas les anciennes références de consommables sans confirmation Suzuki. Nous n’avons pas encore de bilan de propriétaires français sur la nouvelle génération.",
    "sources": [
      {
        "label": "Suzuki Global, lancement indien avril 2026",
        "url": "https://www.globalsuzuki.com/globalnews/2026/0403.html"
      },
      {
        "label": "Suzuki UK, nouveau Burgman",
        "url": "https://www.suzukipress.co.uk/release/suzuki-reveals-all-new-burgman-street-125/"
      },
      {
        "label": "BikeWale, ancien EX, témoignage",
        "url": "https://www.bikewale.com/suzuki-bikes/burgman-street-125/reviews/379617/"
      },
      {
        "label": "Suzuki — fiche constructeur",
        "url": "https://www.globalsuzuki.com/motorcycle/smgs/products/2027burgman-street-125/"
      },
      {
        "label": "Suzuki France, communiqué du 3 novembre 2026",
        "url": "https://presse.suzuki.fr/moto/communique-de-presse-trois-nouveautes-chez-suzuki-en-2027-trappes-le-3-novembre-2026-suzuki-vise-plus-grand-en-2027-avec-larrivee-de-trois-nouveautes-importantes-la-gsx-10r-une-sportive-qui-inaugure/?lang=fr"
      },
      {
        "label": "Le Repaire des Motards, fiche et essai de l'ancien EX",
        "url": "https://www.lerepairedesmotards.com/technique/fiches/tech-suzuki-burgman-street-125-ex.php"
      },
      {
        "label": "Le Repaire des Motards, fiche et essai de l'ancien EX — lien complémentaire",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/suzuki-burgman-street-125ex.php"
      }
    ]
  }
};
export function scooterEditorial(id:string): ScooterEditorial | undefined {
  return Object.prototype.hasOwnProperty.call(EDITORIAL,id) ? EDITORIAL[id] : undefined;
}
