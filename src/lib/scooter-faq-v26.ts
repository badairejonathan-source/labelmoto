// Label Moto V26 — dossier documentaire, activation locale uniquement.
export interface ScooterFaqEntry { question: string; answer: string; sourceIds: string[] }
export interface ScooterFaqSource { code: string; label: string; url: string }
export interface ScooterFaqDocument { model: string; questions: ScooterFaqEntry[]; sources: ScooterFaqSource[] }
const DATA: Record<string, ScooterFaqDocument> = {
  "honda-forza-125-2026": {
    "model": "Honda Forza 125 (2026)",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du Honda Forza 125 ?",
        "answer": "Tu peux raisonnablement tabler sur une consommation assez faible. Des propriétaires tournent autour de 2,2 à 2,3 L/100 km ; l’un d’eux parcourt même 460 à 480 km avec un plein, essentiellement sur route et avec le Start & Stop. Si tu fais beaucoup de voie rapide ou de duo, prévois un peu plus de carburant.",
        "sourceIds": [
          "F1",
          "F2"
        ]
      },
      {
        "question": "Le Forza 125 est-il adapté à un trajet quotidien sur voie rapide ?",
        "answer": "Pour rejoindre ton travail par une voie rapide, le Forza est plutôt bien placé parmi les 125. Des propriétaires d’anciens modèles apprécient sa stabilité et indiquent 110 à 120 km/h au compteur. Le problème arrive surtout face au vent, en montée ou à deux : à 110 km/h, tu n’as plus beaucoup de marge pour doubler. Si cette allure représente l’essentiel de ton trajet, une cylindrée supérieure sera plus confortable.",
        "sourceIds": [
          "F3"
        ]
      },
      {
        "question": "Le Honda Forza 125 est-il confortable à deux ?",
        "answer": "C’est l’un des bons arguments du Forza. La place du passager et la protection sont appréciées dans les retours d’utilisateurs. Tout n’est pas parfait pour autant : un motard qui parcourt 100 km par jour trouve les ralentisseurs assez secs, surtout pour son passager. Si tu comptes rouler à deux, c’est sur ces petits chocs que tu jugeras le mieux le confort.",
        "sourceIds": [
          "F3",
          "F4"
        ]
      },
      {
        "question": "Peut-on ranger deux casques intégraux sous la selle du Forza 125 ?",
        "answer": "Oui, Honda prévoit la place pour deux intégraux sur le modèle 2026, et des propriétaires y parviennent aussi sur les anciens Forza. Attention cependant aux grosses coques et aux intercoms : tous les casques n’ont pas le même encombrement. Emporte les tiens en concession ; tu pourras peut-être te passer d’un top case.",
        "sourceIds": [
          "F5",
          "F6"
        ]
      },
      {
        "question": "Le Forza 125 est-il fiable au-delà des premiers milliers de kilomètres ?",
        "answer": "Les retours sont rassurants pour les premiers milliers de kilomètres : deux propriétaires de Forza 2019 et 2020 annoncent respectivement 8 000 et 5 000 km sans panne. En revanche, ces expériences ne nous disent pas comment vieillira le 2026 à 30 000 km. Sur un Forza d’occasion, privilégie un historique d’entretien complet, surtout côté transmission, plutôt qu’un faible kilométrage sans factures.",
        "sourceIds": [
          "F6"
        ]
      },
      {
        "question": "Pourquoi le Forza 125 peut-il avoir une batterie à plat ?",
        "answer": "Une batterie à plat ne signifie pas forcément que le Forza a un défaut électrique. Dans les discussions, on retrouve notamment un oubli du contact et le cas d’un ancien modèle peu utilisé. Si la tienne se décharge à répétition, fais mesurer son état, la tension de recharge et la consommation électrique à l’arrêt avant de la remplacer.",
        "sourceIds": [
          "F3",
          "F7"
        ]
      }
    ],
    "sources": [
      {
        "code": "F1",
        "label": "Avis individuel, consommation",
        "url": "https://www.caradisiac.com/avis--modele-moto--honda-forza-125/d7682a5455bff68524d0ecdd278bee44/"
      },
      {
        "code": "F2",
        "label": "Avis individuel, parcours et autonomie",
        "url": "https://www.caradisiac.com/avis--modele-moto--honda-forza-125/df7689dccdc41e5f42814698603e9b21/"
      },
      {
        "code": "F3",
        "label": "Ensemble des avis propriétaires, millésimes variés",
        "url": "https://www.caradisiac.com/modele-moto--honda-forza-125/avis/"
      },
      {
        "code": "F4",
        "label": "Discussion propriétaires, duo",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/LA-FORZA-125-EST-ELLE-CONFORTABLE-POUR-DEUX--/5475773/200431"
      },
      {
        "code": "F5",
        "label": "Dossier constructeur 2026",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/553574/dossier-de-presse-honda-forza-125-2026"
      },
      {
        "code": "F6",
        "label": "Discussion propriétaires, achats 2019/2020",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/AVIS-SCOOTER/4496860/200431"
      },
      {
        "code": "F7",
        "label": "Discussion batterie, génération ancienne",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/TOI-QUI-CONNAIS-BIEN-LE-FORZA-125-CC/5574820/200431"
      }
    ]
  },
  "honda-pcx-125-2026": {
    "model": "Honda PCX 125 (2026)",
    "questions": [
      {
        "question": "Le PCX 125 peut-il rouler sur autoroute tous les jours ?",
        "answer": "Pour quelques kilomètres de voie rapide, le PCX peut faire l’affaire. Certains propriétaires l’utilisent ainsi, mais d’autres trouvent sa pointe proche de 100 km/h trop juste sur autoroute. Si tu passes tes journées en ville, c’est justement sa maniabilité qui fait son intérêt. Pour un long trajet rapide, le Forza protège mieux du vent, sans pour autant supprimer les limites d’un 125.",
        "sourceIds": [
          "P1",
          "P2"
        ]
      },
      {
        "question": "Combien consomme réellement le Honda PCX 125 ?",
        "answer": "C’est l’un des attraits du PCX si tu fais beaucoup de kilomètres. Honda annonce 2,1 L/100 km pour le modèle 2025, et un propriétaire d’une génération précédente roule à 2,4 L/100 km. Pour ton budget, ce dernier chiffre constitue un repère intéressant, à ajuster si tu roules chargé ou souvent à fond.",
        "sourceIds": [
          "P1",
          "P3"
        ]
      },
      {
        "question": "Le PCX 125 est-il fiable à fort kilométrage ?",
        "answer": "Deux témoignages donnent une idée du potentiel du PCX : un propriétaire déclare 50 000 km sans panne et un autre, sur un modèle 2015, annonce 66 000 km sans les vibrations évoquées par les autres propriétaires. Ce n’est pas une garantie pour chaque scooter, mais cela évite de condamner un PCX au seul motif qu’il a beaucoup roulé. Sur une occasion, les factures et l’état de la transmission restent déterminants.",
        "sourceIds": [
          "P4"
        ]
      },
      {
        "question": "Quelle différence entre le PCX 125 et le PCX 125 DX ?",
        "answer": "La DX se distingue notamment par ses amortisseurs arrière à réservoir séparé. Tu ne gagnes pas de chevaux : l’intérêt est de mieux préserver l’agrément de l’amortissement à l’usage. Si ton trajet est jonché de raccords et de ralentisseurs, essaie les deux versions sur la même route. C’est là que tu sauras si le supplément te paraît justifié.",
        "sourceIds": [
          "P3"
        ]
      },
      {
        "question": "Le PCX 125 de 2025 a-t-il des problèmes de vibrations ?",
        "answer": "Il existe bien des témoignages à ce sujet sur le modèle 2025. Deux propriétaires décrivent un carénage avant qui vibre sur les chaussées irrégulières, dont un après un premier passage en concession. D’autres ne rencontrent pas ce bruit. Si tu l’entends sur ton PCX neuf, fais-le constater sur la route avec ton concessionnaire pendant la période de garantie.",
        "sourceIds": [
          "P4"
        ]
      },
      {
        "question": "Quel casque peut-on ranger dans le coffre du PCX 125 ?",
        "answer": "Un intégral, en principe. Honda annonce 30,4 L et un propriétaire d’un ancien PCX confirme qu’il peut y laisser son intégral avec quelques petites affaires. En revanche, si tu utilises le scooter à deux, ne compte pas sur ce coffre pour ranger deux casques adultes : un top case sera souvent plus pratique.",
        "sourceIds": [
          "P1",
          "P3"
        ]
      }
    ],
    "sources": [
      {
        "code": "P1",
        "label": "Discussion propriétaires, achat et usage quotidien",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/PCX-125/ACHAT-SCOOTER/4326326/287032"
      },
      {
        "code": "P2",
        "label": "Discussion propriétaires, avis",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/PCX-125/AVIS-SCOOTER/4496862/287032"
      },
      {
        "code": "P3",
        "label": "Dossier constructeur génération 2025",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/505380/dossier-de-presse-honda-pcx125-2025"
      },
      {
        "code": "P4",
        "label": "Discussion datée, vibrations et kilométrages",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/PCX-125/PREMIERES-IMPRESSIONS-MITIGEES/5398905/287032"
      }
    ]
  },
  "yamaha-xmax-125-2026": {
    "model": "Yamaha XMAX 125 (2026)",
    "questions": [
      {
        "question": "Le XMAX 125 est-il un bon choix pour faire de la voie rapide ?",
        "answer": "Si tu alternes ville et voie rapide, le XMAX a du sens. Un propriétaire l’utilise depuis douze ans pour des trajets domicile-travail comprenant de l’autoroute. Un essai du Tech MAX+ rappelle toutefois sa limite : à 110 km/h, il reste peu de puissance en réserve. Si tu empruntes une voie à 110 chaque jour, compare avec le XMAX 300 si ton permis le permet.",
        "sourceIds": [
          "X1",
          "X2"
        ]
      },
      {
        "question": "Le XMAX 125 est-il fiable après 40 000 km ?",
        "answer": "Un XMAX bien entretenu peut aller loin. Un propriétaire annonce 42 000 km avec un entretien Yamaha tous les 6 000 km sur sa génération ; un autre dit avoir roulé plus de 20 000 km en dix ans sans problème technique. Ces expériences concernent des modèles plus anciens. Pour un achat d’occasion, vérifie quand la courroie et les autres pièces de transmission ont été remplacées, selon le calendrier du millésime concerné.",
        "sourceIds": [
          "X3",
          "X4"
        ]
      },
      {
        "question": "Les suspensions du XMAX 125 sont-elles confortables ?",
        "answer": "Le XMAX est précis en conduite et sa fourche convainc dans l’essai du Tech MAX+. À l’arrière, c’est moins flatteur : les gros défauts du bitume sont assez franchement ressentis. Si tu fais beaucoup de duo ou de ville sur des chaussées abîmées, garde ce point en tête. Le prix d’une finition haut de gamme ne garantit pas un amortissement plus doux.",
        "sourceIds": [
          "X2"
        ]
      },
      {
        "question": "Le XMAX 125 peut-il transporter deux casques intégraux ?",
        "answer": "Oui, deux intégraux ont trouvé leur place dans le coffre lors d’un essai du Tech MAX+. C’est appréciable si tu récupères régulièrement un passager. Avec deux grosses coques ou des intercoms, la place peut manquer : prends tes casques avec toi avant de décider si tu as besoin d’un top case.",
        "sourceIds": [
          "X5"
        ]
      },
      {
        "question": "Le XMAX 125 Tech MAX+ vaut-il le supplément ?",
        "answer": "Si tu roules toute l’année, c’est surtout en hiver que le Tech MAX+ 2026 se justifie : selle et poignées chauffantes ont été appréciées lors d’un essai par temps froid et humide. Pour quelques sorties estivales, ces équipements risquent de peu te servir. Dans ce cas, une finition moins chère est probablement un meilleur achat.",
        "sourceIds": [
          "X2",
          "X6"
        ]
      },
      {
        "question": "Quelle autonomie peut-on attendre du XMAX 125 en conditions réelles ?",
        "answer": "Un essai récent du Tech MAX+ fait état de plus de 350 km d’autonomie. C’est un repère routier plus concret que la distance maximale calculée à partir de la consommation homologuée. Si tu roules vite, à deux ou dans les bouchons, ne planifie pas tes ravitaillements au kilomètre près sur cette base.",
        "sourceIds": [
          "X2"
        ]
      }
    ],
    "sources": [
      {
        "code": "X1",
        "label": "Discussion propriétaire, usage mixte",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/X-MAX/YAMAHA-XMAX-125-OU-300-POUR-ALTERNER-VILLE-ET-VOIE-RAPIDE--/5665299/669"
      },
      {
        "code": "X2",
        "label": "Essai indépendant Tech MAX+",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/yamaha-xmax-125-tech-max-plus.php"
      },
      {
        "code": "X3",
        "label": "Discussion propriétaires et suivi",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/X-MAX/AVIS-SCOOTER/4496859/669"
      },
      {
        "code": "X4",
        "label": "Discussion fiabilité",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/X-MAX/FIABILITE-YAMAHA/4342534/669"
      },
      {
        "code": "X5",
        "label": "Essai vidéo, coffre et duo",
        "url": "https://www.lerepairedesmotards.com/tv/essai-scooter-yamaha-xmax-125-tech-max.php"
      },
      {
        "code": "X6",
        "label": "Yamaha France, 2026",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/35kw/pdp/xmax-125-tech-max-plus-2026/"
      }
    ]
  },
  "piaggio-medley-125-2026": {
    "model": "Piaggio Medley 125 (génération 2025–2026)",
    "questions": [
      {
        "question": "Le Piaggio Medley 125 est-il fiable ?",
        "answer": "Les retours ne sont pas tous du même ordre. Un propriétaire apprécie le moteur et le côté pratique, mais sa selle s’est dégradée après deux ans. D’autres évoquent des difficultés de démarrage et de batterie. Cela ne suffit pas pour parler d’un défaut généralisé. Si tu en achètes un d’occasion, regarde l’état de la selle et demande à voir un démarrage moteur froid.",
        "sourceIds": [
          "M1",
          "M2"
        ]
      },
      {
        "question": "Le Medley 125 a-t-il des problèmes de batterie ?",
        "answer": "Des propriétaires ont effectivement signalé une batterie à plat après une courte immobilisation. Dans un échange sur le modèle 2023, l’un d’eux indique qu’une mise à jour a été effectuée en concession. Rien ne permet d’étendre ce problème à toute la gamme 2025. Si ton Medley présente ce symptôme, demande un contrôle électrique et des mises à jour disponibles pour ton numéro de série.",
        "sourceIds": [
          "M2"
        ]
      },
      {
        "question": "Le Medley 125 est-il agréable à deux sur route ?",
        "answer": "Pour une balade à deux sur les départementales, le Medley a de bons arguments. Un essai du modèle 2020 apprécie sa stabilité et son confort en duo. En revanche, un essai plus ancien montre ce que l’on ressent vite sur un 125 chargé : les reprises sont moins franches. Prévois davantage de marge pour dépasser qu’en roulant seul.",
        "sourceIds": [
          "M3",
          "M4"
        ]
      },
      {
        "question": "Peut-on ranger deux casques sous la selle du Medley 125 ?",
        "answer": "C’est possible, et assez remarquable pour un scooter à grandes roues. Un essai de la première génération a logé deux intégraux ; en 2020, un autre indique 36 L de coffre. Ne présume pas pour autant que deux modulables volumineux passeront. Si tu roules en duo, vérifie la place avec tes propres casques.",
        "sourceIds": [
          "M3",
          "M4"
        ]
      },
      {
        "question": "Quelle différence entre le Medley 125 et le Medley S ?",
        "answer": "Sur la gamme Euro 5+ de 2025, le S joue surtout sur la présentation sportive et la connectivité Piaggio MIA de série. La puissance annoncée reste de 11 kW. Si tu attends de meilleures reprises en choisissant le S, tu risques d’être déçu ; son intérêt tient aux finitions et aux fonctions connectées. Les différences éventuelles de 2027 restent à confirmer.",
        "sourceIds": [
          "M5"
        ]
      },
      {
        "question": "Le Medley 125 est-il suffisamment pratique pour un usage quotidien ?",
        "answer": "Le Medley mérite d’être regardé si tu veux les grandes roues sans sacrifier le rangement. C’est justement sa praticité en ville que souligne un propriétaire, et un essai 2020 apprécie aussi son agrément sur route. Pour les courses, les trajets quotidiens et les rues au revêtement irrégulier, le compromis est intéressant. Sur de longues voies rapides, juge aussi la protection au vent.",
        "sourceIds": [
          "M1",
          "M3"
        ]
      }
    ],
    "sources": [
      {
        "code": "M1",
        "label": "Discussion propriétaire, usage et finition",
        "url": "https://forum-auto.matmut.fr/forum/PIAGGIO/MEDLEY/AVIS-SCOOTER/4881268/584419"
      },
      {
        "code": "M2",
        "label": "Discussion batterie et intervention",
        "url": "https://forum-auto.matmut.fr/forum/PIAGGIO/MEDLEY/4-PANNES-DE-BATTERIE/5154906/584419"
      },
      {
        "code": "M3",
        "label": "Essai indépendant 2020",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/piaggio-medley-125-iget.php"
      },
      {
        "code": "M4",
        "label": "Essai de première génération",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/piaggio-medley-125.php"
      },
      {
        "code": "M5",
        "label": "Piaggio France, présentation Euro 5+",
        "url": "https://www.piaggio.com/fr_FR/piaggio-world/news-piaggio/new-piaggio-medley/"
      }
    ]
  },
  "aprilia-sr-gt": {
    "model": "Aprilia SR GT 125 (2027 annoncé, retours des générations précédentes)",
    "questions": [
      {
        "question": "Le SR GT 125 est-il fiable au quotidien ?",
        "answer": "Les avis disponibles avant 2027 sont plutôt rassurants sur le moteur : des propriétaires disent n’avoir rencontré aucun souci mécanique et apprécient la tenue de route. Les réserves portent notamment sur le confort arrière et le coffre. Si tu vises le nouveau millésime, il faudra encore du recul avant de juger sa durabilité propre.",
        "sourceIds": [
          "A1"
        ]
      },
      {
        "question": "Quelle est la consommation réelle de l'Aprilia SR GT 125 ?",
        "answer": "Pour ton budget carburant, ne te contente pas des 2,5 L/100 km homologués sur l’ancien modèle. Un essai de 2022 affichait environ 3 L/100 km et un propriétaire de grand gabarit annonçait 3,2 L/100 km en 2024. Ce sont des repères plus prudents pour les générations précédentes ; nous n’avons pas encore de mesure équivalente pour le 2027.",
        "sourceIds": [
          "A2",
          "A3"
        ]
      },
      {
        "question": "Le SR GT 125 est-il confortable sur les routes abîmées ?",
        "answer": "Le look adventure peut donner l’impression que le SR GT gomme tous les trous. En réalité, les essais de l’ancienne génération apprécient surtout sa tenue de cap et un amortissement assez rigoureux. Un propriétaire regrette même la fermeté à l’arrière. Si tu recherches avant tout la douceur sur les pavés et les ralentisseurs, c’est un point à vérifier plutôt que de te fier aux débattements affichés.",
        "sourceIds": [
          "A1",
          "A4"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral sous la selle du SR GT ?",
        "answer": "C’était un vrai point faible du SR GT 2022 : un essayeur n’arrivait même pas à ranger son jet volumineux sous la selle. Aprilia annonce désormais la place pour un intégral sur le 2027. Bonne nouvelle si tu veux éviter un top case, mais il faudra confirmer la capacité avec les casques réels sur la nouvelle version.",
        "sourceIds": [
          "A5",
          "A6"
        ]
      },
      {
        "question": "Le SR GT 125 convient-il aux longues portions à 110 km/h ?",
        "answer": "L’ancien SR GT tient bien sa trajectoire selon un essai de 2022, mais cet essai ne fournit pas de mesure exploitable de consommation à haute vitesse. Aprilia annonce une transmission finale revue pour améliorer la pointe en 2027. Si ton trajet comporte beaucoup de kilomètres à 110 km/h, ne décide pas ton achat sur cette seule annonce : les reprises et la vitesse réelle restent à mesurer.",
        "sourceIds": [
          "A4",
          "A6"
        ]
      },
      {
        "question": "Qu'est-ce qui change réellement sur le SR GT 125 de 2027 ?",
        "answer": "Les évolutions annoncées en novembre 2026 concernent surtout le coffre, l’instrumentation et la transmission finale. Le rangement est particulièrement intéressant pour ceux qui trouvaient l’ancien SR GT trop juste. En revanche, il faudra attendre les essais du nouveau millésime pour juger ses performances. Et côté entretien, vérifie les références de courroie et de galets avant de commander celles de l’ancien.",
        "sourceIds": [
          "A6",
          "A7"
        ]
      }
    ],
    "sources": [
      {
        "code": "A1",
        "label": "Discussion propriétaires, fiabilité",
        "url": "https://forum-auto.matmut.fr/forum/APRILIA/SR/QUELLE-FIABILITE-POUR-UN-SR-GT-125/5521687/24274"
      },
      {
        "code": "A2",
        "label": "Essai 2022, consommation",
        "url": "https://www.asso-scooter.org/Essai-Aprilia-SR-GT-taille-mini"
      },
      {
        "code": "A3",
        "label": "Retour utilisateur autodéclaré 2024",
        "url": "https://www.reddit.com/r/scooters/comments/1dw34fy/"
      },
      {
        "code": "A4",
        "label": "Essai indépendant 2022, tenue de route et limites",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/aprilia-sr-gt-125.php"
      },
      {
        "code": "A5",
        "label": "Essai coffre 2022",
        "url": "https://www.motomag.com/essai-aprilia-sr-gt-125-un-vrai-seducteur/"
      },
      {
        "code": "A6",
        "label": "Annonce officielle EICMA 2026",
        "url": "https://www.aprilia.com/en_EN/aprilia-world/events-aprilia/news-2027/"
      },
      {
        "code": "A7",
        "label": "Présentation des évolutions 2027",
        "url": "https://www.lerepairedesmotards.com/actualites/2026/scooter-aprilia-sr-gt-125-2027.php"
      }
    ]
  },
  "qjmotor-atr": {
    "model": "QJMotor ATR 125 (Euro 5+ France ; retours italiens 2024 séparés)",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du QJMotor ATR 125 ?",
        "answer": "Si tu cherches un scooter économique, les premiers relevés italiens du modèle 2024 sont intéressants : un propriétaire tourne à 2,2 à 2,3 L/100 km après 1 000 km, tandis qu’un essai a consommé 8 L sur 286 km, soit 2,8 L/100 km. Pour ton budget, pars plutôt sur cette seconde valeur en attendant des mesures sur la version française Euro 5+.",
        "sourceIds": [
          "Q1",
          "Q2"
        ]
      },
      {
        "question": "Le QJMotor ATR 125 est-il fiable à long terme ?",
        "answer": "C’est encore la grande inconnue. Un propriétaire de l’ATR 2024 se dit satisfait après un mois et 1 000 km, et un essai estival confirme un agrément quotidien intéressant. Mais nous n’avons pas de recul comparable à 30 000 km. Si ton scooter est ton seul moyen de transport, renseigne-toi sur la disponibilité des pièces et les délais de réparation chez ton concessionnaire.",
        "sourceIds": [
          "Q1",
          "Q2"
        ]
      },
      {
        "question": "L'ATR 125 est-il adapté à la route et aux trajets quotidiens ?",
        "answer": "Pour aller travailler en alternant ville et départementales, l’ATR semble bien adapté : un essai italien de 2024 apprécie la position et la protection de la petite bulle réglable. Avec environ 100 km/h au compteur dans cet essai, en revanche, la réserve de puissance paraît trop juste pour envisager sereinement de longues portions à 110 km/h.",
        "sourceIds": [
          "Q2"
        ]
      },
      {
        "question": "Le freinage ABS de l'ATR 125 est-il efficace ?",
        "answer": "Deux retours italiens attirent notre attention : un propriétaire et un essayeur trouvent l’ABS un peu trop intrusif lors des freinages appuyés. La version française Euro 5+ dispose de l’ABS sur les deux roues. Il ne s’agit pas d’un défaut établi, mais le ressenti au levier mérite d’être vérifié lors d’un essai normal, sans chercher à provoquer un freinage d’urgence.",
        "sourceIds": [
          "Q1",
          "Q2",
          "Q3"
        ]
      },
      {
        "question": "Le QJMotor ATR 125 est-il facile à manœuvrer à l'arrêt ?",
        "answer": "La selle à 795 mm n’est pas le seul chiffre à regarder. QJMotor France annonce 140 kg tous pleins faits, et un essayeur italien a trouvé le béquillage assez physique. Si tu dois reculer chaque matin dans une cour en pente ou sortir d’une place étroite, essaie ces manœuvres moteur coupé en concession.",
        "sourceIds": [
          "Q2",
          "Q3"
        ]
      },
      {
        "question": "Le top case du QJMotor ATR 125 est-il livré de série ?",
        "answer": "Non, tu n’as pas à acheter un top case en plus dans l’offre française actuellement annoncée : il est fourni. C’est un avantage si tu transportes tes affaires de travail ou fais des courses. Lorsque tu compares deux devis, tiens compte de ce que le concurrent te facture éventuellement en supplément et fais confirmer l’équipement inclus sur ton bon de commande.",
        "sourceIds": [
          "Q3"
        ]
      }
    ],
    "sources": [
      {
        "code": "Q1",
        "label": "Témoignage italien autodéclaré daté du 18 juin 2024, environ 1 000 km",
        "url": "https://www.moto.it/social/recensioni/qj-motor/atr-125"
      },
      {
        "code": "Q2",
        "label": "Essai longue durée italien, 29 août 2024",
        "url": "https://www.dueruote.it/prove/anteprime/2024/08/29/un-estate-con-il-qj-motor-atr-125.html"
      },
      {
        "code": "Q3",
        "label": "Fiche QJMotor France consultée le 14 décembre 2026",
        "url": "https://qjmotor.fr/product/atr-125/"
      }
    ]
  },
  "yamaha-nmax-125-2026": {
    "model": "Yamaha NMAX 125 (2026)",
    "questions": [
      {
        "question": "Le NMAX 125 est-il adapté aux trajets sur voie rapide ?",
        "answer": "Pour la ville et quelques kilomètres de voie rapide, oui. Une propriétaire de NMAX 2021 qui parcourait 40 km par jour explique toutefois qu'elle manquait de puissance pour dépasser les camions sur autoroute. Un utilisateur du modèle 2025 annonce 105 à 110 km/h au compteur. Si tu roules régulièrement à 110, le XMAX mérite d'être comparé ; pour de longs parcours à 130, mieux vaut envisager une cylindrée supérieure.",
        "sourceIds": [
          "N1"
        ]
      },
      {
        "question": "Le NMAX 125 est-il confortable sur les pavés et les routes abîmées ?",
        "answer": "La maniabilité fait partie de ses qualités, mais plusieurs utilisateurs trouvent les suspensions sèches, particulièrement à deux. Un propriétaire du modèle 2025 n'est pas non plus convaincu de son confort sur les pavés. Si les ralentisseurs et les raccords de bitume rythment ton trajet, ne juge pas le NMAX uniquement sur sa facilité à se faufiler.",
        "sourceIds": [
          "N1"
        ]
      },
      {
        "question": "Quelle est la consommation réelle du NMAX 125 ?",
        "answer": "Un propriétaire rapporte 2,4 L/100 km, une valeur intéressante pour établir ton budget quotidien. À ce rythme, 10 000 km représentent environ 240 litres de carburant. Son millésime n'est pas précisé, et cette consommation n'est pas une mesure garantie pour le 2026.",
        "sourceIds": [
          "N1"
        ]
      },
      {
        "question": "Le NMAX 125 est-il fiable à fort kilométrage ?",
        "answer": "Un propriétaire déclare avoir parcouru 90 000 km avec son NMAX acheté en 2016. C'est un retour intéressant si tu hésites devant une occasion kilométrée, mais il ne détaille pas toutes les interventions réalisées. Regarde surtout les factures de révision et de transmission ; le kilométrage seul ne suffit pas pour juger l'état d'un scooter.",
        "sourceIds": [
          "N1"
        ]
      },
      {
        "question": "Un casque intégral rentre-t-il sous la selle du NMAX 125 ?",
        "answer": "Pas tous. Lors d'un essai du modèle 2025, le coffre de 23 litres s'est révélé trop juste pour de nombreux casques fermés. Si tu veux laisser ton intégral au scooter pendant ta journée de travail, essaie-le dans le coffre avant de signer. Un PCX peut être une alternative si le rangement est prioritaire.",
        "sourceIds": [
          "N2"
        ]
      },
      {
        "question": "NMAX 125 ou NMAX 125 Tech MAX : quelle version choisir ?",
        "answer": "Le Tech MAX a surtout un intérêt si tu utilises ton scooter avec le GPS : son écran TFT couleur propose la navigation Garmin, en plus d'une présentation plus soignée. Le modèle standard dispose déjà d'un écran LCD connecté. Si tu connais tes trajets par cœur, le supplément de prix n'est pas forcément indispensable.",
        "sourceIds": [
          "N3",
          "N4"
        ]
      }
    ],
    "sources": [
      {
        "code": "N1",
        "label": "Discussion du 31 mars au 1er avril 2026, propriétaires, millésimes 2016 à 2025 et non précisés",
        "url": "https://forum-auto.matmut.fr/forum/YAMAHA/N-MAX/TENUE-DE-ROUTE-SUR-PAVE-ET-PERIF/5585255/474775"
      },
      {
        "code": "N2",
        "label": "Essai 2025, capacité du coffre",
        "url": "https://www.caradisiac.com/le-yamaha-nmax-125-s-offre-une-cure-de-jouvence-212539.htm"
      },
      {
        "code": "N3",
        "label": "Constructeur, Tech MAX 2026",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/125cc/pdp/nmax-125-tech-max-2026/"
      },
      {
        "code": "N4",
        "label": "Essai comparant les équipements des deux finitions 2025",
        "url": "https://www.1000ps.com/fr-fr/article/3012153/test-du-yamaha-nmax-125-2025"
      }
    ]
  },
  "honda-sh125i-2026": {
    "model": "Honda SH125i (2026)",
    "questions": [
      {
        "question": "Le Honda SH125i est-il fiable après 30 000 km ?",
        "answer": "Un propriétaire ayant acheté son SH en 2018 annonce 30 000 km, essentiellement en ville, sans panne. Il indique avoir remplacé la batterie en 2025 et respecté l'entretien annuel. C'est plutôt rassurant si tu cherches un scooter pour le garder plusieurs années. Cela ne dispense pas de vérifier l'entretien d'une occasion, ni ne préjuge de la fiabilité du millésime 2026.",
        "sourceIds": [
          "S1"
        ]
      },
      {
        "question": "Quelle est la consommation réelle du Honda SH125i ?",
        "answer": "Un utilisateur du SH125i Top Box 2023 indique consommer entre 2 et 2,2 L/100 km et parcourir plus de 300 km avec un plein. C'est un des bons arguments du SH si tu accumules les kilomètres en ville. À 2,2 L/100 km, compte 220 litres pour 10 000 km.",
        "sourceIds": [
          "S2"
        ]
      },
      {
        "question": "Les grandes roues rendent-elles le SH125i plus confortable ?",
        "answer": "Elles sont appréciables pour la stabilité, mais ne font pas disparaître les chocs. Un propriétaire du 2023 trouve l'arrière trop ferme ; un autre critique également la dureté de la selle. Si tu viens d'un GT, la position plus verticale et l'impossibilité d'étendre les jambes peuvent aussi te surprendre.",
        "sourceIds": [
          "S1",
          "S2",
          "S3"
        ]
      },
      {
        "question": "Le SH125i convient-il aux conducteurs de petite taille ?",
        "answer": "Sa selle de 799 mm mérite un essai, surtout si tu as les jambes courtes. Une utilisatrice de 1,60 m explique qu'elle peut rouler avec son SH mais qu'elle est moins à l'aise pour le faire reculer, faute de poser les pieds à plat. Le point délicat sera donc souvent le stationnement, pas la conduite.",
        "sourceIds": [
          "S4",
          "S5"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral dans le Honda SH125i ?",
        "answer": "Le coffre du 2026 affiche 28 litres, ce qui n'est pas négligeable pour un scooter à grandes roues. Si tu transportes aussi un sac ou un deuxième casque, l'ensemble avec top case est plus intéressant. Le plancher plat est également un vrai atout pour tes petites courses, à condition que le chargement ne gêne ni les pieds ni les commandes.",
        "sourceIds": [
          "S2",
          "S6",
          "S7"
        ]
      },
      {
        "question": "SH125i ou Forza 125 : lequel choisir pour rouler tous les jours ?",
        "answer": "Je privilégierais le SH pour un trajet très urbain avec de nombreux arrêts et le Forza si la route prend une place importante. Des propriétaires du SH apprécient sa facilité en circulation et sa sobriété, mais regrettent parfois sa selle et son amortissement fermes. Sur une longue liaison, le confort et la protection du Forza peuvent faire la différence.",
        "sourceIds": [
          "S1",
          "S2",
          "S3"
        ]
      }
    ],
    "sources": [
      {
        "code": "S1",
        "label": "Propriétaire, 30 000 km depuis 2018, usage et selle",
        "url": "https://www.caradisiac.com/avis--modele-moto--honda-sh-125/42e4987369fe0614ef1e61c9b5f7f628/"
      },
      {
        "code": "S2",
        "label": "Avis individuel SH125i Top Box 2023",
        "url": "https://www.caradisiac.com/avis--modele-moto--honda-sh-125/f9252b2b9d507549335af87103e5fbf1/"
      },
      {
        "code": "S3",
        "label": "Discussion sur le confort, 31 mars 2025",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/CONFORT-DE-CONDUITE/5385088/571"
      },
      {
        "code": "S4",
        "label": "Discussion achat et gabarit, 2024",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/ACHAT-SCOOTER-POUR-UTILISATION-DANS-PARIS/5187843/571"
      },
      {
        "code": "S5",
        "label": "Fiche France, hauteur de selle",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html"
      },
      {
        "code": "S6",
        "label": "Dossier constructeur européen 2026",
        "url": "https://hondanews.eu/eu/en/motorcycles/media/pressreleases/555000/26ym-honda-sh125i"
      },
      {
        "code": "S7",
        "label": "Dossier constructeur 2024, coffre et intégral",
        "url": "https://hondanews.eu/ch/fr/motorcycles/media/pressreleases/455859/presskit-honda-sh125i-2024"
      }
    ]
  },
  "honda-adv350-2026": {
    "model": "Honda ADV350 (2026)",
    "questions": [
      {
        "question": "Le Honda ADV350 est-il adapté à l'autoroute ?",
        "answer": "Il peut assurer des liaisons autoroutières, mais ce n'est pas forcément le meilleur 350 si tu y passes deux heures par jour. Un propriétaire qui roule en ADV depuis un an et demi apprécie le moteur et la partie-cycle sur les petites routes, mais regrette le manque de protection et une marge limitée à 130 km/h. Pour de longs trajets rapides, compare notamment la bulle du Forza 350.",
        "sourceIds": [
          "A1",
          "A5"
        ]
      },
      {
        "question": "Les suspensions du Honda ADV350 sont-elles vraiment confortables ?",
        "answer": "L'ADV a des suspensions différentes de celles du Forza, mais ne t'attends pas à un tapis volant. Un utilisateur du modèle 2023 juge l'arrière sec, tandis qu'un essai de la première génération relève une amélioration du ressenti après rodage. Le bon test reste de rouler sur les routes que tu empruntes tous les jours.",
        "sourceIds": [
          "A2",
          "A3",
          "A5"
        ]
      },
      {
        "question": "Quelle est la consommation réelle de l'ADV350 ?",
        "answer": "Un propriétaire qui indique avoir atteint 24 000 km annonce 3,4 L/100 km, valeur également annoncée par Honda pour le modèle 2024. C'est une base raisonnable pour estimer ton budget, soit 340 litres pour 10 000 km. Sur autoroute ou chargé, ta consommation pourra être plus élevée.",
        "sourceIds": [
          "A4",
          "A6"
        ]
      },
      {
        "question": "Le Honda ADV350 rencontre-t-il des problèmes d'embrayage ?",
        "answer": "Un propriétaire du modèle 2023, qui roule environ 8 000 km par an, signale un embrayage qui broute à froid. Si tu achètes un ADV d'occasion, demande à démarrer et à essayer le scooter moteur froid : les départs doivent rester réguliers. Un témoignage isolé ne permet pas de conclure à un défaut récurrent, et nous ne disposons pas ici d'un diagnostic confirmé.",
        "sourceIds": [
          "A2"
        ]
      },
      {
        "question": "L'ADV350 est-il fiable au-delà de 20 000 km ?",
        "answer": "Un conducteur annonce 24 000 km sans problème sur son ADV350. C'est un retour encourageant, à mettre en regard des remarques d'autres utilisateurs sur le confort et la transmission. Si tu comptes conserver le scooter longtemps, préfère un exemplaire dont les révisions et les interventions sur la transmission sont documentées.",
        "sourceIds": [
          "A2",
          "A4"
        ]
      },
      {
        "question": "ADV350 ou Forza 350 : lequel choisir ?",
        "answer": "L'ADV a davantage de sens si tes trajets comportent des départementales dégradées et si tu apprécies une position plus droite. Le Forza reste notre choix pour un usage surtout routier avec une protection réglable électriquement. Tu ne renonces pas pour autant au rangement en choisissant l'ADV : Honda prévoit deux intégraux sous la selle du 2026.",
        "sourceIds": [
          "A5",
          "A7",
          "A8"
        ]
      }
    ],
    "sources": [
      {
        "code": "A1",
        "label": "Propriétaire ADV350, décembre 2025",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/ADV/AVIS-HONDA-ADV/5526045/601003"
      },
      {
        "code": "A2",
        "label": "Propriétaire ADV350 2023, avis avril 2024",
        "url": "https://www.caradisiac.com/avis--modele-moto--honda-adv-350/33912d981b40b1e5684fc9d9839cc990/"
      },
      {
        "code": "A3",
        "label": "Essai ADV350, première génération",
        "url": "https://www.asso-scooter.org/Essai-Honda-ADV-350-leger-et-agile"
      },
      {
        "code": "A4",
        "label": "Témoignage ADV350 à 24 000 km, millésime non précisé",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/CHERCHE-NOUVEAU-SCOOTER-POUR-REMPLACER-MON-X-MAX/5367376/200431"
      },
      {
        "code": "A5",
        "label": "Comparatif routier des Honda 350 (2022)",
        "url": "https://www.caradisiac.com/comparatif-honda-sh-350-forza-350-et-x-adv-350-tout-pour-un-196661.htm"
      },
      {
        "code": "A6",
        "label": "Constructeur 2024, consommation WMTC",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/457392/dossier-de-presse-honda-adv350-2024"
      },
      {
        "code": "A7",
        "label": "Constructeur ADV350 2026, coffre",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/547698/dossier-de-presse-honda-adv350-2026"
      },
      {
        "code": "A8",
        "label": "Constructeur Forza350, bulle électrique",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html"
      }
    ]
  },
  "honda-forza-350-2026": {
    "model": "Honda Forza 350 (2026)",
    "questions": [
      {
        "question": "Le Forza 350 est-il assez puissant pour faire de la route en duo ?",
        "answer": "Avec 29 ch, tu disposes d'une réserve de puissance bien supérieure à celle d'un 125. Un utilisateur du millésime 2025 apprécie sa tenue de route, mais souhaiterait davantage de répondant pour doubler en montagne. Si tu fais de longs parcours à deux avec des bagages, garde cette limite en tête : le 350 n'offre pas les reprises d'un 750.",
        "sourceIds": [
          "B1",
          "B2"
        ]
      },
      {
        "question": "Quelle consommation prévoir pour le Honda Forza 350 ?",
        "answer": "Honda annonce 3,4 L/100 km sur le 2026. Avec ce repère, 10 000 km représentent 340 litres. Les retours à la pompe suffisamment détaillés et attribuables au millésime 2026 manquent encore dans nos sources : mieux vaut garder une marge si ton trajet comporte beaucoup d'autoroute ou de fortes relances.",
        "sourceIds": [
          "B1"
        ]
      },
      {
        "question": "Le Forza 350 est-il confortable sur les routes dégradées ?",
        "answer": "C'est un GT, mais ses suspensions ne font pas l'unanimité. Un propriétaire du modèle 2025 trouve les amortisseurs arrière particulièrement durs, malgré un avis favorable sur la tenue de route. Si c'est précisément pour gagner en confort que tu changes de scooter, essaie aussi l'ADV350 sur les mêmes chaussées.",
        "sourceIds": [
          "B2",
          "B3"
        ]
      },
      {
        "question": "Peut-on se passer de top case sur le Forza 350 ?",
        "answer": "Oui pour un usage quotidien dans de nombreux cas. Le coffre est prévu pour deux casques intégraux et sa capacité est appréciée par un utilisateur du 2025. En duo, vérifie néanmoins que tes deux casques y rentrent avec leurs intercoms ; si tu pars en week-end, la bagagerie supplémentaire retrouvera vite son intérêt.",
        "sourceIds": [
          "B2",
          "B4"
        ]
      },
      {
        "question": "Les plastiques du Forza 350 peuvent-ils craquer ou vibrer ?",
        "answer": "Un propriétaire a signalé en 2023 des craquements de carénage sur son scooter neuf. Cela ne suffit pas à en faire un défaut généralisé. Si tu rencontres le problème, note les conditions dans lesquelles le bruit apparaît et fais-le reproduire lors d'un trajet avec l'atelier, plutôt que de démonter toi-même les habillages d'un véhicule sous garantie.",
        "sourceIds": [
          "B5"
        ]
      },
      {
        "question": "Faut-il faire une révision annuelle si tu roules peu en Forza 350 ?",
        "answer": "Ne te fie pas au seul compteur kilométrique. Un propriétaire de 350 encore sous garantie explique respecter les échéances annuelles même avec peu de kilomètres. Pour ton scooter, suis les échéances de temps et de distance du carnet correspondant à son millésime et conserve les factures. Évite de reporter l'entretien en attendant d'atteindre le prochain palier kilométrique.",
        "sourceIds": [
          "B6"
        ]
      }
    ],
    "sources": [
      {
        "code": "B1",
        "label": "Constructeur Forza350 2026, puissance et consommation",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/553544/dossier-de-presse-honda-forza-350-2026"
      },
      {
        "code": "B2",
        "label": "Avis individuel sur le modèle 2025, publié en juillet 2026",
        "url": "https://www.motoplanete.com/honda/11023/Forza-350-2025/contact.html"
      },
      {
        "code": "B3",
        "label": "Comparatif routier Honda 350 (2022)",
        "url": "https://www.caradisiac.com/comparatif-honda-sh-350-forza-350-et-x-adv-350-tout-pour-un-196661.htm"
      },
      {
        "code": "B4",
        "label": "Fiche officielle France, rangement",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html"
      },
      {
        "code": "B5",
        "label": "Question propriétaire, craquements juin 2023",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/CRAQUEMENT-DU-PLASTIQUE/4947100/200431"
      },
      {
        "code": "B6",
        "label": "Discussion entretien annuel, propriétaire 350 identifié dans les réponses",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/FORZA/VIDANGE/5216272/200431"
      }
    ]
  },
  "honda-forza-750-2026": {
    "model": "Honda Forza 750 (2026)",
    "questions": [
      {
        "question": "La boîte DCT du Forza 750 est-elle agréable en ville ?",
        "answer": "Les avis sont partagés. Un propriétaire passé du 2024 au 2025 apprécie la douceur gagnée par la boîte. D'autres commentaires et un essai relèvent encore des passages de rapports perceptibles à basse vitesse. Si tu viens d'un scooter à variateur, essaie-le dans la circulation lente : c'est là que tu sentiras le mieux la différence de fonctionnement.",
        "sourceIds": [
          "C1",
          "C2"
        ]
      },
      {
        "question": "Quelle est la consommation réelle du Forza 750 ?",
        "answer": "Un propriétaire du modèle 2025 annonce 3,1 L/100 km seul et 3,6 L/100 km à deux, avec une autonomie de 300 à 350 km selon son rythme. Pour un 750, c'est particulièrement intéressant si tu fais beaucoup de route. Ne transforme toutefois pas son meilleur résultat en consommation garantie pour tous tes déplacements.",
        "sourceIds": [
          "C1"
        ]
      },
      {
        "question": "Pourquoi le Forza 750 possède-t-il une chaîne plutôt qu'une courroie ?",
        "answer": "Le Forza 750 est conçu autour d'une mécanique de moto, avec boîte à double embrayage et transmission finale par chaîne. Si tu es habitué à un scooter à transmission finale sans chaîne, c'est une contrainte nouvelle : contrôle de tension, nettoyage et lubrification selon le carnet. Le sujet revient d'ailleurs dans les discussions de propriétaires.",
        "sourceIds": [
          "C2",
          "C3"
        ]
      },
      {
        "question": "Le coffre du Forza 750 est-il plus grand que celui du Forza 350 ?",
        "answer": "Non. Malgré son gabarit, le 750 ne propose que 22 litres sous la selle sur le millésime 2026, contre un espace prévu pour deux intégraux sur le 350. Un utilisateur du 750 de 2026 regrette d'ailleurs la difficulté à loger certaines grandes coques. Si tu veux ranger deux casques, prévois une solution de bagagerie.",
        "sourceIds": [
          "C1",
          "C4",
          "C5"
        ]
      },
      {
        "question": "Le Forza 750 est-il difficile à manœuvrer à l'arrêt ?",
        "answer": "Un utilisateur du 2025 apprécie son équilibre et son agilité une fois en mouvement, mais trouve le poids pénalisant lors des manœuvres. Si tu stationnes dans un garage en pente, c'est un point important. Sa selle de 790 mm facilite l'accès au sol, sans supprimer l'effort nécessaire pour le déplacer moteur coupé.",
        "sourceIds": [
          "C1",
          "C4"
        ]
      },
      {
        "question": "Forza 750 de 2024 ou de 2025 : quelles différences à l'usage ?",
        "answer": "Le 2025 est surtout intéressant pour les longues distances : il gagne notamment le régulateur de vitesse de série et la bulle électrique. Un propriétaire qui avait le 2024 souligne également la meilleure douceur du DCT. Si tu roules essentiellement en ville, une bonne occasion 2024 peut rester pertinente ; pour voyager régulièrement, nous privilégierions le modèle restylé.",
        "sourceIds": [
          "C1",
          "C4",
          "C6"
        ]
      }
    ],
    "sources": [
      {
        "code": "C1",
        "label": "Avis individuels datés sur les générations 2024–2026, dont consommation et changement de génération",
        "url": "https://www.motoplanete.com/honda/10910/Forza-750-2025/contact.html"
      },
      {
        "code": "C2",
        "label": "Essai et analyse secondaire de 177 commentaires, mélange de propriétaires et d'intéressés, millésimes parfois incertains",
        "url": "https://www.1000ps.com/fr-fr/article/3013812/honda-forza-750-2025-avis-et-retour-dexperience"
      },
      {
        "code": "C3",
        "label": "Fiche constructeur France, transmission finale",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-750/specifications.html"
      },
      {
        "code": "C4",
        "label": "Constructeur 2026, coffre et hauteur de selle",
        "url": "https://hondanews.eu/fr/fr/cars/media/pressreleases/541593/dossier-de-presse-honda-forza-750-2026"
      },
      {
        "code": "C5",
        "label": "Constructeur Forza350, rangement",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html"
      },
      {
        "code": "C6",
        "label": "Constructeur 2026, mécanique inchangée depuis 2025",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/541610/style-rafraichi-pour-les-forza-750-et-x-adv-2026"
      }
    ]
  },
  "honda-x-adv-750-2026": {
    "model": "Honda X-ADV 750 (2026)",
    "questions": [
      {
        "question": "Le Honda X-ADV est-il confortable sur les longs trajets ?",
        "answer": "Le ressenti dépend beaucoup de ta position. Un propriétaire ayant parcouru 15 000 km explique avoir besoin de pauses régulières, tandis qu'un autre apprécie le confort du pilote et du passager. Le modèle 2025 a bénéficié d'une selle redessinée ; si tu envisages de voyager souvent, ne transpose pas automatiquement le ressenti des anciens millésimes au nouveau.",
        "sourceIds": [
          "D1",
          "D2"
        ]
      },
      {
        "question": "Quelle est la consommation réelle du X-ADV 750 ?",
        "answer": "Un essai dynamique du modèle 2025 a relevé 4,7 L/100 km à l'ordinateur de bord. Un autre essai rapporte une consommation rarement supérieure à 4 L/100 km. Ce ne sont pas des moyennes de propriétaires, mais ces deux repères montrent pourquoi tu ne dois pas établir ton budget sur la seule valeur d'homologation si tu roules à un rythme soutenu.",
        "sourceIds": [
          "D2",
          "D3"
        ]
      },
      {
        "question": "Le X-ADV 750 est-il facile à conduire en ville malgré son poids ?",
        "answer": "Une fois lancé, son équilibre et son guidon donnent une bonne maîtrise de la trajectoire ; un essai du 2025 souligne cette agilité. En revanche, ses 237 kg et son assise assez large se rappellent à toi au moment de te garer. Un propriétaire de 1,72 m se dit satisfait de son ancien X-ADV : la taille seule ne détermine donc pas ton aisance.",
        "sourceIds": [
          "D1",
          "D2"
        ]
      },
      {
        "question": "Le X-ADV 750 est-il assez puissant pour doubler en duo ?",
        "answer": "Les propriétaires apprécient notamment la réactivité du DCT lorsqu'il rétrograde à la remise des gaz. Le bicylindre dispose de 69 Nm dans sa version 2026. Par rapport à l'ADV350, tu bénéficies de davantage de réserve pour les dépassements et les relances, sans devoir passer manuellement les rapports.",
        "sourceIds": [
          "D1",
          "D4"
        ]
      },
      {
        "question": "Le coffre du X-ADV 750 est-il suffisant pour partir à deux ?",
        "answer": "Honda France indique 21 litres et un rangement pour un casque sur sa fiche. Pour les trajets quotidiens, c'est pratique, mais à deux tu risques de manquer de place si vous transportez des affaires ou des casques supplémentaires. Le X-ADV est polyvalent sur la route ; pour le rangement, il reste moins généreux qu'un Forza 350.",
        "sourceIds": [
          "D5",
          "D6"
        ]
      },
      {
        "question": "X-ADV 750 ou Forza 750 : lequel choisir ?",
        "answer": "Les deux partagent leur bicylindre et leur DCT, mécaniquement inchangés pour 2026. Si tu aimes une position plus proche d'une moto et les petites routes, le X-ADV a du sens. Pour les longues liaisons essentiellement routières et une assise plus basse, je regarderais d'abord le Forza. Les témoignages sur le X-ADV sont contrastés sur le confort ; l'essai en duo est particulièrement pertinent ici.",
        "sourceIds": [
          "D1",
          "D2",
          "D7",
          "D8"
        ]
      }
    ],
    "sources": [
      {
        "code": "D1",
        "label": "Discussion propriétaires du X-ADV, avril 2024, anciens millésimes",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/X-ADV/EST-ELLE-CONFORTABLE/5160336/584225"
      },
      {
        "code": "D2",
        "label": "Essai X-ADV 2025, ergonomie et consommation",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/honda-x-adv-750.php"
      },
      {
        "code": "D3",
        "label": "Essai X-ADV 2025, consommation",
        "url": "https://www.emoto.com/essais/honda-x-adv-750-10307.php"
      },
      {
        "code": "D4",
        "label": "Constructeur X-ADV 2026, couple et DCT",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/541548/dossier-de-presse-honda-x-adv-2026"
      },
      {
        "code": "D5",
        "label": "Fiche France, coffre 21 L",
        "url": "https://moto.honda.fr/motorcycles/range/adventure/x-adv/specifications.html"
      },
      {
        "code": "D6",
        "label": "Fiche France Forza350, rangement",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/forza-350/specifications-and-price.html"
      },
      {
        "code": "D7",
        "label": "Constructeur, évolutions 2026 des deux 750",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/541610/style-rafraichi-pour-les-forza-750-et-x-adv-2026"
      },
      {
        "code": "D8",
        "label": "Constructeur Forza 750 2026, selle",
        "url": "https://hondanews.eu/fr/fr/cars/media/pressreleases/541593/dossier-de-presse-honda-forza-750-2026"
      }
    ]
  },
  "honda-sh-mode": {
    "model": "Honda SH Mode 125 (2027 ; retours des générations précédentes)",
    "questions": [
      {
        "question": "Le Honda SH Mode 125 est-il fiable au quotidien ?",
        "answer": "Deux utilisateurs apportent un recul intéressant : l'un déclarait 12 000 km en 2024 sans autre souci qu'une crevaison, après avoir changé sa batterie ; l'autre roulait depuis dix ans avec son SH Mode sans panne signalée. Si tu cherches un scooter à conserver longtemps pour aller travailler, ces témoignages sont rassurants. Ils concernent toutefois des modèles antérieurs au 2027.",
        "sourceIds": [
          "SM1"
        ]
      },
      {
        "question": "SH Mode 125 ou SH125i : lequel choisir ?",
        "answer": "Pour les petits trajets et les stationnements serrés, le Mode a ma préférence. Un habitué du modèle apprécie notamment son gabarit réduit, qui lui permet de le rentrer dans sa cave. Le SH125i reprend l'avantage si tu veux davantage de puissance et un freinage ABS. Ne confonds pas les deux scooters : ils ne proposent pas le même niveau d'équipement.",
        "sourceIds": [
          "SM2",
          "SM3",
          "SM5"
        ]
      },
      {
        "question": "Quelle est l'autonomie du Honda SH Mode 125 ?",
        "answer": "Avec 5,6 litres et une consommation homologuée de 2,1 L/100 km, Honda annonce une autonomie d'environ 265 km. Pour tes déplacements, garde une marge : faire le plein vers 210–230 km serait un repère prudent à ajuster selon ta consommation réelle. Le gain de place et la sobriété sont ici plus intéressants qu'un gros réservoir.",
        "sourceIds": [
          "SM3",
          "SM4"
        ]
      },
      {
        "question": "Le SH Mode 125 possède-t-il l'ABS ?",
        "answer": "Non. La version 2027 présentée en France utilise un freinage combiné CBS, avec disque à l'avant et tambour à l'arrière. Le CBS répartit le freinage mais n'empêche pas le blocage des roues. Si tu roules toute l'année, notamment sous la pluie, le SH125i ou le Liberty avec ABS avant méritent d'entrer dans ta comparaison.",
        "sourceIds": [
          "SM3",
          "SM5",
          "P4"
        ]
      },
      {
        "question": "Un casque intégral rentre-t-il sous la selle du SH Mode ?",
        "answer": "Honda annonce 18,5 litres et la possibilité d'y loger un intégral. Ce n'est pas pour autant un coffre universel : la forme de la calotte compte autant que le volume. Si tu dois aussi ranger des gants, un antivol et un sac, le top case optionnel de 35 litres devient particulièrement intéressant.",
        "sourceIds": [
          "SM3",
          "SM4"
        ]
      },
      {
        "question": "Le SH Mode est-il un bon premier scooter pour débuter ?",
        "answer": "Oui, surtout si tu n'es pas encore à l'aise avec le poids d'un GT à l'arrêt. Sa selle basse et son format étroit facilitent les manœuvres ; un propriétaire souligne aussi sa discrétion sonore et la simplicité de sa conduite. Pour les trajets exclusivement rapides, je regarderais plutôt un modèle plus puissant.",
        "sourceIds": [
          "SM2",
          "SM4"
        ]
      }
    ],
    "sources": [
      {
        "code": "SM1",
        "label": "Témoignages de propriétaires identifiant explicitement le SH Mode, 22 mai 2024",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/ACHAT-SCOOTER-POUR-UTILISATION-DANS-PARIS/5187843/571"
      },
      {
        "code": "SM2",
        "label": "Témoignage SH Mode (gabarit, bruit, usage), 8 septembre 2021",
        "url": "https://forum-auto.matmut.fr/forum/HONDA/SH/SCOOTER-POUR-FEMME/4568062/571"
      },
      {
        "code": "SM3",
        "label": "Honda France, caractéristiques 2027 et ancienne génération sur la même page",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh-mode-125/specifications.html"
      },
      {
        "code": "SM4",
        "label": "Honda France, présentation et coffre",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh-mode-125/overview.html"
      },
      {
        "code": "SM4",
        "label": "dossier 2027 (extrait indexé)",
        "url": "https://hondanews.eu/fr/fr/motorcycles/media/pressreleases/586974/dossier-de-presse-honda-sh-mode-125-2027"
      },
      {
        "code": "SM5",
        "label": "Honda France, SH125i",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html"
      },
      {
        "code": "P4",
        "label": "Piaggio France, Liberty S 125",
        "url": "https://www.piaggio.com/fr_FR/models/liberty/liberty-s-125-4t3v-2025/"
      }
    ]
  },
  "honda-adv125-2027": {
    "model": "Honda ADV125 (2027)",
    "questions": [
      {
        "question": "Honda ADV125 ou PCX 125 : est-ce que la différence se ressent vraiment ?",
        "answer": "Oui, mais pas au niveau des performances du moteur. Les deux partagent la même base mécanique de 12,5 ch. Le principal intérêt de l'ADV réside dans ses suspensions à plus grand débattement. Lors des premiers essais, le gain de confort s'est notamment fait sentir sur les bosses. Si tes trajets se limitent à des routes bien entretenues, le PCX reste un choix très cohérent.",
        "sourceIds": [
          "HA1",
          "HA2",
          "HA3"
        ]
      },
      {
        "question": "L'ADV125 peut-il rouler sur des chemins ?",
        "answer": "Sur un accès en gravier ou un chemin roulant, oui. Son débattement et ses 165 mm de garde au sol lui donnent davantage de marge qu'un scooter urbain classique. Un essayeur a cependant préféré rester assis sur la portion non goudronnée, la position debout étant peu naturelle. Ce n'est pas un trail : ne l'achète pas pour faire de l'enduro.",
        "sourceIds": [
          "HA2"
        ]
      },
      {
        "question": "Quelle est la vitesse maximale du Honda ADV125 ?",
        "answer": "Un premier essai en Sicile situe la vitesse affichée autour de 90 à 100 km/h selon le relief. La souplesse du moteur est appréciée, mais les dépassements demandent de l'anticipation. Pour les départementales et les liaisons périurbaines, c'est cohérent. Si ton trajet exige de tenir 110 km/h tous les jours, je ne le choisirais pas pour son seul look baroudeur.",
        "sourceIds": [
          "HA2"
        ]
      },
      {
        "question": "Le Honda ADV125 est-il fiable ?",
        "answer": "Il est trop tôt pour juger sa fiabilité propre : ce 125 a été présenté en novembre 2026. Sa mécanique issue du PCX est un point rassurant, sans que cela garantisse la longévité des nouveaux éléments de partie-cycle et d'équipement. Tu peux t'appuyer sur les premiers essais pour juger son agrément, pas encore sur un historique de propriétaires à 30 000 km.",
        "sourceIds": [
          "HA1",
          "HA3"
        ]
      },
      {
        "question": "Faut-il acheter un top case pour le Honda ADV125 ?",
        "answer": "Le top case Honda de 40 litres est proposé en option. Si tu roules à deux ou transportes ton équipement de travail, il peut éviter de transformer le rangement sous la selle en casse-tête. Demande un tarif avec la platine et le montage inclus : c'est le montant complet qu'il faut comparer avec les scooters livrés avec une bagagerie de série.",
        "sourceIds": [
          "HA1"
        ]
      },
      {
        "question": "Combien coûte un plein et quelle autonomie attendre de l'ADV125 ?",
        "answer": "Honda indique un réservoir de 8,1 litres et une consommation de 2,1 L/100 km en cycle homologué. Cela représente environ 386 km sur le papier, jusqu'à épuisement du réservoir. Avec une essence à 1,85 €/L à titre d'exemple, 8,1 litres reviennent à 15 €. Sur route rapide et en duo, prévois davantage de marge ; nous n'avons pas encore de relevés de propriétaires représentatifs.",
        "sourceIds": [
          "HA1"
        ]
      }
    ],
    "sources": [
      {
        "code": "HA1",
        "label": "Honda France, ADV125 2027, fiche technique et options",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/adv125/specifications.html"
      },
      {
        "code": "HA2",
        "label": "Premier essai en Sicile, novembre 2026 (suspensions, gravier, performances)",
        "url": "https://www.1000ps.com/fr-fr/article/3015097/essai-honda-adv125-2027-plus-de-debattement-plus-de-confort"
      },
      {
        "code": "HA3",
        "label": "Essai de lancement français, novembre 2026, lien mécanique PCX",
        "url": "https://www.caradisiac.com/avec-son-nouveau-scooter-125-crossover-a-3-999-eur-honda-va-t-elle-anesthesier-la-concurrence-chinoise-225300.htm"
      }
    ]
  },
  "yamaha-rayzr": {
    "model": "Yamaha RayZR 125 (2026)",
    "questions": [
      {
        "question": "Le Yamaha RayZR 125 est-il suffisamment puissant en ville ?",
        "answer": "C'est son faible poids qui fait la différence, pas sa puissance maximale. Un propriétaire italien de la version européenne 2025, qui déclare parcourir environ 70 km par jour, apprécie particulièrement son agilité dans le trafic et trouve en revanche le moteur lent hors agglomération. Pour un trajet essentiellement urbain, tu n'as pas nécessairement besoin d'un 125 de 15 ch.",
        "sourceIds": [
          "R1",
          "R2"
        ]
      },
      {
        "question": "Le RayZR 125 est-il concerné par un rappel de sécurité ?",
        "answer": "Oui. Un rappel publié le 13 mars 2026 et actualisé en septembre concerne l'étrier de frein avant : le piston peut ne pas revenir correctement après relâchement du levier. Si tu achètes une occasion, fais contrôler le numéro de série par Yamaha et demande la preuve de l'intervention. Un utilisateur italien rapporte avoir bénéficié du remplacement gratuit de son étrier. Si ton scooter est concerné, contacte le concessionnaire.",
        "sourceIds": [
          "R1",
          "R3"
        ]
      },
      {
        "question": "Le Yamaha RayZR 125 peut-il atteindre 20 000 km sans problème moteur ?",
        "answer": "Un propriétaire italien du 2025 Euro 5+ indique avoir parcouru 20 000 km en un an, y compris une journée de 400 km en montagne. Il décrit un entretien régulier, plus fréquent que celui qu'il attribue au constructeur, et ne signale pas de panne moteur dans son témoignage. C'est un exemple encourageant pour un gros rouleur, pas une garantie de longévité. Le carnet de ton millésime reste la référence.",
        "sourceIds": [
          "R1"
        ]
      },
      {
        "question": "Le RayZR 125 est-il vraiment économique en carburant ?",
        "answer": "La valeur Yamaha de 1,8 L/100 km est particulièrement basse. À cette consommation, 10 000 km représentent 180 litres. Mais ce chiffre d'homologation n'est pas une mesure de ton futur trajet : un rythme soutenu ou des accélérations répétées peuvent changer le résultat. Nous manquons de relevés européens comparables, plein à plein, pour annoncer une moyenne réelle.",
        "sourceIds": [
          "R4"
        ]
      },
      {
        "question": "Le RayZR possède-t-il l'ABS ?",
        "answer": "Non, il utilise un freinage combiné. Un essai relève une commande facile à doser, mais regrette l'absence d'ABS. Si tu roules régulièrement sur des chaussées humides, ce compromis mérite d'être pris au sérieux ; le NMAX ou le LTR proposent un ABS sur les versions documentées. Le prix d'achat ne doit pas être ton seul critère.",
        "sourceIds": [
          "R2",
          "R4",
          "QL1"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral dans le Yamaha RayZR ?",
        "answer": "Son coffre de 21 litres peut convenir à certains casques mais pas à tous. Un essayeur souligne notamment les limites avec les calottes volumineuses des casques récents. Apporte ton propre casque au moment de l'achat. Si le scooter doit aussi accueillir un sac de travail, une bagagerie complémentaire sera souvent plus pratique.",
        "sourceIds": [
          "R2"
        ]
      }
    ],
    "sources": [
      {
        "code": "R1",
        "label": "Témoignage individuel, utilisateur italien RayZR européen 2025 Euro 5+, 20 000 km",
        "url": "https://www.reddit.com/r/indianbikes/comments/1towsu0/how_is_yamaha_rayzr_125_fi_hybrid/"
      },
      {
        "code": "R2",
        "label": "Essai européen, 2026",
        "url": "https://www.1000ps.com/fr-fr/article/3014217/test-du-yamaha-rayzr-verification-dun-scooter-125cc-abordable"
      },
      {
        "code": "R3",
        "label": "RappelConso, référence SR/00712/26, 13 mars 2026, mise à jour 4 septembre 2026 ; période d'identification 01/01/2024–30/09/2025",
        "url": "https://rappel.conso.gouv.fr/fiche-rappel/49399/rapex"
      },
      {
        "code": "R4",
        "label": "Yamaha France, présentation RayZR",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/urban-mobility/pdp/rayzr/"
      },
      {
        "code": "R4",
        "label": "Yamaha France, présentation RayZR — lien complémentaire",
        "url": "https://www.yamaha-motor.eu/fr/fr/scooters/urban-mobility/pdp/rayzr-2026/"
      },
      {
        "code": "QL1",
        "label": "QJMotor France, version Euro 5 et caractéristiques",
        "url": "https://qjmotor.fr/product/ltr-125-qjmotor-scooter/"
      }
    ]
  },
  "piaggio-liberty": {
    "model": "Piaggio Liberty 125 (génération 2025–2026)",
    "questions": [
      {
        "question": "Le Piaggio Liberty 125 est-il fiable après plusieurs années ?",
        "answer": "Plusieurs témoignages sont rassurants : un utilisateur annonce huit ans sans panne et une autre propriétaire six ans sans problème. Les millésimes ne sont pas tous précisés et ne correspondent pas nécessairement à la dernière génération. Sur une occasion, je privilégierais donc un exemplaire suivi plutôt qu'un scooter moins kilométré dont tu ne connais pas l'historique.",
        "sourceIds": [
          "P1"
        ]
      },
      {
        "question": "Combien de kilomètres fait-on avec un plein de Liberty 125 ?",
        "answer": "Un essai italien mené en 2026 sur un mois et 1 200 km rapporte environ 2,6 à 2,7 L/100 km, soit 220 à 230 km pour six litres. C'est un repère plus concret que la seule consommation homologuée. Un propriétaire d'un ancien Liberty rapporte cependant 3,5 à 4 L/100 km selon la circulation. Si tu achètes d'occasion, le millésime et l'usage comptent donc beaucoup.",
        "sourceIds": [
          "P1",
          "P2"
        ]
      },
      {
        "question": "Le Liberty 125 est-il facile à manier pour un petit gabarit ?",
        "answer": "En roulant, son gabarit compact le rend accessible. À l'arrêt, c'est moins évident : une ancienne propriétaire de 1,54 m explique avoir eu du mal à le mettre sur la béquille centrale, et regrettait l'absence de latérale sur son exemplaire. Vérifie l'équipement exact du scooter convoité et teste aussi le stationnement, pas uniquement la hauteur de selle.",
        "sourceIds": [
          "P1",
          "P2"
        ]
      },
      {
        "question": "Le Piaggio Liberty 125 a-t-il l'ABS sur les deux roues ?",
        "answer": "Non. Sur la génération Euro 5+, l'ABS agit sur le disque avant ; le tambour arrière n'en bénéficie pas. Un essai prolongé a relevé une tendance au blocage arrière lors de fortes décélérations. Si tu compares le Liberty avec un Medley, l'ABS sur les deux roues de ce dernier est une différence concrète, au-delà du niveau de puissance.",
        "sourceIds": [
          "P2",
          "P4",
          "P5"
        ]
      },
      {
        "question": "Un casque intégral rentre-t-il dans le coffre du Liberty 125 ?",
        "answer": "Ne compte pas dessus pour un casque intégral classique. L'essai du modèle récent confirme un rangement sous la selle surtout adapté à un casque jet. Le Liberty est très pratique pour les petits trajets, mais si tu veux laisser ton intégral et ton équipement à destination, prévois plutôt un top case.",
        "sourceIds": [
          "P2"
        ]
      },
      {
        "question": "Liberty 125 ou Liberty S 125 : y a-t-il une différence de performances ?",
        "answer": "Sur les fiches françaises de cette génération, les deux partagent le même moteur i-get Euro 5+ et le même principe de freinage. Le S se distingue essentiellement par sa présentation. Si la différence de finition t'est indifférente, garde ton budget pour l'équipement réellement utile à ton quotidien.",
        "sourceIds": [
          "P3",
          "P4"
        ]
      }
    ],
    "sources": [
      {
        "code": "P1",
        "label": "Propriétaires, discussion du 27 août 2025 sur fiabilité, consommation et béquillage",
        "url": "https://forum-auto.matmut.fr/forum/PIAGGIO/LIBERTY/FIABILITE-ET-CONSO/5471611/493"
      },
      {
        "code": "P2",
        "label": "Essai d'un mois, 1 200 km, Italie, 16 septembre 2026",
        "url": "https://www.dueruote.it/prove/anteprime/2026/09/16/piaggio-liberty-125-perche-piace-cosi-tanto-noi-lo-abbiamo-provato-un-mese-e-abbiamo-capito-il-motivo/"
      },
      {
        "code": "P3",
        "label": "Piaggio France, Liberty 125",
        "url": "https://www.piaggio.com/fr_FR/models/liberty/liberty-125-4t3v-2025/"
      },
      {
        "code": "P4",
        "label": "Piaggio France, Liberty S 125",
        "url": "https://www.piaggio.com/fr_FR/models/liberty/liberty-s-125-4t3v-2025/"
      },
      {
        "code": "P5",
        "label": "Piaggio France, Medley",
        "url": "https://www.piaggio.com/fr_FR/models/medley/"
      }
    ]
  },
  "qjmotor-fort-n": {
    "model": "QJMotor Fort 125 N (2026)",
    "questions": [
      {
        "question": "Le Fort 125 N est-il une vraie alternative au Forza 125 et au XMAX 125 ?",
        "answer": "Si tu privilégies l'équipement et la capacité d'emport, il a de sérieux arguments. Les premiers essais espagnols apprécient le confort et la douceur du moteur. La version française est proposée avec une bulle électrique et un top case de 45 litres. Le Forza et le XMAX gardent pour eux davantage de recul sur les usages à fort kilométrage. Compare le prix équipé, mais aussi le réseau près de chez toi.",
        "sourceIds": [
          "FN1",
          "FN2",
          "FN3"
        ]
      },
      {
        "question": "Le Fort 125 N est-il vraiment hybride ?",
        "answer": "La version essayée en Espagne dispose d'une assistance électrique au moteur lors des phases d'accélération. Elle ne transforme pas ce GT en scooter électrique. Son intérêt se situe surtout dans les redémarrages, pas dans une augmentation garantie de la vitesse maximale. Avant de choisir pour cette raison, fais confirmer que la version française livrée dispose exactement du même système : la présentation française ne le détaille pas de la même manière.",
        "sourceIds": [
          "FN1",
          "FN2",
          "FN4"
        ]
      },
      {
        "question": "Deux casques intégraux rentrent-ils sous la selle du Fort N ?",
        "answer": "Ne considère pas la mention « deux casques » comme une garantie pour deux intégraux. Un essai espagnol décrit la possibilité d'y ranger un intégral et un jet. Le top case de 45 litres fourni sur l'offre française prend donc tout son sens si tu transportes régulièrement un passager ou beaucoup d'affaires.",
        "sourceIds": [
          "FN1",
          "FN3"
        ]
      },
      {
        "question": "Le Fort 125 N est-il assez maniable en ville malgré son poids ?",
        "answer": "Les premières prises en main décrivent un GT étonnamment facile à diriger. En revanche, son poids annoncé en France est de 160 kg : les manœuvres à la main ne sont pas celles d'un RayZR ou d'un LTR. Si tu dois le garer dans une pente ou le déplacer chaque matin entre deux voitures, prends ce critère au sérieux.",
        "sourceIds": [
          "FN1",
          "FN2"
        ]
      },
      {
        "question": "Le Fort N 125 est-il adapté aux trajets rapides ?",
        "answer": "Sa protection réglable et sa position de GT sont de bons arguments pour les trajets mixtes. Mais l'un des premiers essayeurs espagnols reste réservé sur les performances en haut de plage et n'a pas pu effectuer une mesure de vitesse maximale sur autoroute. Si tu choisis entre deux GT, ne te fie pas uniquement à la puissance affichée : teste les reprises dans les conditions de ton trajet.",
        "sourceIds": [
          "FN2",
          "FN3"
        ]
      },
      {
        "question": "Que disent les propriétaires sur la fiabilité du Fort 125 N ?",
        "answer": "Un utilisateur espagnol indique fin novembre 2026 être très satisfait après quelques mois d'utilisation ; il cherchait alors à échanger sur le comportement du variateur. C'est un premier retour, sans kilométrage détaillé ni historique d'entretien. On ne dispose pas encore d'assez de témoignages à long terme pour départager sa fiabilité de celle des GT japonais.",
        "sourceIds": [
          "FN5"
        ]
      }
    ],
    "sources": [
      {
        "code": "FN1",
        "label": "QJMotor France, équipement et caractéristiques, 14,7 ch, 160 kg, garantie 3 ans",
        "url": "https://qjmotor.fr/product/fort-125-n/"
      },
      {
        "code": "FN2",
        "label": "Essai espagnol, 9 décembre 2025",
        "url": "https://www.motorbikemag.es/prueba-qj-fort-125n-un-gt-para-todos/"
      },
      {
        "code": "FN3",
        "label": "Essai espagnol, confort, coffre intégral + jet",
        "url": "https://soymotero.net/pruebas/prueba-qj-motor-fort-125n/"
      },
      {
        "code": "FN4",
        "label": "Présentation et essai du système microhybride espagnol",
        "url": "https://motosx1000.com/qjmotor-fort-125n-el-scooter-mild-hybrid-que-desafia-al-segmento-125/"
      },
      {
        "code": "FN5",
        "label": "Témoignage individuel, 27 novembre 2026, Espagne",
        "url": "https://foro125.com/threads/qj-fort-125n.21861/"
      }
    ]
  },
  "qjmotor-ltr": {
    "model": "QJMotor LTR 125 (Euro 5 documenté ; disponibilité neuve 2027 à confirmer)",
    "questions": [
      {
        "question": "Le QJMotor LTR 125 est-il suffisamment puissant hors de la ville ?",
        "answer": "Son allure rétro ne dit pas grand-chose de son moteur : la fiche française affiche 14,7 ch et 118 kg. Les essais de 2024 apprécient ses accélérations ; l'un note toutefois un comportement plus vif à vitesse élevée avec ses petites roues. Si tu roules surtout en ville avec quelques départementales, c'est un compromis séduisant. Pour des liaisons rapides quotidiennes, un GT offre davantage de protection.",
        "sourceIds": [
          "QL1",
          "QL2",
          "QL3"
        ]
      },
      {
        "question": "Le LTR 125 est-il facile à prendre en main quand on débute ?",
        "answer": "Avec une selle à 760 mm et un poids contenu, il fait partie des modèles à essayer si tu n'es pas à l'aise sur un gros scooter. Un premier essai relève une position confortable et une mécanique souple. En décembre 2025, un acheteur portugais expliquait avoir retenu le LTR pour sa fille notamment pour la position, la hauteur et le poids, après une prise en main en concession sans essai routier. Ce choix rejoint les qualités ergonomiques relevées par la presse.",
        "sourceIds": [
          "QL1",
          "QL2",
          "QL4"
        ]
      },
      {
        "question": "Le QJMotor LTR 125 possède-t-il un vrai ABS ?",
        "answer": "Oui, la fiche française indique un frein à disque avec ABS à chacune des deux roues. C'est un argument important face aux scooters urbains à freinage combiné sans ABS. À prix comparable, je regarderais d'abord ce type de différence, avant le tableau de bord ou la finition.",
        "sourceIds": [
          "QL1"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral sous la selle du LTR 125 ?",
        "answer": "Le coffre du modèle espagnol essayé en 2024 ne pouvait accueillir qu'un casque ouvert. Un coffre arrière était livré dans cette offre espagnole, mais il ne faut pas en déduire qu'il est fourni en France. Si tu veux transporter ton intégral, fais chiffrer le top case, son support et le montage.",
        "sourceIds": [
          "QL1",
          "QL2"
        ]
      },
      {
        "question": "Le QJMotor LTR 125 est-il fiable à long terme ?",
        "answer": "Nous manquons encore de témoignages de propriétaires européens suffisamment détaillés sur ce modèle précis. Les essais de lancement sont encourageants pour l'agrément de conduite, mais ne répondent pas à la question de l'usure après plusieurs années. Si tu envisages un achat d'occasion, concentre-toi sur les factures, la disponibilité des pièces de transmission et l'état général du scooter.",
        "sourceIds": [
          "QL2",
          "QL3"
        ]
      },
      {
        "question": "Peut-on encore acheter un LTR 125 neuf en 2027 ?",
        "answer": "La fiche française consultée en décembre 2026 indique toujours une homologation Euro 5, pas Euro 5+. Avant de réserver un exemplaire neuf, demande au vendeur de confirmer par écrit le millésime, l'homologation et la possibilité d'immatriculation de ce véhicule précis. Cela évite de confondre une annonce encore visible avec une disponibilité réelle en 2027.",
        "sourceIds": [
          "QL1"
        ]
      }
    ],
    "sources": [
      {
        "code": "QL1",
        "label": "QJMotor France, version Euro 5 et caractéristiques",
        "url": "https://qjmotor.fr/product/ltr-125-qjmotor-scooter/"
      },
      {
        "code": "QL2",
        "label": "Essai espagnol, 2024, comportement, ergonomie et coffre",
        "url": "https://www.motofichas.com/pruebas/6811-prueba-qj-motor-mtx-125-ltr-125-y-fort-4-0"
      },
      {
        "code": "QL3",
        "label": "Essai espagnol, 23 avril 2024",
        "url": "https://www.mundodeportivo.com/solomoto/pruebas-motos/20240423/1002233317/prueba-qjmotor-mtx-125-ltr-125-gente-viene-fuerte.html"
      },
      {
        "code": "QL4",
        "label": "Témoignage d’achat portugais, 6–7 décembre 2025 ; prise en main statique uniquement",
        "url": "https://forumdacasa.com/discussion/48057/98/topico-das-motas/"
      }
    ]
  },
  "zontes-125-x": {
    "model": "Zontes 125 X (2026–2027)",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du Zontes 125 X ?",
        "answer": "Ne calcule pas ton budget sur les 1,8 L/100 km affichés par le constructeur français. Un propriétaire espagnol a noté ses pleins pendant ses 1 000 premiers kilomètres : il obtient 2,8 L/100 km, alors que son tableau de bord indiquait 2,0. Avec les 11 litres du réservoir, cela donne près de 390 km en théorie. Pour partir tranquille, prévois ton ravitaillement bien avant.",
        "sourceIds": [
          "ZX1",
          "ZX2"
        ]
      },
      {
        "question": "Le Zontes 125 X est-il un bon scooter pour débuter ?",
        "answer": "Ses 108 kg annoncés en ordre de marche et sa selle à 770 mm font une vraie différence quand tu dois le sortir d'un garage ou le déplacer à la main. Un essai relève une prise en main facile pour des conducteurs de tailles variées. Attention toutefois : les 15 ch et le réglage assez vif de la transmission n'en font pas un scooter particulièrement placide au démarrage.",
        "sourceIds": [
          "ZX1",
          "ZX3"
        ]
      },
      {
        "question": "Quelle est la vitesse maximale du Zontes 125 X ?",
        "answer": "Un essayeur espagnol a vu environ 125 km/h au compteur en descente, estimés à 110–115 km/h réels. Ce n'est pas une mesure de vitesse maximale sur le plat. Le moteur monte déjà assez haut dans les tours sur voie rapide ; si tu recherches avant tout une conduite reposante à 110 km/h, compare aussi les GT.",
        "sourceIds": [
          "ZX3"
        ]
      },
      {
        "question": "Deux casques intégraux rentrent-ils sous la selle du Zontes 125 X ?",
        "answer": "Le rangement est l'un des arguments les plus intéressants de ce petit scooter. Un essai confirme qu'il peut accueillir deux intégraux, mais relève une limite à l'avant avec une très grosse calotte XL–XXL. Si tu roules en duo, présente tes deux casques au vendeur avant de commander un top case dont tu n'aurais peut-être pas besoin.",
        "sourceIds": [
          "ZX1",
          "ZX3"
        ]
      },
      {
        "question": "Le Zontes 125 X est-il fiable ?",
        "answer": "Un premier propriétaire se dit satisfait après son rodage de 1 000 km, sans signaler de panne dans son bilan. C'est trop peu pour tirer des conclusions sur ce nouveau moteur et son cadre aluminium. Si tu comptes conserver ton scooter jusqu'à 50 000 km, le recul disponible sur un PCX ou un NMAX est aujourd'hui un avantage réel.",
        "sourceIds": [
          "ZX2",
          "ZX1"
        ]
      },
      {
        "question": "Le Zontes 125 X protège-t-il bien de la pluie ?",
        "answer": "Pas autant qu'un GT. Lors d'un essai sous une averse, la petite bulle et le tablier bas ont montré leurs limites. Si tu roules toute l'année, une bulle haute et un tablier de protection peuvent être plus utiles que des accessoires esthétiques. Ces deux équipements sont proposés au catalogue français.",
        "sourceIds": [
          "ZX3",
          "ZX1"
        ]
      }
    ],
    "sources": [
      {
        "code": "ZX1",
        "label": "Zontes France, fiche et accessoires",
        "url": "https://www.zontes.fr/scooter-125cc/125-x/"
      },
      {
        "code": "ZX2",
        "label": "Propriétaire espagnol, bilan du 22 novembre 2026, 1 000 km, consommation calculée aux pleins",
        "url": "https://foro125.com/threads/zontes-125x-por-fdx.21816/page-2"
      },
      {
        "code": "ZX3",
        "label": "Essai espagnol de lancement 2026, ergonomie, moteur, coffre et protection",
        "url": "https://www.moto1pro.com/pruebas-motos/zontes-125-x-15-cv-15-kg-menos-y-2688-euros-madera-de-superventas"
      }
    ]
  },
  "voge-sr1": {
    "model": "Voge SR1 125 (2024–2026, version française Euro 5+ actuelle)",
    "questions": [
      {
        "question": "Le Voge SR1 125 est-il fiable ?",
        "answer": "Les expériences ne sont pas toutes identiques. En 2024, un utilisateur se disait très satisfait après 3 000 km, notamment en ville. Un autre rapporte des coupures moteur à 7 000 km malgré trois entretiens dans le réseau. La cause et l'issue de cette panne ne sont pas établies. Si tu envisages une occasion, demande l'historique des interventions : ces deux récits ne suffisent pas à établir un taux de panne.",
        "sourceIds": [
          "VS1",
          "VS2"
        ]
      },
      {
        "question": "Le Voge SR1 125 peut-il tenir 110 km/h ?",
        "answer": "Un essai de 2024 a relevé 109 km/h au compteur sur le plat, mais seulement 98,4 km/h à la télémétrie. Pour un trajet à 80 ou 90 km/h, le SR1 reste cohérent. Si tu empruntes tous les jours une voie à 110 km/h, la puissance disponible pour relancer ou dépasser risque de te manquer.",
        "sourceIds": [
          "VS3"
        ]
      },
      {
        "question": "Quelle autonomie attendre du Voge SR1 125 ?",
        "answer": "Voge France annonce 2,7 L/100 km et un réservoir de 8 litres, soit environ 296 km sur le papier. Pour ton trajet domicile-travail, retiens plutôt un premier repère de ravitaillement autour de 230–250 km, puis ajuste-le avec tes propres relevés. Nous n'avons pas de mesure plein à plein suffisamment documentée sur le SR1 Euro 5+ français.",
        "sourceIds": [
          "VS4"
        ]
      },
      {
        "question": "Le Voge SR1 125 est-il confortable avec un passager ?",
        "answer": "Un essai espagnol apprécie la place réservée au passager et son assise, mais relève un arrière qui s'affaisse beaucoup à deux. Le modèle testé ne permettait pas de corriger la précharge, alors que la fiche française actuelle annonce des amortisseurs réglables. Si tu roules souvent en duo, vérifie cette différence sur ton exemplaire et fais adapter le réglage à la charge.",
        "sourceIds": [
          "VS3",
          "VS4"
        ]
      },
      {
        "question": "Le Voge SR1 125 est-il adapté aux petits gabarits ?",
        "answer": "Avec sa selle à 775 mm et deux positions pour les pieds, il est plutôt accueillant. Un propriétaire apprécie sa maniabilité et ne le trouve pas particulièrement lourd en circulation. Si tu hésites avec le SR1 ADV, le SR1 classique mérite d'être essayé en premier pour sa selle plus basse.",
        "sourceIds": [
          "VS1",
          "VS3",
          "VS4",
          "VA1"
        ]
      },
      {
        "question": "Quels défauts faut-il surveiller sur un Voge SR1 d'occasion ?",
        "answer": "Outre le démarrage et la régularité du ralenti, écoute le scooter à froid et lors des premières accélérations. Le signalement de coupures moteur à 7 000 km justifie cette vigilance, mais ne permet pas de désigner une pièce défectueuse. Un autre utilisateur français s'interrogeait sur des intervalles d'entretien différents entre son carnet et son garage : demande le carnet correspondant au millésime et les factures.",
        "sourceIds": [
          "VS2",
          "VS5"
        ]
      }
    ],
    "sources": [
      {
        "code": "VS1",
        "label": "Propriétaire, bilan 3 000 km, juin 2024",
        "url": "https://www.reddit.com/r/scooters/comments/1d9p5i7/my_beauty_voge_sr1_125cc/"
      },
      {
        "code": "VS2",
        "label": "Propriétaire, coupures moteur signalées à 7 000 km, septembre 2024",
        "url": "https://www.reddit.com/r/scooters/comments/1fr3hlu/voge_sr1_125_problems_start_at_7000km/"
      },
      {
        "code": "VS3",
        "label": "Essai espagnol du SR1, 2024, télémétrie, ergonomie et duo",
        "url": "https://www.moto125.cc/prueba-scooter-polivalente-voge-sr1-125-2"
      },
      {
        "code": "VS4",
        "label": "Voge France, version Euro 5+",
        "url": "https://vogefrance.fr/product/sr1/"
      },
      {
        "code": "VS5",
        "label": "Propriétaire français, discussion du 21 juin 2024 sur les intervalles d'entretien",
        "url": "https://forum.hardware.fr/hfr/Discussions/Auto-Moto/scootards-conseils-mecanique-sujet_29057_1724.htm"
      },
      {
        "code": "VA1",
        "label": "Voge France, caractéristiques et équipements",
        "url": "https://vogefrance.fr/product/sr1-adv/"
      }
    ]
  },
  "voge-sr16": {
    "model": "Voge SR16 125 (2025–2026)",
    "questions": [
      {
        "question": "Le Voge SR16 est-il plus confortable que le SR1 ?",
        "answer": "La grande roue avant de 16 pouces est intéressante si ton trajet comporte des raccords de bitume ou des chaussées irrégulières. Mais une grande roue ne suffit pas à rendre les suspensions moelleuses : un essai du SR16 relève un comportement parfois rebondissant lorsque les bosses se succèdent. Le gain de stabilité est à mettre en balance avec le confort réel sur ta route habituelle.",
        "sourceIds": [
          "V16A",
          "V16B"
        ]
      },
      {
        "question": "Peut-on mettre deux casques dans le Voge SR16 ?",
        "answer": "L'intérêt du SR16, c'est surtout de répartir tes affaires entre deux coffres. La dotation française annonce 29 litres sous la selle pour un jet ou un petit intégral et un top case de 34 litres. Un essayeur a réussi à ranger un intégral dans chacun des deux compartiments. Si tes casques sont volumineux, vérifie leur compatibilité avant de compter sur cette solution.",
        "sourceIds": [
          "V16A",
          "V16B"
        ]
      },
      {
        "question": "Le Voge SR16 125 consomme-t-il beaucoup ?",
        "answer": "L'essai espagnol du modèle 2025 évoque 2,5 à 2,6 L/100 km à rythme modéré, contre environ 2,9 lors de son propre parcours. Avec 7,8 litres, cela représente autour de 270 km théoriques à 2,9 L/100 km. Pour ne pas dépendre des derniers litres, programme ton plein plus tôt.",
        "sourceIds": [
          "V16A",
          "V16B"
        ]
      },
      {
        "question": "Le Voge SR16 convient-il aux grands conducteurs ?",
        "answer": "Le plancher plat est pratique, mais pas nécessairement très spacieux. Un essayeur chaussant du 41 a trouvé peu de marge pour placer ses pieds au centre. Avec une selle à 800 mm, vérifie aussi l'espace aux genoux et la position du guidon. Si tu mesures plus d'1,85 m, ne choisis pas le SR16 uniquement parce qu'il a de grandes roues.",
        "sourceIds": [
          "V16A",
          "V16B"
        ]
      },
      {
        "question": "Voge SR16 ou Honda SH125i : lequel choisir ?",
        "answer": "Le SR16 a de sérieux arguments si tu veux une bulle haute, des protège-mains et une bagagerie déjà comprise dans l'équipement français. Le SH125i est à considérer pour son moteur plus puissant et son historique de commercialisation. Si tu comptes garder le scooter longtemps, compare aussi les prix des révisions et le réseau près de chez toi, pas seulement la liste des équipements.",
        "sourceIds": [
          "V16A",
          "V16C"
        ]
      },
      {
        "question": "Le Voge SR16 est-il fiable pour rouler tous les jours ?",
        "answer": "Les essais de 2025 sont plutôt rassurants sur l'assemblage et la prise en main. Un essai prolongé par un membre d'une communauté portugaise existe aussi, mais il s'agit d'un véhicule prêté, pas d'un bilan de propriétaire à fort kilométrage. Nous n'avons pas encore de recul suffisant pour te promettre une tranquillité mécanique comparable à celle d'un modèle installé depuis plusieurs générations.",
        "sourceIds": [
          "V16B",
          "V16D"
        ]
      }
    ],
    "sources": [
      {
        "code": "V16A",
        "label": "Voge France, caractéristiques et équipements",
        "url": "https://vogefrance.fr/product/sr16/"
      },
      {
        "code": "V16B",
        "label": "Essai du 20 avril 2025, consommation, coffre, confort, ergonomie",
        "url": "https://www.motorbikemag.es/prueba-voge-sr16-2025-opinion/"
      },
      {
        "code": "V16C",
        "label": "Honda France, SH125i",
        "url": "https://moto.honda.fr/motorcycles/range/scooter/sh125i/specifications-and-price.html"
      },
      {
        "code": "V16D",
        "label": "Essai d'un véhicule prêté, communauté portugaise, février 2025",
        "url": "https://clubeportuguesmaxiscooters.org/forum/index.php?topic=42163.0"
      }
    ]
  },
  "voge-sr1-adv": {
    "model": "Voge SR1 ADV 125 (2024–2026)",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du Voge SR1 ADV ?",
        "answer": "Deux retours de propriétaires européens en 2026 sont assez proches : environ 2,5 L/100 km après 1 150 km pour l'un, entre 2,5 et 2,8 pour l'autre après 1 200 km. Un essai français relève 2,9. Avec 9 litres, 300 km sur un plein sont envisageables, mais garde une marge plutôt que de rouler jusqu'à la panne sèche.",
        "sourceIds": [
          "VA2",
          "VA3",
          "VA4"
        ]
      },
      {
        "question": "Le Voge SR1 ADV est-il adapté aux petits gabarits ?",
        "answer": "La selle à 810 mm est assez haute pour un 125. Un propriétaire de 1,77 m se trouve bien installé, mais un essayeur souligne que la largeur de l'assise complique l'appui des pieds. Si tu es moins grand, vérifie surtout ta capacité à reculer et à t'arrêter sur une chaussée en dévers.",
        "sourceIds": [
          "VA1",
          "VA3",
          "VA4"
        ]
      },
      {
        "question": "La bulle électrique protège-t-elle vraiment sur route ?",
        "answer": "Elle permet de changer la hauteur de la protection sans remplacer le pare-brise, mais ne fait pas de miracle. Un utilisateur de 1,77 m explique que même en position haute, le vent arrive sur son casque. Il préfère rouler bulle basse. Si tu cherches une protection intégrale pour les trajets d'hiver, ce détail compte davantage que le simple fait qu'elle soit électrique.",
        "sourceIds": [
          "VA1",
          "VA3"
        ]
      },
      {
        "question": "Le Voge SR1 ADV est-il à l'aise sous la pluie ?",
        "answer": "Les avis divergent sur les pneus d'origine. Un propriétaire allemand les a jugés trop glissants sur chaussée humide et les a remplacés ; un autre propriétaire apprécie leur comportement sans préciser de test sous la pluie. Ce n'est pas la preuve d'un défaut de la monte. Si tu roules par tous les temps, privilégie un pneu homologué offrant un comportement sous la pluie qui te convient.",
        "sourceIds": [
          "VA2",
          "VA3",
          "VA4"
        ]
      },
      {
        "question": "Peut-on ranger un casque modulable sous la selle du SR1 ADV ?",
        "answer": "Un propriétaire français n'arrive pas à y placer son modulable en taille L et utilise son top case. Voge annonce 29 litres en additionnant coffre et boîte à gants : ce n'est donc pas forcément le volume utile sous la selle. Apporte ton casque au moment de l'essai ; c'est le meilleur moyen de choisir la bagagerie adaptée.",
        "sourceIds": [
          "VA1",
          "VA3"
        ]
      },
      {
        "question": "Le Voge SR1 ADV est-il fiable et facile à utiliser au quotidien ?",
        "answer": "Les premiers bilans à 1 150 et 1 200 km sont globalement positifs, avec une maniabilité appréciée et aucune panne mécanique signalée dans ces deux récits. L'écran est jugé lisible par l'un, mais insuffisamment lumineux au soleil par l'autre. Le premier a payé 139 € pour sa première révision en Allemagne ; ce n'est pas un tarif français. À ce stade, l'agrément est mieux documenté que la longévité.",
        "sourceIds": [
          "VA2",
          "VA3"
        ]
      }
    ],
    "sources": [
      {
        "code": "VA1",
        "label": "Voge France, caractéristiques et équipements",
        "url": "https://vogefrance.fr/product/sr1-adv/"
      },
      {
        "code": "VA2",
        "label": "Propriétaire allemand, 1 150 km, 14 mai 2026, message édité le 22 octobre",
        "url": "https://www.voge-forum.de/viewtopic.php?t=1793"
      },
      {
        "code": "VA3",
        "label": "Propriétaire français, bilan du 27 juillet 2026 à plus de 1 200 km",
        "url": "https://forum-auto.caradisiac.com/topic/671352-pr%C3%A9sentation-voge-sr1-adv-125-2e-chinoiserie-%F0%9F%9B%B5/page/2/"
      },
      {
        "code": "VA4",
        "label": "Essai français 2026, ergonomie, consommation et freinage",
        "url": "https://urbaanews.com/voge-sr1-adv-125-essai-scooter-urbain/"
      }
    ]
  },
  "sym-jet-x": {
    "model": "SYM Jet X 125 (2021–2026, version Euro 5+ actuelle)",
    "questions": [
      {
        "question": "Le SYM Jet X 125 est-il fiable sous la pluie ?",
        "answer": "Sur les premières générations, des utilisateurs ont signalé des anomalies électriques après de fortes pluies, notamment des clignotants perturbés au freinage. Dans la même discussion, un autre propriétaire à 2 500 km dit avoir roulé sous de grosses averses sans incident. Si tu achètes un Jet X de 2021 à 2023, vérifie les commandes, l'éclairage et les éventuelles réparations électriques. Rien ne permet d'affirmer que le problème concerne tous les scooters, ni qu'il persiste sur l'Euro 5+.",
        "sourceIds": [
          "JX1"
        ]
      },
      {
        "question": "Quelle est l'autonomie réelle du SYM Jet X 125 ?",
        "answer": "Un utilisateur a parcouru environ 240 km avec 6 litres, soit 2,5 L/100 km, puis a constaté une baisse d'autonomie à 180–190 km avec des pneus insuffisamment gonflés. Le réservoir actuel fait 7,5 litres. Pour établir ton propre repère, relève les litres ajoutés et les kilomètres parcourus plutôt que de te fier aux seuls segments de la jauge.",
        "sourceIds": [
          "JX1",
          "JX2"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral sous la selle du Jet X ?",
        "answer": "Les essais ne donnent pas tous le même résultat : l'un n'a pu ranger qu'un jet, l'autre a logé un intégral. Ce désaccord illustre bien les limites de la forme du coffre. Si tu utilises un modulable ou une grande calotte, prends ton casque pour vérifier et envisage le porte-bagages optionnel si nécessaire.",
        "sourceIds": [
          "JX3",
          "JX4",
          "JX5"
        ]
      },
      {
        "question": "Le SYM Jet X est-il confortable pour les grands gabarits ?",
        "answer": "C'est plutôt un scooter compact. Un essai français de 2022 souligne que la place peut manquer au-delà d'environ 1,80 m. Si tu as de longues jambes, assieds-toi bien au fond de la selle et tourne le guidon des deux côtés à l'arrêt : tu verras vite si tes genoux sont gênés.",
        "sourceIds": [
          "JX3"
        ]
      },
      {
        "question": "Le Jet X 125 est-il agréable hors de la ville ?",
        "answer": "Ses 12,6 ch lui donnent des départs convaincants et ses roues de 14 pouces contribuent à sa stabilité. Un essai européen note néanmoins une suspension plutôt ferme ; un essai français juge la protection du buste et des jambes limitée. Pour des liaisons périurbaines, ça se défend. Si tu passes beaucoup de temps sur des voies rapides par mauvais temps, un GT peut être plus agréable.",
        "sourceIds": [
          "JX2",
          "JX3",
          "JX4"
        ]
      },
      {
        "question": "Quelle différence entre le Jet X Euro 5 et Euro 5+ ?",
        "answer": "Le modèle actuellement présenté en France est bien identifié ABS TCS Euro 5+. Le Jet X de lancement disposait déjà de l'ABS, du démarrage sans clé et de l'alarme. Ne déduis pas de la présence de l'ABS que tous les anciens modèles disposent aussi du contrôle de traction : vérifie le millésime et l'équipement exact.",
        "sourceIds": [
          "JX2",
          "JX6"
        ]
      }
    ],
    "sources": [
      {
        "code": "JX1",
        "label": "Discussion de propriétaires commencée en avril 2023, consommation, météo, incidents électriques",
        "url": "https://www.reddit.com/r/scooters/comments/12srw1k/my_new_125cc_scooter_sym_jet_x/"
      },
      {
        "code": "JX2",
        "label": "SYM France, Jet X ABS TCS Euro 5+",
        "url": "https://www.symfrance.com/fr/models/jet-x-125-abs-tcs-e5.html"
      },
      {
        "code": "JX3",
        "label": "Essai français 2022",
        "url": "https://urbaanews.com/essai-sym-jet-x-125-style-et-compacite-assumes/"
      },
      {
        "code": "JX4",
        "label": "Essai espagnol de l'ancienne version",
        "url": "https://www.highmotor.com/fr/essai-sym-jet-x-125-larme-absolue-pour-la-ville.html"
      },
      {
        "code": "JX5",
        "label": "SYM France, porte-bagages accessoire",
        "url": "https://www.symfrance.com/fr/accessories/rear-carrier-sym-jet14.html"
      },
      {
        "code": "JX6",
        "label": "Présentation du modèle de lancement 2021",
        "url": "https://www.asso-scooter.org/Sym-Jet-X-125-2021-nouveau-Jet-GTi"
      }
    ]
  },
  "sym-adx": {
    "model": "SYM ADX 125 (2023–2026, version Euro 5+ actuelle)",
    "questions": [
      {
        "question": "Le SYM ADX 125 est-il fiable après 20 000 km ?",
        "answer": "Un propriétaire turc explique en juillet 2025 avoir dépassé 21 000 km sans problème signalé, en utilisant son ADX presque chaque jour. Son principal reproche concerne les accélérations au départ, qu'il trouve un peu lentes. C'est un témoignage encourageant pour un usage régulier, mais il ne permet pas de garantir la même longévité sur tous les exemplaires ni sur la version française Euro 5+.",
        "sourceIds": [
          "ADX1"
        ]
      },
      {
        "question": "Combien de kilomètres peut-on faire avec un plein du SYM ADX 125 ?",
        "answer": "Son réservoir de 15 litres est un vrai atout si tu n'aimes pas passer à la station toutes les semaines. Un propriétaire portugais de 2026 estime sa consommation à 2,6 L/100 km, soit environ 577 km théoriques jusqu'à épuisement. Ce n'est pas une autonomie mesurée plein à plein. Même en prenant une hypothèse plus prudente de 3 L/100 km, le calcul donne 500 km au total ; garde une réserve pour tes trajets.",
        "sourceIds": [
          "ADX2",
          "ADX3"
        ]
      },
      {
        "question": "Le SYM ADX 125 est-il confortable sur les mauvaises routes ?",
        "answer": "Les avis clients sont contrastés. Deux commentaires publiés par un distributeur britannique en juin 2026 vont de suspensions très appréciées à des secousses jugées trop importantes. Sans connaître la charge, la pression des pneus ou le réglage des suspensions, impossible de trancher. Si tu hésites pour tes trajets sur chaussée abîmée, essaie-le sur ce type de route plutôt que sur un boulevard parfaitement lisse.",
        "sourceIds": [
          "ADX4"
        ]
      },
      {
        "question": "SYM ADX ou Voge SR1 ADV : lequel choisir pour aller travailler ?",
        "answer": "L'ADX a ma préférence si ta priorité est d'espacer les ravitaillements : 15 litres contre 9 sur le SR1 ADV. Le Voge offre notamment une bulle électrique, appréciable si tes parcours alternent ville et route. Un propriétaire de l'ADX a aussi retenu la proximité de son concessionnaire dans sa décision. Pour un usage quotidien, c'est un critère qui peut compter autant que le niveau d'équipement.",
        "sourceIds": [
          "ADX2",
          "ADX3",
          "VA1",
          "VA4"
        ]
      },
      {
        "question": "Le SYM ADX 125 est-il assez spacieux pour les grands gabarits ?",
        "answer": "Malgré son allure de petit maxi-scooter, l'ADX reste compact. Un propriétaire portugais de 1,80 m, venu d'un GT, a été surpris par ses dimensions réduites ; il apprécie en revanche sa maniabilité. Un utilisateur britannique aurait aimé une selle plus grande. Si tu roules souvent en duo, teste l'espace restant une fois le passager installé.",
        "sourceIds": [
          "ADX2",
          "ADX4"
        ]
      },
      {
        "question": "Le SYM ADX 125 Euro 5+ est-il livré avec un porte-bagages ?",
        "answer": "Oui, SYM France indique explicitement un porte-bagages de série sur la version Euro 5+, ainsi que l'absence des soufflets d'amortisseurs des illustrations antérieures. Sur un ancien modèle, le support peut être à ajouter. Si tu cherches une occasion pour transporter ton matériel, ce détail peut éviter une dépense supplémentaire ; le top case lui-même reste à vérifier dans l'offre du vendeur.",
        "sourceIds": [
          "ADX3"
        ]
      }
    ],
    "sources": [
      {
        "code": "ADX1",
        "label": "Témoignage de propriétaire turc à 21 000 km, juillet 2025, extrait indexé (ouverture directe non disponible)",
        "url": "https://www.reddit.com/r/motorsikleTR/comments/1lr02yr/"
      },
      {
        "code": "ADX2",
        "label": "Propriétaire portugais, modèle 2026, comparaison d'achat et usage",
        "url": "https://clubeportuguesmaxiscooters.org/forum/index.php/topic,41707.0.html"
      },
      {
        "code": "ADX3",
        "label": "SYM France, version Euro 5+ et porte-bagages",
        "url": "https://www.symfrance.com/fr/models/adx-125-abs-e5_.html"
      },
      {
        "code": "ADX4",
        "label": "Avis clients diffusés par le réseau britannique, 1 et 2 juin 2026, kilométrage non précisé",
        "url": "https://symuk.co.uk/model/2025-sym-adx-125cc-lc-1388/pmw-scooters-bikes-54"
      },
      {
        "code": "VA1",
        "label": "Voge France, caractéristiques et équipements",
        "url": "https://vogefrance.fr/product/sr1-adv/"
      },
      {
        "code": "VA4",
        "label": "Essai français 2026, ergonomie, consommation et freinage",
        "url": "https://urbaanews.com/voge-sr1-adv-125-essai-scooter-urbain/"
      }
    ]
  },
  "kymco-sky-town": {
    "model": "Kymco Sky Town 125",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du Kymco Sky Town 125 ?",
        "answer": "Un propriétaire espagnol annonce 2,1 L/100 km après 850 km de rodage, sans dépasser 70 km/h. C'est encourageant pour la ville, mais ne prends pas cette valeur pour acquise si tu roules régulièrement à 90 km/h. Avec 7 litres, une consommation de 2,5 L/100 km donnerait 280 km en théorie.",
        "sourceIds": [
          "ST1",
          "ST2"
        ]
      },
      {
        "question": "Le Sky Town 125 peut-il rouler sur voie rapide ?",
        "answer": "Un essai français a dépassé légèrement les 110 km/h au compteur, avec de l'élan. Tu peux donc envisager les trajets périurbains, mais sur une voie à 110 km/h, tu risques de manquer de marge pour dépasser.",
        "sourceIds": [
          "ST2"
        ]
      },
      {
        "question": "Peut-on ranger un casque intégral sous la selle du Sky Town ?",
        "answer": "Le coffre de 28 litres est moins pratique que son volume ne le laisse penser : un essai a buté sur les casques volumineux. Le top case fourni sur la dotation française de lancement compense ce défaut. Emporte ton casque si tu hésites entre ce Kymco et un scooter GT.",
        "sourceIds": [
          "ST3",
          "ST4"
        ]
      },
      {
        "question": "Le Sky Town est-il facile à conduire en ville ?",
        "answer": "Un propriétaire espagnol, arrivé à environ 2 500 km, apprécie sa facilité à se faufiler et sa capacité de chargement pour les courses. C'est précisément là que ce petit Kymco prend son intérêt, plutôt que sur les longs trajets à vitesse élevée.",
        "sourceIds": [
          "ST1"
        ]
      },
      {
        "question": "Le Sky Town 125 a-t-il l'ABS ?",
        "answer": "Attention aux variantes : l'essai du modèle français de 2024 décrit un freinage combiné, pas un ABS. Une version ABS est proposée sur d'autres marchés. Si l'ABS est important pour toi, ne te contente pas du nom Sky Town dans une annonce d'occasion : vérifie la version exacte.",
        "sourceIds": [
          "ST4",
          "ST3"
        ]
      },
      {
        "question": "Le Kymco Sky Town 125 est-il fiable ?",
        "answer": "Le retour positif à 2 500 km ne suffit pas pour juger le vieillissement du moteur ou de la transmission. Pour une occasion, privilégie un exemplaire accompagné de son carnet et de factures plutôt qu'un faible kilométrage sans historique.",
        "sourceIds": [
          "ST1"
        ]
      }
    ],
    "sources": [
      {
        "code": "ST1",
        "label": "ForoKymco, propriétaires espagnols, fil démarré en novembre 2024, rodage 850 km et bilan 2 500 km",
        "url": "https://www.forokymco.es/topic/49164-abriendo-el-foro-de-la-skytown-con-mi-peque/"
      },
      {
        "code": "ST2",
        "label": "Le Repaire des Motards, essai 2024",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/kymco-sky-town-125.php"
      },
      {
        "code": "ST3",
        "label": "Kymco France",
        "url": "https://www.kymco.fr/fr/scooters/sky-town-125/"
      },
      {
        "code": "ST4",
        "label": "Caradisiac, essai 2024",
        "url": "https://www.caradisiac.com/essai-kymco-skytown-125-petit-et-costaud-209015.htm"
      },
      {
        "code": "ST4",
        "label": "variante espagnole ABS",
        "url": "https://www.kymco.es/scooters/skytown-125-abs"
      }
    ]
  },
  "kymco-downtown-gt": {
    "model": "Kymco Downtown GT 125",
    "questions": [
      {
        "question": "Le Downtown GT 125 est-il assez rapide pour l'autoroute ?",
        "answer": "Un propriétaire de la nouvelle génération GT rapporte seulement 107 km/h au compteur sur son exemplaire. Si tu dois faire quotidiennement des dizaines de kilomètres sur autoroute, nous privilégierions un modèle offrant davantage de réserve de puissance, voire une cylindrée supérieure si ton permis le permet.",
        "sourceIds": [
          "DT1"
        ]
      },
      {
        "question": "Le Downtown 125 est-il fiable à fort kilométrage ?",
        "answer": "En septembre 2025, un propriétaire d'un Downtown acheté en 2018 déclarait 48 000 km sans souci, avec entretien dans le réseau. C'est un retour intéressant pour l'ancienne génération, pas une preuve de la même longévité sur le GT actuel.",
        "sourceIds": [
          "DT1"
        ]
      },
      {
        "question": "Quelle autonomie peut-on espérer avec le Downtown GT ?",
        "answer": "Le réservoir de 12,5 litres est un vrai atout pour espacer les pleins. Sur la base des 2,7 L/100 km annoncés, il représente environ 463 km théoriques ; ce n'est pas une autonomie mesurée sur route. Pour un usage quotidien, conserve une marge avant la réserve.",
        "sourceIds": [
          "DT2"
        ]
      },
      {
        "question": "Le Downtown GT est-il adapté aux petits gabarits ?",
        "answer": "Avec une selle à 800 mm et 172 kg annoncés, il n'a rien d'un petit scooter de ville. Si ton stationnement est en pente ou serré entre deux véhicules, essaie surtout les manœuvres moteur coupé : c'est là que son gabarit peut devenir contraignant.",
        "sourceIds": [
          "DT2"
        ]
      },
      {
        "question": "Downtown GT ou Sky Town : lequel choisir ?",
        "answer": "Le Downtown a davantage de sens si tu privilégies le confort routier, le réservoir et le freinage ABS. Pour un trajet urbain avec beaucoup de stationnements, le Sky Town est plus compact et son équipement de transport mérite d'être comparé avant de payer le supplément d'un GT.",
        "sourceIds": [
          "DT2",
          "DT3"
        ]
      },
      {
        "question": "Faut-il changer la bulle du Downtown GT ?",
        "answer": "La protection dépend aussi de ta taille. Kymco propose une bulle GT plus haute que celle d'origine ; avant de l'acheter, roule avec la bulle standard pour savoir si tu veux réduire le vent sur le torse ou les turbulences autour du casque.",
        "sourceIds": [
          "DT2"
        ]
      }
    ],
    "sources": [
      {
        "code": "DT1",
        "label": "Forum Matmut, discussion du 8–9 septembre 2025, propriétaires de GT et d'anciennes générations",
        "url": "https://forum-auto.matmut.fr/forum/KYMCO/DOWNTOWN/AVIS-SCOOT/5478557/293251"
      },
      {
        "code": "DT2",
        "label": "Kymco France, caractéristiques et accessoires",
        "url": "https://www.kymco.fr/fr/scooters/downtown-gt-125/"
      },
      {
        "code": "DT3",
        "label": "Kymco France, Sky Town",
        "url": "https://www.kymco.fr/fr/scooters/sky-town-125/"
      }
    ]
  },
  "tvs-jupiter": {
    "model": "TVS Jupiter 125",
    "questions": [
      {
        "question": "Quelle est la consommation réelle du TVS Jupiter 125 ?",
        "answer": "Un propriétaire indien d'un Jupiter 2023 rapporte environ 62 km par litre après son entretien, soit 1,6 L/100 km. Il s'interroge lui-même sur ce résultat. C'est proche de la valeur annoncée par TVS France, mais nous n'avons pas de relevé plein à plein sur la version française pour confirmer cette sobriété.",
        "sourceIds": [
          "JU1",
          "JU2"
        ]
      },
      {
        "question": "Deux casques rentrent-ils sous la selle du Jupiter ?",
        "answer": "Oui pour deux jets selon TVS, pas nécessairement pour deux intégraux. Le propriétaire cité apprécie aussi la place disponible pour ses affaires. Si tu utilises ton scooter pour les courses, ce rangement est l'un de ses meilleurs arguments.",
        "sourceIds": [
          "JU1",
          "JU2"
        ]
      },
      {
        "question": "Le TVS Jupiter 125 est-il fiable ?",
        "answer": "Un utilisateur indien de la génération 2023 se dit satisfait après un an et demi et 3 000 km, sans incident récent. Le kilométrage reste trop faible pour un jugement à long terme. En France, le suivi par un atelier proche de chez toi compte autant que la garantie annoncée.",
        "sourceIds": [
          "JU1",
          "JU2"
        ]
      },
      {
        "question": "Le Jupiter 125 est-il à l'aise sur route à 90 km/h ?",
        "answer": "Avec 8 ch annoncés en France, le Jupiter est avant tout un outil de déplacement urbain. Pour des dépassements répétés ou des trajets rapides en duo, nous préférerions comparer un 125 plus puissant.",
        "sourceIds": [
          "JU2"
        ]
      },
      {
        "question": "Comment fait-on le plein sans ouvrir la selle ?",
        "answer": "La trappe se trouve à l'avant du scooter. Tu peux donc faire le plein sans décharger ton coffre, un détail appréciable quand il est rempli de courses ou que tu as un sac fixé sur la selle.",
        "sourceIds": [
          "JU2"
        ]
      },
      {
        "question": "Jupiter ou NTORQ : lequel choisir ?",
        "answer": "Le Jupiter est le plus intéressant si ton premier critère est la capacité de rangement et une conduite tranquille. Si tu veux davantage de répondant et une instrumentation connectée, compare aussi le NTORQ. Leurs pièces ne sont pas nécessairement interchangeables.",
        "sourceIds": [
          "JU2",
          "JU3"
        ]
      }
    ],
    "sources": [
      {
        "code": "JU1",
        "label": "Team-BHP, bilan propriétaire indien 2023 après 18 mois et 3 000 km, février 2025",
        "url": "https://www.team-bhp.com/news/my-tvs-jupiter-125-ownership-review-after-15-years-and-3000km"
      },
      {
        "code": "JU2",
        "label": "TVS France",
        "url": "https://france.tvsmotor.com/fr/nos-mod%C3%A8les/jupiter-125"
      },
      {
        "code": "JU3",
        "label": "TVS France, NTORQ",
        "url": "https://france.tvsmotor.com/fr/nos-mod%C3%A8les/ntorq-125"
      }
    ]
  },
  "tvs-ntorq": {
    "model": "TVS NTORQ 125",
    "questions": [
      {
        "question": "Quelle consommation réelle attendre du TVS NTORQ 125 ?",
        "answer": "Les témoignages indiens montrent de gros écarts : un utilisateur rapporte être passé d'environ 29 à 36 km/l en modifiant son trajet quotidien, soit environ 3,4 à 2,8 L/100 km. Un autre annonce seulement 24 km/l. La circulation et la version du scooter comptent beaucoup ; ces relevés ne sont pas des mesures du Race Edition français.",
        "sourceIds": [
          "NT1"
        ]
      },
      {
        "question": "Le NTORQ est-il adapté à l'autoroute ?",
        "answer": "Les 9,39 ch de la version française en font surtout un scooter de ville. Son apparence sportive ne doit pas te faire attendre les performances d'un 125 de 15 ch. Pour rouler quotidiennement sur voie rapide, compare les modèles avec davantage de puissance.",
        "sourceIds": [
          "NT2"
        ]
      },
      {
        "question": "Le NTORQ est-il fiable à long terme ?",
        "answer": "Un propriétaire indien de la première génération décrit des différences de qualité de service entre concessions. Ce retour ancien ne démontre pas un défaut mécanique de la version européenne. Avant l'achat, identifie surtout l'atelier qui suivra ton scooter et les délais de disponibilité des pièces courantes.",
        "sourceIds": [
          "NT3",
          "NT2"
        ]
      },
      {
        "question": "Le NTORQ est-il équipé de l'ABS ?",
        "answer": "La fiche française présente un disque avant et un freinage combiné SBT ; elle ne revendique pas d'ABS. Ce n'est pas la même fonction : le freinage combiné répartit l'effort, l'ABS intervient contre le blocage. Si c'est un critère déterminant pour toi, compare les équipements réels.",
        "sourceIds": [
          "NT2"
        ]
      },
      {
        "question": "À quoi sert le Bluetooth du NTORQ ?",
        "answer": "La navigation virage par virage et les informations de trajet peuvent éviter de multiplier les écrans sur le guidon. N'en fais pas ton premier critère si tu n'utilises jamais ces fonctions : regarde d'abord la lisibilité du compteur en plein soleil et la prise en main du scooter.",
        "sourceIds": [
          "NT2"
        ]
      },
      {
        "question": "Peut-on commander des pièces de NTORQ Race XP indien pour le modèle français ?",
        "answer": "Pas sur le seul nom NTORQ. Le Race XP indien et le Race Edition français n'ont pas les mêmes caractéristiques de puissance annoncées. Pour une courroie, un filtre ou des galets, demande une référence compatible avec ton numéro de série plutôt que de commander la pièce la moins chère trouvée à l'étranger.",
        "sourceIds": [
          "NT2",
          "NT4"
        ]
      }
    ],
    "sources": [
      {
        "code": "NT1",
        "label": "Team-BHP, fil de propriétaires indiens, consommation et variations",
        "url": "https://www.team-bhp.com/forum/motorbikes/198487-tvs-ntorq-125-ownership-review-13.html"
      },
      {
        "code": "NT2",
        "label": "TVS France",
        "url": "https://france.tvsmotor.com/fr/nos-mod%C3%A8les/ntorq-125"
      },
      {
        "code": "NT3",
        "label": "Team-BHP, retour de propriétaire 2018",
        "url": "https://www.team-bhp.com/forum/motorbikes/198487-tvs-ntorq-125-ownership-review.html"
      },
      {
        "code": "NT4",
        "label": "TVS, gamme indienne 2026",
        "url": "https://www.tvsmotor.com/media/blog/tvs-ntorq-125-specs-variants-and-new-colours"
      }
    ]
  },
  "orcal-vorei": {
    "model": "Orcal Vorei 125",
    "questions": [
      {
        "question": "Quelle est la vitesse maximale de l'Orcal Vorei 125 ?",
        "answer": "Un essai français relève 112 km/h chronométrés et de bonnes accélérations jusqu'à 90 km/h. C'est intéressant si ton trajet alterne ville et départementales. En revanche, tenir 110 km/h en toutes circonstances, notamment face au vent, reste autre chose.",
        "sourceIds": [
          "VO1"
        ]
      },
      {
        "question": "L'Orcal Vorei convient-il aux petits gabarits ?",
        "answer": "La selle à 760 mm et sa partie avant étroite facilitent l'accès au sol, selon un essai. Ne confonds pas pour autant selle basse et scooter léger : les manœuvres moteur coupé méritent un essai si tu te gares dans un espace étroit.",
        "sourceIds": [
          "VO1",
          "VO2"
        ]
      },
      {
        "question": "Un casque intégral rentre-t-il sous la selle du Vorei ?",
        "answer": "Le coffre est décrit pour un casque jet, plutôt que pour un intégral volumineux. Si tu roules tous les jours avec un intégral et que tu veux le laisser sur le scooter, le porte-paquets permet d'envisager un top case.",
        "sourceIds": [
          "VO1",
          "VO2"
        ]
      },
      {
        "question": "Le Vorei 125 est-il confortable sur les routes abîmées ?",
        "answer": "L'essayeur a apprécié le travail des suspensions et l'assise sur les revêtements irréguliers. Les pneus d'origine lui ont donné satisfaction sur le sec ; nous ne disposons pas d'un retour aussi précis sur leur comportement sous la pluie.",
        "sourceIds": [
          "VO1"
        ]
      },
      {
        "question": "L'Orcal Vorei 125 est-il fiable ?",
        "answer": "Nous n'avons pas trouvé de bilan de propriétaire suffisamment détaillé à 20 000 ou 30 000 km. Un bon essai routier ne permet pas de prédire la durée de vie du moteur ou de l'électronique. Si tu envisages de le garder longtemps, vérifie notamment le suivi et les pièces d'usure disponibles près de chez toi.",
        "sourceIds": [
          "VO1",
          "VO2"
        ]
      },
      {
        "question": "Vorei ou Arios+ : quelle différence au quotidien ?",
        "answer": "Le Vorei privilégie un plancher plat et une selle accessible ; l'Arios+ mise davantage sur le style adventure, la protection et le pare-brise réglable. Pour de courts déplacements avec des arrêts fréquents, le premier mérite d'être essayé en priorité.",
        "sourceIds": [
          "VO2",
          "AR1"
        ]
      }
    ],
    "sources": [
      {
        "code": "VO1",
        "label": "Urbaanews, essai routier 2025",
        "url": "https://urbaanews.com/essai-orcal-vorei-125-un-outsider-de-tout-premier-choix/"
      },
      {
        "code": "VO2",
        "label": "Orcal, caractéristiques France",
        "url": "https://orcal-motor.fr/scooters/vorei-125cc/"
      },
      {
        "code": "AR1",
        "label": "Orcal, Arios+",
        "url": "https://orcal-motor.fr/scooters/arios-125cc/"
      }
    ]
  },
  "orcal-arios": {
    "model": "Orcal Arios+ 125",
    "questions": [
      {
        "question": "Le pare-brise réglable de l'Arios+ est-il pratique ?",
        "answer": "Il offre deux positions, mais un essai de 2022 regrette une manipulation peu commode. Si tu alternes quotidiennement ville et route, teste le réglage à l'arrêt avant de considérer cette bulle comme un vrai avantage.",
        "sourceIds": [
          "AR1",
          "AR2"
        ]
      },
      {
        "question": "Quelle autonomie attendre de l'Orcal Arios+ ?",
        "answer": "Avec 9,3 litres et une consommation annoncée de 2,4 L/100 km au plus, on arrive à environ 388 km théoriques. Pour planifier ton trajet, ne confonds pas ce calcul avec un résultat mesuré jusqu'à la réserve. Nous n'avons pas de bilan plein à plein de propriétaire suffisamment étayé.",
        "sourceIds": [
          "AR1"
        ]
      },
      {
        "question": "Peut-on mettre un casque intégral dans le coffre de l'Arios+ ?",
        "answer": "Les 23 litres annoncés ne garantissent pas qu'un intégral de grande taille rentre. Si ton casque est volumineux ou modulable, essaie-le réellement sous la selle ; le porte-paquets permet d'ajouter du rangement si nécessaire.",
        "sourceIds": [
          "AR1"
        ]
      },
      {
        "question": "L'Arios+ est-il adapté aux trajets rapides ?",
        "answer": "Les 14,6 ch annoncés sont intéressants dans la catégorie des 125, mais nous ne disposons pas de mesure récente suffisamment solide de la vitesse réelle sur le plat. Si ta priorité est la voie rapide, compare les reprises en côte et la protection avec un GT classique.",
        "sourceIds": [
          "AR1",
          "AR3"
        ]
      },
      {
        "question": "Les feux de virage de l'Arios+ sont-ils utiles ?",
        "answer": "Ils complètent le faisceau lorsque tu tournes, ce qui peut être appréciable sur une route mal éclairée. Ce n'est pas un substitut à un bon éclairage principal ; si tu roules souvent la nuit, juge aussi la portée et la répartition du faisceau.",
        "sourceIds": [
          "AR1"
        ]
      },
      {
        "question": "L'Orcal Arios+ est-il fiable et facile à revendre ?",
        "answer": "Un essai de 2022 apprécie le scooter mais pose la question du suivi et de la valeur de revente. Nous n'avons pas assez de bilans propriétaires à fort kilométrage ni de transactions comparables pour chiffrer ces deux points. Demande notamment l'historique des pièces et des entretiens si tu achètes d'occasion.",
        "sourceIds": [
          "AR3"
        ]
      }
    ],
    "sources": [
      {
        "code": "AR1",
        "label": "Orcal France",
        "url": "https://orcal-motor.fr/scooters/arios-125cc/"
      },
      {
        "code": "AR2",
        "label": "Caradisiac, essai 2022, équipements et ergonomie",
        "url": "https://www.caradisiac.com/essai-orcal-arios-125v-adv-imbattable-ou-presque-197328.htm"
      },
      {
        "code": "AR3",
        "label": "Caradisiac, verdict 2022",
        "url": "https://www.caradisiac.com/essai-orcal-arios-125v-adv-l-avis-de-la-redaction-197329.htm"
      },
      {
        "code": "AR3",
        "label": "Urbaanews, essai",
        "url": "https://urbaanews.com/essai-orcal-arios-125-le-scooter-urbain-qui-fait-du-bien/"
      }
    ]
  },
  "suzuki-burgman-street": {
    "model": "Suzuki Burgman Street 125 (nouvelle génération 2027)",
    "questions": [
      {
        "question": "Qu'est-ce qui change entre le Burgman Street EX et le Burgman Street 2027 ?",
        "answer": "Le nouveau modèle gagne surtout en praticité : coffre agrandi, clé mains libres, écran TFT connecté et éclairage renouvelé. Si tu hésites avec une occasion EX, ce sont ces équipements et l'écart de prix qui méritent d'être comparés, pas seulement le changement de carrosserie.",
        "sourceIds": [
          "BU1",
          "BU2"
        ]
      },
      {
        "question": "Quelle est la consommation du nouveau Burgman Street 125 ?",
        "answer": "Suzuki annonce 2,0 L/100 km et un réservoir de 5,5 litres, soit 275 km théoriques. C'est prometteur pour la ville, mais nous n'avons pas encore de relevé de propriétaire français sur cette génération.",
        "sourceIds": [
          "BU1",
          "BU2"
        ]
      },
      {
        "question": "Le Burgman Street 2027 peut-il rouler sur autoroute ?",
        "answer": "Ses 8,4 ch le destinent davantage aux déplacements urbains. Si tu fais de la voie rapide tous les jours, le nom Burgman ne doit pas te faire oublier qu'il s'agit d'un petit scooter et non d'un GT 125 de 15 ch.",
        "sourceIds": [
          "BU1"
        ]
      },
      {
        "question": "Un casque intégral rentre-t-il sous la selle du Burgman 2027 ?",
        "answer": "Suzuki annonce 25,9 litres et la possibilité de ranger un intégral. C'est un progrès par rapport aux 21,5 litres de l'EX. Si tu as un modulable encombrant, vérifie sa forme et sa taille plutôt que de te fier au volume seul.",
        "sourceIds": [
          "BU1",
          "BU3"
        ]
      },
      {
        "question": "Le nouveau Burgman Street est-il équipé de l'ABS ?",
        "answer": "La documentation européenne annonce un freinage combiné, un disque à l'avant et un tambour à l'arrière, pas un ABS. Si tu veux absolument l'antiblocage pour tes déplacements quotidiens, ce point mérite de peser dans ton comparatif.",
        "sourceIds": [
          "BU1",
          "BU2"
        ]
      },
      {
        "question": "Le Burgman Street 2027 est-il aussi fiable que l'ancien EX ?",
        "answer": "Il est trop tôt pour le dire. Le lancement français est annoncé pour le premier trimestre 2027. Les anciens EX ont déjà fait l'objet d'essais, mais leur bilan ne garantit ni la longévité du nouveau modèle ni la compatibilité de leurs pièces. Si tu achètes le nouveau, vérifie les références correspondant à son numéro de série.",
        "sourceIds": [
          "BU1",
          "BU3"
        ]
      }
    ],
    "sources": [
      {
        "code": "BU1",
        "label": "Suzuki France, communiqué du 3 novembre 2026",
        "url": "https://presse.suzuki.fr/moto/communique-de-presse-trois-nouveautes-chez-suzuki-en-2027-trappes-le-3-novembre-2026-suzuki-vise-plus-grand-en-2027-avec-larrivee-de-trois-nouveautes-importantes-la-gsx-10r-une-sportive-qui-inaugure/?lang=fr"
      },
      {
        "code": "BU2",
        "label": "Suzuki Global, spécifications européennes 2027",
        "url": "https://www.globalsuzuki.com/motorcycle/smgs/products/2027burgman-street-125/"
      },
      {
        "code": "BU3",
        "label": "Le Repaire des Motards, fiche et essai de l'ancien EX",
        "url": "https://www.lerepairedesmotards.com/technique/fiches/tech-suzuki-burgman-street-125-ex.php"
      },
      {
        "code": "BU3",
        "label": "Le Repaire des Motards, fiche et essai de l'ancien EX — lien complémentaire",
        "url": "https://www.lerepairedesmotards.com/essais/scooters/suzuki-burgman-street-125ex.php"
      }
    ]
  }
};
export function scooterFaqV26(id: string): ScooterFaqDocument | undefined {
  return Object.prototype.hasOwnProperty.call(DATA,id) ? DATA[id] : undefined;
}
