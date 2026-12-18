// Base V9 : observations de prix, non validées pour une publication commerciale.
export type OffreMarchande = { revendeur: string; pays: string | null; url: string; prix: number | null; stock: string; date: string; note: string | null; livraison: string | null; historique: boolean };
export type ProduitMarchand = { id: string; marque: string; nom: string; reference: string | null; ml: number | null; categorie: string; annee: number | null; compatibilite: string | null; montage: string | null; offres: OffreMarchande[] };
export const produitsMarchands: ProduitMarchand[] = [
  {
    "id": "motul-c2-chain-lube-road-400ml",
    "marque": "Motul",
    "nom": "C2 Chain Lube Road",
    "reference": "102981",
    "ml": 400,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/motul-lubrifiant-chaine-c2-chain-lube-road-400-ml-12183443",
        "prix": 11.45,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexee il y a environ 2 semaines",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "FC-Moto",
        "pays": "DE",
        "url": "https://www.fc-moto.com/fr-fr/p/motul-mc-care-c2-chain-lube-road-spray-chaine-400-ml-MUL-102981-400",
        "prix": 11.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix promotionnel, page indexee le mois precedent",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/lubrifiant-chaine-motul-c2-chain-lube-road-400ml.html",
        "prix": 12.8,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Fiche directe inaccessible; prix catalogue ancien",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/29835-spray-motul-c2-chain-lube-road-400ml.html",
        "prix": 15,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée il y a 6 jours",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/131542-vente-motul-c2-chain-lube-road-aerosol-400ml-moto.html",
        "prix": 18.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix club 17,20 EUR, page indexee aujourd hui",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motardinn",
        "pays": "ES",
        "url": "https://www.tradeinn.com/motardinn/fr/motul-lubrifiant-c2-chain-lube-road-400ml/137053933/p",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix EUR non accessible; livraison France annoncee au niveau enseigne, pas au niveau aerosol",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motul-c1-chain-clean-400ml",
    "marque": "Motul",
    "nom": "C1 Chain Clean",
    "reference": "102980",
    "ml": 400,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/nettoyant-chaine-motul-c1-chain-clean-400ml.html",
        "prix": 10.9,
        "stock": "ajout_panier_annonce",
        "date": "2026-12-15",
        "note": "Page indexée il y a 6 jours",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/liquides-et-sprays/motul-c1_chain_clean_400ml_0539031.aspx",
        "prix": 12.57,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Promotion observee sur page indexee le mois precedent",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/29836-spray-motul-c1-chain-clean-400ml.html",
        "prix": 12.8,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée il y a 6 jours",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "FC-Moto",
        "pays": "DE",
        "url": "https://www.fc-moto.com/fr-fr/p/motul-mc-care-c1-chain-clean-degraissant-400-ml-MUL-102980-400",
        "prix": 14.95,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Promotion sur page indexee le mois precedent",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Louis Moto",
        "pays": "DE",
        "url": "https://www.louis-moto.fr/fr/motul-nettoyant-pour-chaine-c1-chain-clean-400-ml-10037669?filter_article_number=10060225",
        "prix": 14.99,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Page indexee le mois precedent",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/131541-vente-motul-c1-chain-clean-aerosol-400ml-moto.html",
        "prix": 15.8,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix club 14,70 EUR, page indexee il y a environ 2 mois",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ipone-chain-cleaner-750ml",
    "marque": "Ipone",
    "nom": "Chain Cleaner",
    "reference": "800649",
    "ml": 750,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/nettoyant-chaine-ipone-chain-cleaner-750ml.html",
        "prix": 16.5,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Fiche directe inaccessible; prix catalogue",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/ipone-nettoyant-chaine-chain-cleaner-750ml-63355544",
        "prix": 19.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexee il y a environ 2 mois",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/34602-spray-ipone-chain-cleaner-750ml.html",
        "prix": 20.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée il y a 2 mois",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/195834-vente-ipone-chain-cleaner-750-ml-moto.html",
        "prix": 22.6,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; prix public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ipone-x-trem-chain-road-750ml",
    "marque": "Ipone",
    "nom": "X-Trem Chain Road 750 ml",
    "reference": "800642",
    "ml": 750,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/lubrifiant-chaine-ipone-xtrem-chain-road-750ml.html",
        "prix": 17.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Fiche directe inaccessible; prix catalogue ancien",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/ipone-graisse-chaine-x-trem-chain-road-750-ml-12364713",
        "prix": 19.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/35046-graisse-de-chaine-ipone-x-trem-chain-road-750ml.html",
        "prix": 21.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/195832-vente-ipone-x-trem-chain-road-750-ml-moto.html",
        "prix": 22.6,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix Club 21,80 EUR",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "gs27-brosse-chaine-mo184101",
    "marque": "GS27",
    "nom": "Brosse chaîne 3 faces",
    "reference": "MO184101",
    "ml": null,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/gs27-brosse-chaine-3-faces-77522521",
        "prix": 8.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ipone-brosse-chaine-850273",
    "marque": "Ipone",
    "nom": "Brosse de chaîne",
    "reference": "850273",
    "ml": null,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/brosse-de-chaine-moto-ipone-p-520871",
        "prix": 9.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/ipone-brosse-de-chaine-12364733",
        "prix": 11.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture ancienne (2025); actualiser",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "oxford-ox750",
    "marque": "Oxford",
    "nom": "Manomètre Pro Dial 0–60 PSI",
    "reference": "OX750",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "FC-Moto",
        "pays": "DE",
        "url": "https://www.fc-moto.com/fr-fr/p/oxford-tyre-manometre-OXF-OX750",
        "prix": 28.75,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix et stock issus des données produit de la page",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "oxford-ox281",
    "marque": "Oxford",
    "nom": "Béquille arrière Premium",
    "reference": "OX281",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/bequilles-de-stand-crics/193411-bequille-arriere-premium-oxford-v1-pour-roues-jusqu-a-17-pouces.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Capture ancienne; prix non confirmé",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motion-pro-08-0674",
    "marque": "Motion Pro",
    "nom": "SlackSetter Pro",
    "reference": "08-0674",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "MXTotal",
        "pays": "ES",
        "url": "https://www.mxtotal.com/fr/64678/herramienta-de-tension-de-cadena-motion-pro-slacksetter-pro-08-0674.html",
        "prix": 23.93,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Enseigne complémentaire; expédition France à confirmer | V7: Prix TTC promotionnel, 9 unités annoncées; site indique expédition France; cache semaine précédente.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Mecastore",
        "pays": "FR",
        "url": "https://www.mecastore.fr/product-page/outil-tension-de-cha%C3%AEne-slacksetter-pro-motionpro",
        "prix": 25,
        "stock": "ajout_panier_annonce",
        "date": "2026-12-15",
        "note": "SKU exact, capture six mois; disponibilité à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "draper-56141",
    "marque": "Draper",
    "nom": "Entonnoir flexible PVC 1 L",
    "reference": "56141",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/242678-entonnoir-flexible-draper-noir.html",
        "prix": 9.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache du jour; fabricant 56141 PVC 1 L, 2 en stock.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "sonax-04162000",
    "marque": "Sonax",
    "nom": "Microfibre extérieur",
    "reference": "04162000",
    "ml": null,
    "categorie": "entretien",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "SIP Scootershop",
        "pays": "DE",
        "url": "https://www.sip-scootershop.com/fr/product/chiffon-microfibre-sonax-microfasertuch-aussen-rouge_14227610",
        "prix": 5.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Spécialiste complémentaire | V7: Référence 04162000, 40x40 cm, prix TTC; capture du jour, stock non explicite.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Attelage Accessoire Auto",
        "pays": "FR",
        "url": "https://attelage-accessoire-auto.com/microfibres/27412-microfibre-exterieur-sonax.html",
        "prix": 14.4,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence SNX04162000; prix TTC, capture du jour.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "clas-ac4951",
    "marque": "CLAS",
    "nom": "Jauge de profondeur pneus",
    "reference": "AC 4951",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Millmatpro",
        "pays": "FR",
        "url": "https://www.millmatpro.com/prod-jauge-de-profondeur-pour-pneus-3O6OEaq34g9i6qFY1H6W.html",
        "prix": 25.2,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Spécialiste complémentaire | V7: Prix TTC 25,20; HT 21,00; référence AC4951, stock non confirmé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ngk-cpr8ea-9",
    "marque": "NGK",
    "nom": "Bougie CPR8EA-9",
    "reference": "CPR8EA-9",
    "ml": null,
    "categorie": "allumage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Brixiamoto",
        "pays": "IT",
        "url": "https://www.brixiamoto.com/fr/ngk-bougie-d-allumage-de-moto-cpr8ea-9-175261.html",
        "prix": 8.96,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix promotionnel indexé il y a 2 mois.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/116942-vente-ngk-bougie-cpr8ea-9-moto.html",
        "prix": 19,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache trois mois; prix public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Louis Moto",
        "pays": "DE",
        "url": "https://www.louis-moto.fr/fr/ngk-bougie-d-allumage-10035000?filter_article_number=10035078&filter_bike_id=4431",
        "prix": 8.6,
        "stock": "ajout_panier_annonce",
        "date": "2026-12-15",
        "note": "Variante 2306/CPR8EA-9 explicitement identifiée; conserver les paramètres | V7: Variante 2306, art 10035078; site France, capture du jour.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Dafy Moto",
        "pays": "FR",
        "url": "https://www.dafy-moto.com/bougie-cpr8ea-9-ngk.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Titre exact; site exige JavaScript; prix non relevé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ngk-lmar8l-9",
    "marque": "NGK",
    "nom": "Bougie LMAR8L-9",
    "reference": "LMAR8L-9",
    "ml": null,
    "categorie": "allumage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/196583-vente-bougie-ngk-lmar8l-9-moto.html",
        "prix": 14.7,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Cache un mois; délai affiché 4 jours; prix public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "FC-Moto",
        "pays": "DE",
        "url": "https://www.fc-moto.com/fr-fr/p/ngk-bougie-standard-lmar8l-9-BI-1109549",
        "prix": 19.28,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; prix TTC à l’unité, stock web non explicite; stock magasin indisponible.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Louis Moto",
        "pays": "DE",
        "url": "https://www.louis-moto.fr/fr/ngk-bougie-d-allumage-10035000?filter_article_number=10053149&filter_bike_id=3913",
        "prix": 9.09,
        "stock": "ajout_panier_annonce",
        "date": "2026-12-15",
        "note": "Variante 91131/LMAR8L-9 explicitement identifiée; conserver les paramètres | V7: Variante 91131, art 10053149; site France, capture du jour.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxiscoot",
        "pays": "FR",
        "url": "https://www.maxiscoot.com/fr/produit/bougie-ngk-lmar8l-9-91131-130808",
        "prix": 11.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": " | V7: TTC, stock et expédition immédiate annoncés; capture vieille de quatre mois.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "hiflofiltro-hfa4115",
    "marque": "Hiflofiltro",
    "nom": "Filtre à air HFA4115",
    "reference": "HFA4115",
    "ml": null,
    "categorie": "filtration",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/filtre-a-air-type-origine/122745-filtre-a-air-hiflofiltro-hfa4115-yamaha-nmax-125-xmax-125-et-tricity-125.html",
        "prix": 10.33,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache 9 mois; compatibilités par millésime à contrôler.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/filtre-a-air-hiflofiltro-hfa4115-yamaha-x-max-125-2021-.html",
        "prix": 11.0,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix catalogue indexé il y a 2 semaines; lien direct issu de V2.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "RAD",
        "pays": "BE",
        "url": "https://www.rad.eu/fr/c/p/80381-hiflofiltro-filtre-a-air-hfa4115.htm",
        "prix": 11.68,
        "stock": "stock_fournisseur",
        "date": "2026-12-15",
        "note": "Cache du jour; destination détectée Indonésie, prix EUR affiché mais TVA France à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "hiflofiltro-hf650",
    "marque": "Hiflofiltro",
    "nom": "Filtre à huile HF650",
    "reference": "HF650",
    "ml": null,
    "categorie": "filtration",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/164846-vente-hiflofiltro-hf650-filtre-a-huile-moto.html",
        "prix": 9.5,
        "stock": "annonce_expedition_4_jours",
        "date": "2026-12-15",
        "note": "Cache 6 mois; prix public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/filtre-a-huile-hiflofiltro-hf650.html",
        "prix": 7.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "URL existante; fiche et prix à revalider | V7: Prix catalogue indexé aujourd’hui; fiche directe non accessible; stock à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Moto Vision",
        "pays": "FR",
        "url": "https://www.moto-vision.com/fr/article/2620-filtre-a-huile-hiflofiltro-hf650-ktm",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Spécialiste complémentaire",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Street Moto Pièce",
        "pays": "FR",
        "url": "https://www.street-moto-piece.fr/filtre-a-huile-moto/4613-filtre-a-huile-moto-hf650-3663466044178.html",
        "prix": 6.66,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Cache du jour; HF650, promo publique, livraison estimée 17–18 décembre.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "yuasa-ytz7v",
    "marque": "Yuasa",
    "nom": "Batterie YTZ7V 12 V 6 Ah",
    "reference": "YTZ7V",
    "ml": null,
    "categorie": "batterie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/bateria-yuasa-ytz7-v-alto-rendimiento-52933.html",
        "prix": 65.4,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 1,3 an; prix ancien; livraison batterie à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/batterie-yuasa-ytz7v-12v-6-ah-prete-a-l-emploi.html",
        "prix": 89.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix catalogue indexé hier; ouverture directe indisponible.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Brixiamoto",
        "pays": "IT",
        "url": "https://www.brixiamoto.com/fr/yuasa-batterie-prechargee-moto-ytz7v-313594.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Spécialiste complémentaire; transport batterie à confirmer",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-b32-bold",
    "marque": "Givi",
    "nom": "Top case B32 Bold 32 L",
    "reference": "B32NMAL",
    "ml": null,
    "categorie": "bagagerie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/top-case-givi-monolock-b32-bold-32-litres-25934.html",
        "prix": 66.75,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix catalogue; variante B32NMAL",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Louis Moto",
        "pays": "DE",
        "url": "https://www.louis-moto.fr/fr/givi-b32-bold-topcase-monolock-avc-plaque-32-l-10069922",
        "prix": 71.2,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache un mois; plaque universelle incluse; prix affiché EUR à confirmer destination France.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/270353-top-case-givi-b32-bold-32-litres.html",
        "prix": 82.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; prix web sans code NOEL; un exemplaire annoncé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ipone-radiator-liquid-1l",
    "marque": "Ipone",
    "nom": "Radiator Liquid 1 L",
    "reference": null,
    "ml": 1000,
    "categorie": "refroidissement",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/347912-liquide-de-refroidissement-radiator-liquid-ipone-1-litre.html",
        "prix": 11.4,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; prix web.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/liquide-de-refroidissement/20735-liquide-de-refroidissement-ipone-radiator-liquid-1l-3700142300446.html",
        "prix": 12.89,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache 3 jours; référence marchand 801254.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motul-5100-10w40-1l",
    "marque": "Motul",
    "nom": "5100 4T 10W40 1 L",
    "reference": "104066",
    "ml": 1000,
    "categorie": "huile",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "FC-Moto",
        "pays": "DE",
        "url": "https://www.fc-moto.com/fr-fr/p/motul-5100-4t-10w40-1-litre-d-huile-moteur-MUL-104066-1",
        "prix": 15.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": " | V7: 1 litre, TTC; bouton panier présent mais stock en ligne non confirmé; indisponibilité en magasin distincte.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/196061-huile-moteur-motul-5100-10w40-1l.html",
        "prix": 16.4,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; prix web sans code promotionnel.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/147165-vente-motul-5100-10w40-4t-1-litre-moto.html",
        "prix": 20.1,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix public 20,10; prix club 17,30; promotion Black November expirée; capture deux jours.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/motul-huile-4t-5100-4t-10w40-1l-64133775",
        "prix": 16.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence 104066, 1 L; capture deux mois.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "brembo-07090cc",
    "marque": "Brembo",
    "nom": "Plaquettes carbone-céramique (paire)",
    "reference": "07090CC",
    "ml": null,
    "categorie": "freinage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/plaquettes-de-frein-brembo-07090cc-carbone-ceramique-avant.html",
        "prix": 23.2,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Fiche cache 4 mois, bouton panier; compatibilité à vérifier.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "brembo-07ya52sa",
    "marque": "Brembo",
    "nom": "Plaquettes avant métal fritté SA (paire)",
    "reference": "07YA52SA",
    "ml": null,
    "categorie": "freinage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/plaquette-de-frein-avant-brembo-07ya52sa-metal-fritte-route-p-414567",
        "prix": 17.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Promotion relevée sur cache de 10 mois; non actuelle garantie.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/plaquettes-de-frein/105747-plaquettes-de-frein-brembo-route-metal-fritte-07ya52sa.html",
        "prix": 33.47,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache ancien (environ 1 an), tarif à revérifier.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/plaquettes-de-frein-brembo-07ya52sa-metal-fritte.html",
        "prix": 32.6,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Titre exact indexé; ouverture directe échouée. | V7: Prix catalogue indexé semaine précédente; fiche directe non accessible; stock à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/en/plaquettes-de-frein-brembo-07ya52sa-a-composition-fritte-31829.html",
        "prix": 34.59,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Titre exact indexé; ouverture directe échouée. | V7: Fiche exacte, capture du jour; TVA/destination France à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "dayco-power-b9y-e7641-00",
    "marque": "Dayco",
    "nom": "Courroie Power X-MAX 125 (888 × 25 mm)",
    "reference": null,
    "ml": null,
    "categorie": "transmission",
    "annee": 2025,
    "compatibilite": "X-Max 125 et Tech Max 2021–2025 selon tableau marchand; 2026–2027 non validés",
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/courroie-dayco-power-yamaha-x-max-125-2020-25-remplace-l-oem-b9y-e7641-00.html",
        "prix": 37.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 2 mois; dimensions 888 × 25 mm; référence interne C2828DAY-0165.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "piaggio-1a011455",
    "marque": "Piaggio",
    "nom": "Courroie de transmission origine",
    "reference": "1A011455",
    "ml": null,
    "categorie": "transmission",
    "annee": 2018,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/courroie-de-transmission-1a011455-origine-piaggio-125-medley-16-125-vespa-gts-16-.html",
        "prix": 49.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 2 mois; tableau marchand Medley I-Get ABS 2016–2018; ne pas étendre aux modèles récents.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ngk-cr6hsa",
    "marque": "NGK",
    "nom": "Bougie standard CR6HSA",
    "reference": "CR6HSA",
    "ml": null,
    "categorie": "allumage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Louis Moto",
        "pays": "DE",
        "url": "https://www.louis-moto.fr/fr/ngk-bougie-d-allumage-10035000?filter_article_number=10035069&filter_bike_id=2310",
        "prix": 3.53,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Référence NGK 2983; cache du jour; panier disponible.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/22360-vente-bougie-ngk-cr6hsa-moto.html",
        "prix": 4.8,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache 1,6 an; tarif public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Dafy Moto",
        "pays": "FR",
        "url": "https://www.dafy-moto.com/bougie-cr6hsa-ngk.html",
        "prix": 3.7,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix catalogue Dafy page 6, capture 1 mois; stock non confirmé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "miw-cf13001",
    "marque": "MIW",
    "nom": "Filtre à huile CF13001",
    "reference": "CF13001",
    "ml": null,
    "categorie": "filtration",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/8011030-vente-miw-filtre-a-huile-meiwa-cf13001-moto.html",
        "prix": 13.2,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache 2 mois; sous réserve de disponibilité fournisseur.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "ipone-brake-dot4-500ml",
    "marque": "Ipone",
    "nom": "Brake DOT 4",
    "reference": "800312",
    "ml": 500,
    "categorie": "freinage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/ipone-liquide-de-frein-brake-dot-4-500ml-12364702",
        "prix": 13.45,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache 3 mois; référence affichée 800312 IP.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
        "prix": 9.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; un exemplaire annoncé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-city-grip-2-110-70-13-48s",
    "marque": "Michelin",
    "nom": "City Grip 2 110/70-13 48S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/scooter/city-grip-2/110-70-13-48-s/0005506630",
        "prix": 52,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 1 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/188317-vente-michelin-110-70-13-m-c-48s-city-grip-2-f-tl-moto.html",
        "prix": 58,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motardinn",
        "pays": "ES",
        "url": "https://www.tradeinn.com/motardinn/fr/michelin-moto-pneu-avant-de-scooter-city-grip-2-48s-tl/139321683/p",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Dimensions et indices confirmés dans la fiche. Prix en euros pour livraison France et stock à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/en/wheels/michelin-334017.aspx",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Référence fabricant 334017, fiche exacte. Prix en GBP non retenu; tarif France et disponibilité à vérifier.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-city-grip-2-130-70-13-63s",
    "marque": "Michelin",
    "nom": "City Grip 2 130/70-13 63S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/scooter/city-grip-2/130-70-13-63-s/0005506620",
        "prix": 55.1,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 1 mois (dates de livraison anciennes). Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/188332-vente-michelin-130-70-13-m-c-63s-reinf-city-grip-2-tl-moto.html",
        "prix": 65.7,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-city-grip-2-120-70-15-56s",
    "marque": "Michelin",
    "nom": "City Grip 2 120/70-15 56S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/scooter/city-grip-2/120-70-15-56-s/0005506638",
        "prix": 63,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/188326-vente-michelin-120-70-15-m-c-56s-city-grip-2-f-tl-moto.html",
        "prix": 70,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motardinn",
        "pays": "ES",
        "url": "https://www.tradeinn.com/motardinn/fr/michelin-moto-pneu-avant-de-scooter-city-grip-2-56s-tl/139321688/p",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Dimensions et indices confirmés dans la fiche. Prix en euros pour livraison France et stock à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-city-grip-2-140-70-14-68s",
    "marque": "Michelin",
    "nom": "City Grip 2 140/70-14 68S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/scooter/city-grip-2/140-70-14-68-s/0005506619",
        "prix": 69,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/188338-vente-michelin-140-70-14-m-c-68s-reinf-city-grip-2-r-tl-moto.html",
        "prix": 81.8,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-city-grip-2-100-80-16-50s",
    "marque": "Michelin",
    "nom": "City Grip 2 100/80-16 50S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/scooter/city-grip-2/100-80-16-50-s/0005506621",
        "prix": 55.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/roues/michelin-019996.aspx",
        "prix": 57.58,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Page France EUR, cache de 8 mois : prix et stock historiques à actualiser.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/188314-vente-michelin-100-80-16-m-c-50s-city-grip-2-tl-moto.html",
        "prix": 61.5,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motardinn",
        "pays": "ES",
        "url": "https://www.tradeinn.com/motardinn/fr/michelin-moto-pneu-avant-arriere-de-scooter-city-grip-2-50s-tl/139321684/p",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Dimensions et indices confirmés dans la fiche. Prix en euros pour livraison France et stock à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "pirelli-angel-scooter-110-70-13-48s",
    "marque": "Pirelli",
    "nom": "Angel Scooter 110/70-13 48S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/pirelli/scooter/angel-scooter/110-70-13-48-s/0004781598",
        "prix": 51.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 2 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "pirelli-angel-scooter-130-70-13-63p",
    "marque": "Pirelli",
    "nom": "Angel Scooter 130/70-13 63P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/pirelli/scooter/angel-scooter/130-70-13-63-p/0004529218",
        "prix": 57.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 3 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/167599-vente-pirelli-130-70-13-m-c-63p-tl-reinf-angel-scooter-moto.html",
        "prix": 63.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "pirelli-angel-scooter-140-70-14-68p",
    "marque": "Pirelli",
    "nom": "Angel Scooter 140/70-14 68P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/pirelli/scooter/angel-scooter/140-70-14-68-p/0004529222",
        "prix": 65.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "pirelli-angel-scooter-100-80-14-54s",
    "marque": "Pirelli",
    "nom": "Angel Scooter 100/80-14 54S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/pirelli/scooter/angel-scooter/100-80-14-54-s/0004597967",
        "prix": 42,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 1 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/170658-vente-pirelli-100-80-14-m-c-54s-tl-reinf-angel-scooter-moto.html",
        "prix": 46.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix public hors Club observé dans le catalogue indexé il y a 2 mois. Fiche exacte retrouvée, stock et prix courant à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "metzeler-roadtec-scooter-110-70-13-48p",
    "marque": "Metzeler",
    "nom": "Roadtec Scooter 110/70-13 48P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/metzeler/scooter/roadtec-scooter/110-70-13-48-p/0005512129",
        "prix": 55.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 1 semaine. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "metzeler-roadtec-scooter-130-70-13-63p",
    "marque": "Metzeler",
    "nom": "Roadtec Scooter 130/70-13 63P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/metzeler/scooter/roadtec-scooter/130-70-13-63-p/0005512223",
        "prix": 58.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 2 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "metzeler-roadtec-scooter-120-70-15-56s",
    "marque": "Metzeler",
    "nom": "Roadtec Scooter 120/70-15 56S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/metzeler/scooter/roadtec-scooter/120-70-15-56-s/0005512137",
        "prix": 61.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 3 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "metzeler-roadtec-scooter-140-70-14-68p",
    "marque": "Metzeler",
    "nom": "Roadtec Scooter 140/70-14 68P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/metzeler/scooter/roadtec-scooter/140-70-14-68-p/0005512227",
        "prix": 72,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 3 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "metzeler-roadtec-scooter-100-80-14-54s",
    "marque": "Metzeler",
    "nom": "Roadtec Scooter 100/80-14 54S",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/metzeler/scooter/roadtec-scooter/100-80-14-54-s/0005741718",
        "prix": 48,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "bridgestone-battlax-sc-100-80-14-48p",
    "marque": "Bridgestone",
    "nom": "Battlax SC 100/80-14 48P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/bridgestone/scooter/battlax-sc/100-80-14-48-p/0005510393",
        "prix": 48.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : aujourd’hui. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "dunlop-scootsmart-100-80-14-54p",
    "marque": "Dunlop",
    "nom": "ScootSmart 100/80-14 54P",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/dunlop/scooter/scootsmart/100-80-14-54-p/0005509053",
        "prix": 52.8,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : 2 mois. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "michelin-road-6-120-70r17-58w",
    "marque": "Michelin",
    "nom": "Road 6 120/70R17 58W",
    "reference": null,
    "ml": null,
    "categorie": "pneumatiques",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Allopneus",
        "pays": "FR",
        "url": "https://www.allopneus.com/produit/pneu-moto/michelin/sport-route/road-6/120-70r17-58-w/0005944314",
        "prix": 130.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache : hier. Stock observé sur cette page; actualiser avant publication. Prix unitaire hors montage. Frais de livraison observés pour un pneu si renseignés.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motardinn",
        "pays": "ES",
        "url": "https://www.tradeinn.com/motardinn/en/michelin-moto-road-6-58w-tl-touring-front-tire/139321714/p",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Fiche 120/70 ZR17 (58W), version Road 6 non GT. Indice complet, prix France et stock à confirmer avant comparaison.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-sr5612",
    "marque": "Givi",
    "nom": "Support top case Monolock SR5612",
    "reference": "SR5612",
    "ml": null,
    "categorie": "bagagerie",
    "annee": 2026,
    "compatibilite": "Piaggio Medley 125/150 2016–2019 confirmé fabricant; 2020–2026 selon Unobike/3AS, à confirmer par version.",
    "montage": "Platine fournie avec le top case Monolock, pas avec ce support.",
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/support-arriere-givi-monolock-pour-bike-343.html",
        "prix": 27.97,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; expédition annoncée 21–23 décembre.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/support-top-case/17670-support-specifique-sr5612-givi-pour-top-case-monolock-pour-piaggio-medley-125-et-150-2016-et--8019606204271.html",
        "prix": 28,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache trois semaines, prix TTC.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/support-de-top-case-givi-piaggio-125-150-medley-2016.html",
        "prix": 29,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache deux mois; compatibilité marchand 2016–2022.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/support-top-case-givi-monolock-sr5612-piaggio-125-150-medley-2016-2026-p-435201",
        "prix": 31.41,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache trois mois; prix promotionnel; date expédition dépassée.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-d1216st2",
    "marque": "Givi",
    "nom": "Pare-brise transparent D1216ST2 64 × 50 cm",
    "reference": "D1216ST2",
    "ml": null,
    "categorie": "bulle_pare_brise",
    "annee": 2026,
    "compatibilite": "Honda PCX 125 2025–2026 confirmé fabricant.",
    "montage": "Fixations d’origine, selon Givi.",
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/bulle-moto/210500-pare-brise-specifique-d1216st2-givi-incolore-pour-honda-pcx-125-2025-et-.html",
        "prix": 51,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache trois mois; délai affiché 2–4 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/bulles-2/givi-d1216st2_221731.aspx",
        "prix": 47.96,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache trois jours; au fournisseur.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/en/givi-screen-for-honda-pcx-125-25-26-69015.html",
        "prix": 47.94,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache un mois; version EN EUR, livraison France à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-9259dt",
    "marque": "Givi",
    "nom": "Pare-brise transparent 9259DT",
    "reference": "9259DT",
    "ml": null,
    "categorie": "bulle_pare_brise",
    "annee": 2026,
    "compatibilite": "Voge SR1 125 2023–2024 selon Tech2Roo; 2023–2026 selon 3AS Racing.",
    "montage": "Kit D9259KIT à commander séparément selon 3AS.",
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/bulle-moto/204769-bulle-pare-brise-givi-incolore-9259dt-pour-voge-sr1-125-2023-et--8019606348852.html",
        "prix": 121.55,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache deux semaines; délai 2–4 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-d9259kit",
    "marque": "Givi",
    "nom": "Kit fixation D9259KIT",
    "reference": "D9259KIT",
    "ml": null,
    "categorie": "fixation_bulle",
    "annee": 2026,
    "compatibilite": "Voge SR1 125 2023–2026 selon Unobike; pour 9259DT.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/kit-d-attaches-pour-bulle-givi-pour-voge-sr1-125-23-26-56238.html",
        "prix": 20.16,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache deux semaines; date d’expédition dépassée.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-5608s",
    "marque": "Givi",
    "nom": "Bulle fumée 5608S 28,5 × 45,5 cm",
    "reference": "5608S",
    "ml": null,
    "categorie": "bulle_pare_brise",
    "annee": 2026,
    "compatibilite": "Vespa Primavera 50/125/150 2014–2026 selon Givi.",
    "montage": "Kit A5608A vendu séparément.",
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/pare-brise-givi-pour-vespa-primavera-50-125-150-14-25-fume.html",
        "prix": 34.1,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache trois mois; prix promo; marchand indique 2014–2025.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/bulle-givi-fume-pour-bike-62537.html",
        "prix": 36.98,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; expédition prévue 29–31 décembre.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-a5608a",
    "marque": "Givi",
    "nom": "Kit fixation A5608A",
    "reference": "A5608A",
    "ml": null,
    "categorie": "fixation_bulle",
    "annee": null,
    "compatibilite": "Kit pour 5608A/5608S selon Givi.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/kit-d-attaches-pour-bulle-givi-34719.html",
        "prix": 45.14,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Page indexée aujourd’hui; expédition annoncée 21–23 décembre.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r255s",
    "marque": "Tucano Urbano",
    "nom": "Tablier Termoscud S R255S",
    "reference": "R255S",
    "ml": null,
    "categorie": "tablier",
    "annee": 2026,
    "compatibilite": "Honda PCX 125 2025–2026 selon Silverstone et La Bécanerie; ne pas étendre au NMAX malgré le titre SEO contradictoire de Silverstone.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Silverstone Motor",
        "pays": "FR",
        "url": "https://www.silverstonemotor.com/fr/tabliers-manchons/17054-tucano-urbano-tablier-scooter-thermoscud-s-honda-pcx-125-2025-2026-r255s.html",
        "prix": 119.24,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Corps de fiche PCX 2025–2026, titre SEO contradictoire; cache 1 semaine; vérifier avant publication.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/tablier-tucano-urbano-termoscud-s-pour-honda-pcx-125-2025-63143.html",
        "prix": 127.49,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix du catalogue FR indexé ce jour; fiche directe indexée mais ouverture bloquée.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/tablier-tucano-urbano-termoscud-r255s-noir.html",
        "prix": 135,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix catalogue PCX du jour; fiche directe indexée, ouverture bloquée.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "AC Motos",
        "pays": "ES",
        "url": "https://acmotos.com/fr/tablier-tucano-urbano-r255s-pour-honda-pcx-125-25",
        "prix": null,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Destination Espagne et TVA 21 %; prix France non établi.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r214",
    "marque": "Tucano Urbano",
    "nom": "Tablier Termoscud R214",
    "reference": "R214",
    "ml": null,
    "categorie": "tablier",
    "annee": 2025,
    "compatibilite": "Piaggio Medley 125/150 2020–2025 selon catalogue marchand; 2026/27 non vérifiés.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/tablier-tucano-urbano-thermoscud-pour-piaggio-medley-125-20-23-medley-150-20-23-35314.html",
        "prix": 116.44,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix catalogue FR du jour, fiche indexée référence R214.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r334pro",
    "marque": "Tucano Urbano",
    "nom": "Manchons TARP SP R334PRO",
    "reference": "R334PRO",
    "ml": null,
    "categorie": "manchons",
    "annee": null,
    "compatibilite": "Guidon avec rétroviseurs, avec ou sans stabilisateur; vérifier dégagement des commandes et montage par véhicule.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/244108-vente-tucano-tarp-r334pro-guidon-avec-retroviseurs-moto.html",
        "prix": 67.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Promotion publique sans code; cache du jour; prix de référence 79,90 EUR.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/315969-manchons-tucano-urbano-tarp-sp-r334pro-noir.html",
        "prix": 74.7,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache du jour; 63,50 EUR avec code NOEL, non inclus dans le prix public.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r194",
    "marque": "Tucano Urbano",
    "nom": "Surtablier Linuscud R194",
    "reference": "R194",
    "ml": null,
    "categorie": "tablier_universel",
    "annee": null,
    "compatibilite": "Se porte sur le conducteur; montage et liberté de mouvement à vérifier. Ne pas confondre R194 et R194X.",
    "montage": null,
    "offres": [
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/tablier-universel-etanche-tucano-urbano-doublure-thermique-linuscud-r194-p-611785",
        "prix": 44.8,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Réf TUR194; cache 2 jours.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/thermiques/tucano_urbano-linuscud_r194.aspx",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache de 1,5 an; prix historique uniquement, actualiser avant utilisation.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "tucano-r212x",
    "marque": "Tucano Urbano",
    "nom": "Tablier Termoscud R212X",
    "reference": "R212X",
    "ml": null,
    "categorie": "tablier",
    "annee": 2025,
    "compatibilite": "Honda SH125i 2021–2025 selon Speedway; Packmoto mentionne 2020–2023 dans ses attributs. Pas d’association 2026 sans vérification.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Packmoto",
        "pays": "FR",
        "url": "https://packmoto.com/accessoires/froid-et-pluie/tabliers/tablier-honda-sh-125-tucano-urbano-r212-a-partir-2020.html",
        "prix": 109.3,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "R212 X OS, EAN 8026492137637; cache 3 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/308588-tablier-tucano-urbano-termoscud-r212-pour-honda-sh-125-150.html",
        "prix": 122.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "R212X; cache 5 jours.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r242x",
    "marque": "Tucano Urbano",
    "nom": "Tablier Termoscud R242X",
    "reference": "R242X",
    "ml": null,
    "categorie": "tablier",
    "annee": 2025,
    "compatibilite": "SYM Jet X 125 2021–2025 selon 3AS; Speedway titre 2023+, URL Jet 14 contradictoire; contrôler par véhicule.",
    "montage": null,
    "offres": [
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/tablier-tucano-urbano-termoscud-sym-jet-x-125-2021-2025-p-733557",
        "prix": 116.44,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Réf TUR242X; cache 2 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/325838-tablier-tucano-urbano-termoscud-r242x-sym-jet-14-evo-2023.html",
        "prix": 116.5,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Titre Jet X, slug Jet 14; vérifier compatibilité avant association; cache 3 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tucano-r184",
    "marque": "Tucano Urbano",
    "nom": "Tablier Termoscud R184",
    "reference": "R184",
    "ml": null,
    "categorie": "tablier",
    "annee": 2020,
    "compatibilite": "Piaggio Liberty 125 2016–2020 selon Unobike; générations ultérieures non déduites.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/tablier-tucano-urbano-thermoscud-pour-bike-25169.html",
        "prix": 116.44,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix catalogue FR; fiche indexée R184.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "quadlock-qlm-hbr-pro",
    "marque": "Quad Lock",
    "nom": "Support guidon moto PRO noir",
    "reference": "QLM-HBR-PRO",
    "ml": null,
    "categorie": "support_telephone",
    "annee": null,
    "compatibilite": "Diamètres de guidon compatibles à vérifier; support seul, sans coque ni amortisseur; distinct de la version PRO Adjustable.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/electronique/quad_lock-smartphone_handlebar_mount_qlm_hbr_pro_1118093.aspx",
        "prix": 62.96,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence exacte; cache 1 semaine.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/quadlock-support-de-fixation-guidon-pro-49184632",
        "prix": 70,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Code distributeur 1118093; cache 2 mois.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/244914-vente-quad-lock-support-moto-pro.html",
        "prix": 70,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix Club 67,80 EUR distinct; cache veille.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "MotoStorm",
        "pays": "IT",
        "url": "https://www.motostorm.it/fr/accessoires/systemes-de-navigation/quadlock-handlebar-mount-pro.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Promo Black Friday issue du cache; stock non confirmé; prix historique à exclure du minimum actuel.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "quadlock-qla-vdm",
    "marque": "Quad Lock",
    "nom": "Amortisseur de vibrations moto",
    "reference": "QLA-VDM",
    "ml": null,
    "categorie": "support_telephone_accessoire",
    "annee": null,
    "compatibilite": "Accessoire des supports moto Quad Lock; ne remplace pas le support ni la coque.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/electronique/quad_lock-vibration_damper_qla_vdm_1118106.aspx",
        "prix": 22.46,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Cache 1 mois, référence QLA-VDM.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/quadlock-amortisseur-de-vibrations-49322450",
        "prix": 25,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Code distributeur 1118106, cache semaine.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/244922-vente-quad-lock-reducteur-de-vibration-moto.html",
        "prix": 25,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix Club 24,20 EUR; cache veille.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Brixiamoto",
        "pays": "IT",
        "url": "https://www.brixiamoto.com/fr/quad-lock-piece-de-fixation-support-de-telephone-portable-qla-vdm-1721338.html",
        "prix": null,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Redirection vers anglais et dollars; prix France non confirmé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "abus-32870",
    "marque": "ABUS",
    "nom": "Granit 58/140HBIII100 + chaîne 12KS 120 Black Loop",
    "reference": "32870",
    "ml": null,
    "categorie": "antivol",
    "annee": null,
    "compatibilite": "Antivol U et chaîne lasso 120 cm; vérifier encombrement et exigences assurance; ne pas assimiler au U seul.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Street Moto Pièce",
        "pays": "FR",
        "url": "https://www.street-moto-piece.fr/antivol-moto-et-scooter-chaine-moto-u-et-bloque-disque/934-antivol-u-chaine-abus-granit-power-58140hb100-12ks120-sra-nf-ffmc-4003318328701.html",
        "prix": 129.54,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Référence exacte, délai annoncé 19–29 décembre; cache veille.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/abus-antivol-et-chaine-granit-58140hbiii10012ks120-black-loop-13603317",
        "prix": 169.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence 32870, cache 4 mois; actualiser.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "gs27-microfibre-verte-40x40",
    "marque": "GS27",
    "nom": "Microfibre verte 40 x 40 cm",
    "reference": "3352349947070",
    "ml": null,
    "categorie": "nettoyage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "GS27 boutique officielle",
        "pays": "FR",
        "url": "https://www.gs27.com/466-microfibre-verte-3352349947070.html",
        "prix": 7.9,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Vente directe fabricant, expédition annoncée 24–72h; capture six jours.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "osram-ledil435esncdu",
    "marque": "OSRAM",
    "nom": "LEDinspect MINI 140 ESSENTIAL",
    "reference": "LEDIL435ESNCDU",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Winparts",
        "pays": "NL",
        "url": "https://www.winparts.fr/atelier-outils/atelier-outils-voiture/equipement-auto/lampe-portable/c535/lampe-de-course-led-osram-mini-140-essential/p2111709.html",
        "prix": 15.52,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence exacte, TTC et stock annoncés; capture du jour.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "laser-tools-4262",
    "marque": "Laser Tools",
    "nom": "Jauge digitale de profondeur de sculpture 0–25 mm",
    "reference": "4262",
    "ml": null,
    "categorie": "outillage",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "MicksGarage",
        "pays": "IE",
        "url": "https://www.micksgarage.com/d/wheel-and-tyre-tools/products/2410176/laser-4262-tyre-tread-depth-gauge-digital",
        "prix": 47.99,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Référence exacte; prix EUR, destination et TVA France à confirmer; capture semaine précédente.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motul-scooter-expert-10w40-ma-1l",
    "marque": "Motul",
    "nom": "Scooter Expert 4T 10W40 MA 1 L",
    "reference": "105960",
    "ml": 1000,
    "categorie": "huile_moteur",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/motul-huile-4t-scooter-expert-4t-10w40-ma-1l-64133795",
        "prix": 16.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Réf. 105960, capture 4 mois; en stock annoncé.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motul-scooter-expert-10w40-mb-1l",
    "marque": "Motul",
    "nom": "Scooter Expert 4T 10W40 MB 1 L",
    "reference": "105935",
    "ml": 1000,
    "categorie": "huile_moteur",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/motul-huile-4t-scooter-expert-4t-10w40-mb-1l-64133800",
        "prix": 16.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Réf. 105935, capture 2 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/huiles/motul-scooter_expert_10w_40_mb_4t_105935.aspx",
        "prix": null,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Soldes, capture 5 mois; ancien prix non utilisable comme minimum actuel.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "motul-scooter-power-10w30-mb-1l",
    "marque": "Motul",
    "nom": "Scooter Power 4T 10W30 MB 1 L",
    "reference": "105936",
    "ml": 1000,
    "categorie": "huile_moteur",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Motocard",
        "pays": "ES",
        "url": "https://www.motocard.com/fr/huiles/motul-scooter_4t_power_10w_30_mb_1l_105936.aspx",
        "prix": null,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Prix Black Friday, capture 3 semaines; prix historique, exclure du minimum actuel.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "motul-7100-10w50-4l",
    "marque": "Motul",
    "nom": "7100 4T 10W50 4 L",
    "reference": "104098",
    "ml": 4000,
    "categorie": "huile_moteur",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/motul-huile-4t-7100-4t-10w50-4l-64133769",
        "prix": 78.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Réf. 104098; capture 2 mois.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/164158-vente-motul-7100-10w50-4t-4-litres-moto.html",
        "prix": null,
        "stock": "annonce_expedition_4_jours",
        "date": "2026-12-15",
        "note": "Prix Black November; capture 1 mois. Tarif public avant réduction 93,10 EUR.",
        "livraison": "a_confirmer",
        "historique": true
      },
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/huile-moteur-4t-motul-7100-10w50-4l.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Titre exact dans la source locale et page retrouvée; prix non extrait, seconde ouverture inaccessible.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "motul-motocool-factory-line-1l",
    "marque": "Motul",
    "nom": "Motocool Factory Line 1 L",
    "reference": "111034",
    "ml": 1000,
    "categorie": "refroidissement",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/liquide-de-refroidissement/100493-liquide-de-refroidissement-motul-motocool-factory-line-1l-3374650326870.html",
        "prix": 15.27,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Réf. 111034; capture 1 mois.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/48699-vente-motul-motocool-factory-line-1-litre-moto.html",
        "prix": null,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Black November, ancien tarif; public avant réduction 18,60 EUR.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "sprint-filter-p08-pm228s",
    "marque": "Sprint Filter",
    "nom": "Filtre à air P08 PM228S",
    "reference": "PM228S",
    "ml": null,
    "categorie": "filtration",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/filtre-a-air-sportif-sprint-filter-p08-pm228s-69838.html",
        "prix": 90.99,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Capture du jour; réf. PM228S; expédition annoncée 21–23 décembre. Source locale ancienne URL; ne pas attribuer automatiquement aux millésimes.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "yuasa-ytz8v",
    "marque": "Yuasa",
    "nom": "Batterie YTZ8V 12 V activée en usine",
    "reference": "YTZ8V",
    "ml": null,
    "categorie": "batterie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/82409-batterie-yuasa-ytz8v-activee-usine-sans-entretien.html",
        "prix": 90.8,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture 4 jours, prix web; code NOEL conditionnel exclu.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/171975-vente-yuasa-batterie-ytz8v-moto.html",
        "prix": 115.5,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Capture 3 mois; fournisseur à confirmer.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "yuasa-ytx7l-activee-usine",
    "marque": "Yuasa",
    "nom": "Batterie YTX7L 12 V 6,3 Ah prête à l’emploi",
    "reference": "YTX7L (FA / WC)",
    "ml": null,
    "categorie": "batterie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/batterie-yuasa-ytx7l-bs-12v-63-ah-prete-a-lemploi.html",
        "prix": 59,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Capture 6 jours; prête à l’emploi, prix affiché et livraison annoncée.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tecmate-optimate-4-tm630",
    "marque": "Tecmate",
    "nom": "OptiMate 4 Quad Program standard",
    "reference": "TM630",
    "ml": null,
    "categorie": "chargeur_batterie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/243750-vente-tecmate-testeur-optimate-4-quad-program-12v-moto.html",
        "prix": 93.9,
        "stock": "annonce_expedition_4_jours",
        "date": "2026-12-15",
        "note": "Capture 2 mois, prix public hors Club.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/350426-chargeur-tecmate-optimate-4-quad-acidelithium-tm630.html",
        "prix": 87.2,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture 3 jours; modèle standard.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/chargeur-batterie/122169-chargeur-de-batterie-moto-tecmate-optimate-4-tm-630-can-bus-ideal-triumph-bmw.html",
        "prix": 77.04,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Prix catalogue de la page Premium consultée hier; référence TM630; fiche directe retrouvée.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "tecmate-optimate-4-tm630pr",
    "marque": "Tecmate",
    "nom": "OptiMate 4 Quad Program Premium",
    "reference": "TM630PR",
    "ml": null,
    "categorie": "chargeur_batterie",
    "annee": null,
    "compatibilite": null,
    "montage": null,
    "offres": [
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/chargeur-batterie/23615-chargeur-de-batterie-moto-tecmate-optimate-4-tm630pr-can-bus-pour-bmw-triumph.html",
        "prix": 89.34,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture hier; référence TM630-PR, TTC.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Maxxess",
        "pays": "FR",
        "url": "https://www.maxxess.fr/produit/optimate-chargeur-batterie-optimate-4-quad-program-premium-tm-630-pr-76747591",
        "prix": 108.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture hier; référence TM630PR MO.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Speedway",
        "pays": "FR",
        "url": "https://www.speedway.fr/309288-chargeur-de-batterie-tecmate-optimate-4-quad-program-premium-tm-630-pr-can-bus.html",
        "prix": 108.95,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Capture aujourd’hui; prix web sans code.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/243766-vente-tecmate-testeur-optimate-4-quad-program-premium-12v-moto.html",
        "prix": null,
        "stock": "annonce_en_stock",
        "date": "2026-12-15",
        "note": "Black November; prix historique exclu du minimum; prix public antérieur 108,90 EUR.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "polini-174-0152",
    "marque": "Polini",
    "nom": "Plaquettes organiques arrière (paire)",
    "reference": "174.0152",
    "ml": null,
    "categorie": "freinage",
    "annee": 2025,
    "compatibilite": "NMAX 125 ABS 2015–2025 et Tech Max ABS 2025, arrière, selon marchand.",
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/plaquettes-de-frein-polini-original-yamaha-n-max-125.html",
        "prix": 18.5,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 8 mois; prix ancien, position arrière précisée.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "polini-174-0182",
    "marque": "Polini",
    "nom": "Plaquettes organiques (paire)",
    "reference": "174.0182",
    "ml": null,
    "categorie": "freinage",
    "annee": 2025,
    "compatibilite": "NMAX 125 ABS 2015–2025 et Tech Max ABS 2025 selon marchand; position à confirmer.",
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/plaquettes-de-frein-polini-yamaha-125-n-max-15.html",
        "prix": null,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 1,5 an; prix historique, position non précisée.",
        "livraison": "a_confirmer",
        "historique": true
      }
    ]
  },
  {
    "id": "piaggio-cm308506",
    "marque": "Piaggio",
    "nom": "Galet origine 19 × 17 mm, à l’unité",
    "reference": "CM308506",
    "ml": null,
    "categorie": "transmission",
    "annee": 2025,
    "compatibilite": "Medley 125/150 2020–2025 dans le titre marchand; tableau de compatibilité absent, vérifier par VIN.",
    "montage": null,
    "offres": [
      {
        "revendeur": "3AS Racing",
        "pays": "FR",
        "url": "https://www.3as-racing.com/galet-rouleau-19x17-origine-piaggio-125-150-medley-2020-2025-p-729408",
        "prix": 3.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 3 mois; prix à l’unité, référence marchand PIA208389; ne pas assimiler à un jeu.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "piaggio-1r000455",
    "marque": "Piaggio",
    "nom": "Kit entretien origine Medley 125",
    "reference": "1R000455",
    "ml": null,
    "categorie": "entretien",
    "annee": 2026,
    "compatibilite": "Medley 125 I-Get ABS et S I-Get ABS 2016–2026 selon marchand.",
    "montage": null,
    "offres": [
      {
        "revendeur": "La Bécanerie",
        "pays": "FR",
        "url": "https://www.la-becanerie.com/kit-entretien-piaggio-125-medley-16-1r000455.html",
        "prix": 199.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache 2 mois; kit courroie, galets, bougie, filtres, guides variateur et plaquettes avant/arrière.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-sr2170",
    "marque": "Givi",
    "nom": "Support top case Monolock SR2170",
    "reference": "SR2170",
    "ml": null,
    "categorie": "bagagerie",
    "annee": 2026,
    "compatibilite": "NMAX 125 2025–2026 selon Unobike; platine du top case requise.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/support-arriere-givi-monokey-monolock-pour-bike-62441.html",
        "prix": 97.48,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Capture du jour; expédition annoncée 21–23 décembre. Ancienne URL 62441 = même produit, non comptée en double.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/support-top-case/193514-support-specifique-sr2170-givi-pour-top-case-monolock-yamaha-nmax-125-2025-et--8019606389503.html",
        "prix": 97.6,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache 5 jours; délai annoncé 2–4 semaines.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "givi-sr1189",
    "marque": "Givi",
    "nom": "Support top case Monolock SR1189",
    "reference": "SR1189",
    "ml": null,
    "categorie": "bagagerie",
    "annee": 2026,
    "compatibilite": "SH 125/150 2026 selon Givi; SH 350 2021–2026 selon Unobike. Vérifier génération et platine.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Unobike",
        "pays": "ES",
        "url": "https://www.unobike.com/fr/support-arriere-givi-monolock-pour-honda-sh-350-21-26-sh-125-20-25-sh-150-20-25-38829.html",
        "prix": 44.34,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache novembre; prix à actualiser.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Tech2Roo",
        "pays": "FR",
        "url": "https://www.tech2roo.com/support-top-case/81762-support-specifique-sr1189-givi-pour-top-case-monolock-pour-honda-sh125-150-2020-2025-et-sh350-2021-et--8019606272348.html",
        "prix": 44.4,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Cache 3 mois; délai annoncé 2–10 jours; fiche SH125/150 jusqu’en 2025.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "piaggio-1a016566",
    "marque": "Piaggio",
    "nom": "Filtre à air origine",
    "reference": "1A016566",
    "ml": null,
    "categorie": "filtration",
    "annee": 2025,
    "compatibilite": "Medley 125 E5+ EU et Aprilia SR GT 125 E5+ EU 2025 selon catalogue Aprilia Parts.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Aprilia Parts",
        "pays": null,
        "url": "https://aprilia-parts.nl/fr/pieces/1a016566-aprilia-filtre-a-air-1009739",
        "prix": 17.98,
        "stock": "expedition_annoncee",
        "date": "2026-12-15",
        "note": "Capture du jour; TVA France 20%; expédition depuis Espagne; pays juridique vendeur non vérifié. Port annoncé à partir de 15,95 €.",
        "livraison": "annoncee_fiche_marchand",
        "historique": false
      },
      {
        "revendeur": "SIP Scootershop",
        "pays": "DE",
        "url": "https://www.sip-scootershop.com/fr/product/insert-de-filtre-a-air-piaggio_PI165660",
        "prix": 19.9,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Capture du jour; pièce présentée comme origine Piaggio, OEM 1A016566; liste des modèles à contrôler.",
        "livraison": "a_confirmer",
        "historique": false
      },
      {
        "revendeur": "Arnoroule",
        "pays": "FR",
        "url": "https://arnoroule.fr/accueil/236900289-filtre-a-air-origine-piaggio-125-sr-gt-2021-medley-2020-a-2021-1a016566-.html",
        "prix": 14.81,
        "stock": "non_confirme",
        "date": "2026-12-15",
        "note": "Cache hier; même OEM, page indique Medley 2020–2021 et SR GT 2021; vérifier application 2025.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  },
  {
    "id": "did-520vx3-bb-124-zj",
    "marque": "DID",
    "nom": "Chaîne 520VX3 B&B, 124 maillons, attache ZJ",
    "reference": "520VX3(B&B) 124 ZJ",
    "ml": null,
    "categorie": "transmission",
    "annee": 2024,
    "compatibilite": "CFMOTO 700 CL-X Adventure 2022–2024, Heritage 2021–2024, Sport 2021–2024 selon Cardy; vérifier longueur et démultiplication.",
    "montage": null,
    "offres": [
      {
        "revendeur": "Cardy",
        "pays": "FR",
        "url": "https://www.cardy.fr/8002625-vente-did-chaine-did520vx3bb-x-124-mail-zj-moto.html",
        "prix": 117.6,
        "stock": "sur_commande",
        "date": "2026-12-15",
        "note": "Capture du jour; sous réserve de disponibilité fournisseur; réf distributeur 533051242. Chaîne seule, pas kit complet.",
        "livraison": "a_confirmer",
        "historique": false
      }
    ]
  }
];
export const sourcesArticle: Record<string, string[]> = {
  "https://www.gs27.com/2447-moto-2024-brosse-chaine-tete-3-faces-3352341721241.html": [
    "gs27-brosse-chaine-mo184101"
  ],
  "https://www.ipone.com/fr/eshop/produit/brosse-de-chaine": [
    "ipone-brosse-chaine-850273"
  ],
  "https://www.motul.com/en-FR/products/23001": [
    "motul-c1-chain-clean-400ml"
  ],
  "https://www.ipone.com/fr/eshop/produit/chain-cleaner": [
    "ipone-chain-cleaner-750ml"
  ],
  "https://www.motul.com/fr-FR/products/23301?product=MOTUL+MC+CARE+C2+CHAIN+LUBE+ROAD": [
    "motul-c2-chain-lube-road-400ml"
  ],
  "https://www.ipone.com/fr/eshop/produit/x-trem-chain-road": [
    "ipone-x-trem-chain-road-750ml"
  ],
  "https://www.motionpro.com/product/08-0674": [
    "motion-pro-08-0674"
  ],
  "https://www.oxfordproducts.com/oxford-premium-rear-paddock-stand-ox281.html": [
    "oxford-ox281"
  ],
  "https://www.oxfordproducts.com/oxford-tyre-gauge-pro-dial-type-0-60psi-ox750.html": [
    "oxford-ox750"
  ],
  "https://www.clas.com/fr/jauge-de-profondeur-pour-pneus-ac-4951.html": [
    "clas-ac4951"
  ],
  "https://www.lasertools.co.uk/pis/4262_PIS.pdf": [
    "laser-tools-4262"
  ],
  "https://www.osram.com/ecat/LEDinspect%20MINI%20140%20ESSENTIAL-LED%20inspection%20lights-Automotive/jp/en/GPS01_35587991/": [
    "osram-ledil435esncdu"
  ],
  "https://www.gs27.com/466-microfibre-verte-3352349947070.html": [
    "gs27-microfibre-verte-40x40"
  ],
  "https://www.sonax.com/en/care-products/microfibre-cloth-exterior-1-piece-04162000": [
    "sonax-04162000"
  ],
  "https://www.drapertools.com/product/56141/pvc-flexible-funnel/": [
    "draper-56141"
  ]
};
export const parId = new Map(produitsMarchands.map(p => [p.id, p]));
export function titreProduit(p: ProduitMarchand): string {
  return `${p.marque} ${p.nom}${p.ml && !/\b(?:ml|l)\b/i.test(p.nom) ? ` · ${p.ml} ml` : ''}`;
}
export function trierOffres(offres: OffreMarchande[]): OffreMarchande[] {
  return [...offres].sort((a,b) => (a.prix ?? Infinity) - (b.prix ?? Infinity) || a.revendeur.localeCompare(b.revendeur, 'fr'));
}
export function selectionOffres(offres: OffreMarchande[]): OffreMarchande[] {
  const sorted = trierOffres(offres); const chosen: OffreMarchande[] = [];
  const add = (o: OffreMarchande) => { if (chosen.length < 5 && !chosen.some(x => x.revendeur === o.revendeur)) chosen.push(o); };
  // D'abord les prix observés; jusqu'à deux enseignes de chaque origine, puis compléter.
  const priced = sorted.filter(o => o.prix !== null);
  for (const group of [priced.filter(o=>o.pays==='FR'), priced.filter(o=>o.pays!==null && o.pays!=='FR')]) {
    let n=0; for (const o of group) { const before=chosen.length; add(o); if(chosen.length>before && ++n===2) break; }
  }
  // Assurer une alternative étrangère/française si disponible, même sans prix.
  for (const group of [sorted.filter(o=>o.pays==='FR'),sorted.filter(o=>o.pays!==null && o.pays!=='FR')]) {
    if(group.length && !chosen.some(o=>(o.pays==='FR')===(group[0].pays==='FR')))add(group[0]);
  }
  for(const o of priced) add(o);
  for(const group of [sorted.filter(o=>o.pays==='FR'),sorted.filter(o=>o.pays!==null && o.pays!=='FR')]) {
    let n=chosen.filter(o=> (o.pays==='FR')===(group[0]?.pays==='FR')).length;
    for(const o of group) { if(n>=2) break; const before=chosen.length; add(o); if(chosen.length>before)n++; }
  }
  for (const o of sorted) add(o);
  return trierOffres(chosen);
}


// LABELMOTO_V9_RACCORDEMENT : rapprochement documentaire, pas certification de montage.
const lmV9Normalize = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();
export function produitsParReference(reference: unknown, context: unknown = ''): ProduitMarchand[] {
  if (typeof reference !== 'string' || !reference.trim()) return [];
  const ref=lmV9Normalize(reference), ctx=typeof context==='string'?lmV9Normalize(context):'';
  const hay=` ${ref} `, all=` ${ref} ${ctx} `;
  if (!ref) return [];
  return produitsMarchands.filter(p=>{
    if (!p.reference) {
      // Pneus : marque, gamme, dimension et indices ensemble, jamais la dimension seule.
      if (!/^(michelin|pirelli|metzeler|bridgestone|dunlop)-/.test(p.id)) return false;
      const match=p.nom.match(/^(.*?)\s+(\d{2,3}\/\d{2}\s*(?:ZR|R|-)?\s*\d{2})\s+(\d{2,3}[A-Z])$/i);
      if (!match) return false;
      return all.includes(` ${lmV9Normalize(p.marque)} `) && all.includes(` ${lmV9Normalize(match[1])} `) && hay.includes(` ${lmV9Normalize(match[2])} `) && all.includes(` ${lmV9Normalize(match[3])} `);
    }
    const code=lmV9Normalize(p.reference);
    if(!code || code.replace(/ /g,'').length<4) return false;
    const explicit=hay.includes(` ${code} `) || ref.replace(/ /g,'')===code.replace(/ /g,'');
    if (!explicit) return false;
    // Les codes purement numériques (ou découpés en chiffres) exigent la marque.
    if (!/[A-Z]/.test(code) && !all.includes(` ${lmV9Normalize(p.marque)} `)) return false;
    return true;
  });
}
export function produitsParSource(url: unknown): ProduitMarchand[] {
  if(typeof url!=='string')return [];
  const ids=sourcesArticle[url]??[];
  return produitsMarchands.filter(p=>ids.includes(p.id)||p.offres.some(o=>o.url===url));
}
export function catalogueOffresHref(id: string): string {return `/entretien/consommables?produit=${encodeURIComponent(id)}#offres-marchandes`;}

// V16 : relevés documentaires centralisés, distincts des offres commerciales validées.
export const offresDocumentaires: Record<string, {seller?:string;price?:string;url?:string;note?:string;origin:string}> = {
  "doc-70b28c24ea1a3a82b2ac": {
    "seller": "Dafy Michelin · City Grip 2 50S",
    "price": "48,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-90bdd49d1fb50147f610": {
    "seller": "Neomatic Michelin · City Grip 2 50S",
    "price": "62,22 €",
    "url": "https://www.neomatic.fr/pneus-moto-quad/marques/michelin/scooter/city-grip-2",
    "origin": "V24 — relevé historique"
  },
  "doc-590a5b98631f3d4b8836": {
    "seller": "CentralePneus Michelin · City Extra 50S",
    "price": "45,59 €",
    "url": "https://www.centralepneus.fr/pneu-moto/michelin/city-extra/",
    "origin": "V24 — relevé historique"
  },
  "doc-51b63acc840bcc9e46f7": {
    "seller": "Dafy Michelin · City Grip 2 61S",
    "price": "53,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-31cb42715c4f949a6aee": {
    "seller": "XL Pneus · Dunlop ScootSmart 61P",
    "price": "50,77 €",
    "url": "https://www.xlpneus.com/fr/pneu-moto-120-70-14",
    "origin": "Consultation 10/12/2026 (index marchand)"
  },
  "doc-640051bb364e70c735b5": {
    "seller": "CentralePneus · Michelin City Grip 2 61S",
    "price": "60,79 €",
    "url": "https://www.centralepneus.fr/pneu-moto-120-70-14/",
    "origin": "Consultation 10/12/2026 (index marchand)"
  },
  "doc-2667b08f778f8e9616f1": {
    "seller": "CentralePneus · Dunlop ScootSmart 2 61P",
    "price": "67,79 €",
    "url": "https://www.centralepneus.fr/pneu-moto-120-70-14/",
    "origin": "Consultation 10/12/2026 (index marchand)"
  },
  "doc-ea69ca8f26f49b5665d8": {
    "seller": "Pièces détachées origine Piaggio",
    "price": "17,36 €",
    "url": "https://piaggio.pieces-detachees-origine.fr/gilera-piaggio-vespa/affectation_pieces_detachees/1A022356",
    "note": "TTC ; référence catalogue Medley E5+ 2025 ; VIN 2027 à confirmer.",
    "origin": "V24 — relevé historique"
  },
  "doc-234956acb5c59fcd8993": {
    "seller": "Arnoroule",
    "price": "14,81 €",
    "url": "https://arnoroule.fr/accueil/236900289-filtre-a-air-origine-piaggio-125-sr-gt-2021-medley-2020-a-2021-1a016566-.html",
    "note": "France TTC ; même OEM dans le catalogue Medley E5+ 2025 ; offre cite E4 2020 et E5 2021+ ; vérifier 2027.",
    "origin": "V24 — relevé historique"
  },
  "doc-e92320a0e9c8cec701ba": {
    "seller": "Aprilia Parts",
    "price": "37,44 €",
    "url": "https://aprilia-parts.nl/fr/pieces/1a020263-aprilia-bougie-1371522",
    "note": "Prix européen de la référence exacte ; catalogue Medley E5+ 2025 ; port et VIN 2027 à vérifier.",
    "origin": "V24 — relevé historique"
  },
  "doc-e0e7df5b2e9841ab27a9": {
    "seller": "Jeu plaquettes avant — EU E5+ 2025",
    "price": "34,03 €",
    "url": "https://aprilia-parts.nl/fr/vue-eclatee/piaggio-medley-125-e5-eu-125-2025/durites-de-freins-etriers-abs",
    "note": "Compatibilité 2027 à confirmer ; prix hors montage et livraison.",
    "origin": "V24 — relevé historique"
  },
  "doc-b2f9a04c2bcdc06e3fa4": {
    "seller": "Jeu plaquettes arrière Heng Tong — EU E5+ 2025",
    "price": "30,27 €",
    "url": "https://aprilia-parts.nl/fr/vue-eclatee/piaggio-medley-125-e5-eu-125-2025/durites-de-freins-etriers-abs",
    "note": "Compatibilité 2027 à confirmer ; prix hors montage et livraison.",
    "origin": "V24 — relevé historique"
  },
  "doc-2977c16b9a73276696d4": {
    "seller": "Moraco · Power Thunder PTX7L-BS",
    "price": "33,40 €",
    "url": "https://www.moraco.fr/vehicle/?previous_category_id=313&vehicle=W6378%24",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-6bd45f43aaa979bec072": {
    "seller": "Moraco · Yuasa YTX7L (FA)",
    "price": "61,49 €",
    "url": "https://www.moraco.fr/vehicle/?previous_category_id=313&vehicle=W6378%24",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-9ab62d5492737b800691": {
    "seller": "Speedway · Ipone DOT 4",
    "price": "9,80 € TTC",
    "url": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-b1506ae28fbebc082710": {
    "seller": "Velototal",
    "price": "39,90 €",
    "url": "https://www.velototal.fr/scooter/entrainement-de-scooter/transmission-chaines-courroies/courroie-de-transmission/51713/courroie-trapezoidale/d-entrainement-originale-piaggio-1a011455-pour-piaggio-medley-125-150-vespa-lx-150-gts-125-150-primavera",
    "note": "TVA incluse ; marché à confirmer",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-6b292103876cfd62e07b": {
    "seller": "La Bécanerie",
    "price": "49,90 €",
    "url": "https://www.la-becanerie.com/courroie-de-transmission-1a011455-origine-piaggio-125-medley-16-125-vespa-gts-16-.html",
    "note": "Même OEM ; liste véhicule 2016–2018",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-9c7bb5a185bcd3b915fd": {
    "seller": "Scooterpieces",
    "price": "69,30 €",
    "url": "https://www.scooterpieces.fr/product/courroie-piaggio-125-medley-2016-125-vespa-gts-2016-125-aprilia-sr-gt-compact-2021-1a011455",
    "note": "En rupture au relevé",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-c0856b21558db839d334": {
    "seller": "3AS Racing",
    "price": "3,90 €/pièce",
    "url": "https://www.3as-racing.com/galet-rouleau-19x17-origine-piaggio-125-150-medley-2020-2025-p-729408",
    "note": "6 × 3,90 = 23,40 € ; catalogue 2020–2025",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-89f7ce6130fdfe608703": {
    "seller": "Aprilia Parts (UE)",
    "price": "4,02 €/pièce",
    "url": "https://aprilia-parts.nl/es/despiece/piaggio-medley-125-e5-eu-125-2025/polea-motriz",
    "note": "6 × 4,02 = 24,12 €",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-c9349e7cd911006c63d4": {
    "seller": "La Bécanerie",
    "price": "1,50 €/pièce",
    "url": "https://www.la-becanerie.com/tacquet-de-variateur-piaggio-fly-vespa-gts-lx-s.html",
    "note": "3 × 1,50 = 4,50 € ; vérifier application Medley",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-1cad5f027a16ac05a2a9": {
    "seller": "Aprilia Parts (UE)",
    "price": "1,66 €/pièce",
    "url": "https://aprilia-parts.nl/es/despiece/piaggio-medley-125-e5-eu-125-2025/polea-motriz",
    "note": "3 × 1,66 = 4,98 €",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-5a91008e394ce4e23266": {
    "seller": "Dafy Michelin · City Grip 2 48S",
    "price": "52,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-82f9feb175879cc321b8": {
    "seller": "Dafy Pirelli · Angel Scooter 48P",
    "price": "48,95 €",
    "url": "https://www.dafy-moto.com/pneu-angel-scooter-pirelli.html",
    "origin": "V24 — relevé historique"
  },
  "doc-a74225e257ea38a368ec": {
    "seller": "Neomatic Michelin · City Grip 2 48S",
    "price": "57,68 €",
    "url": "https://www.neomatic.fr/pneus-moto-quad/marques/michelin/scooter/city-grip-2",
    "origin": "V24 — relevé historique"
  },
  "doc-363d4b53e95bc91a07d7": {
    "seller": "Dafy Michelin · City Grip 2 63S",
    "price": "57,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-e6386cae947b6627dd84": {
    "seller": "Dafy Pirelli · Angel Scooter 63P",
    "price": "51,95 €",
    "url": "https://www.dafy-moto.com/pneu-angel-scooter-pirelli.html",
    "origin": "V24 — relevé historique"
  },
  "doc-a3237dae343ffcd78e8b": {
    "seller": "CentralePneus Michelin · City Extra 63S",
    "price": "59,78 €",
    "url": "https://www.centralepneus.fr/pneu-moto/michelin/city-extra/",
    "origin": "V24 — relevé historique"
  },
  "doc-cec668cc9d665586995a": {
    "seller": "Batterie origine NMAX SEL11 2025",
    "price": "109 €",
    "url": "https://www.team-menduni.com/consommables-scooter-yamaha-n-max-125-sel11",
    "note": "Indisponible chez ce vendeur au relevé",
    "origin": "V24 — relevé historique"
  },
  "doc-83d763125726f70fb3aa": {
    "seller": "Catalogue / revendeur",
    "price": "26,82 € / 6",
    "url": "https://www.audemar.com/nmax-125/18981-galets-de-variateur-origine-yamaha-yamaha.html",
    "note": "France, 6 × 4,47 € promotion",
    "origin": "V24 — relevé historique"
  },
  "doc-7b13556fde5832a6d548": {
    "seller": "OEM Motor Parts",
    "price": "16,00 € TTC (NL)",
    "url": "https://www.oemmotorparts.com/en/product/yamaha/54PE34110000-0454PE34110000-oil-strainer",
    "note": "Pays-Bas ; nettoyage au contrôle, remplacement si détériorée ; relevé du 30/11/2026 ; compatibilité 2027 non confirmée. Hors pose et port.",
    "origin": "V24 — relevé historique"
  },
  "doc-2146209002c103dc837c": {
    "seller": "Patin de variateur BUF1 2025 (catalogue UK), prix unitaire",
    "price": "6,20 €",
    "url": "https://www.pieces-yam.com/yamaha-moto/125-SCOOTER/2025/NMAX/GPD125-A/EMBRAYAGE/2025_82593-82593/12/0/88331",
    "note": "Prix pièce seule ; compatibilité 2026–2027 non confirmée.",
    "origin": "V24 — relevé historique"
  },
  "doc-261e63fcbd39753aea44": {
    "seller": "Dafy Michelin · City Grip 2 56S",
    "price": "63,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-35e8f2f7862febdf8a3e": {
    "seller": "XL Pneus Mitas · Touring Force-SC 56S",
    "price": "54,07 €",
    "url": "https://www.xlpneus.com/fr/10305-scooter-maxi-scoot",
    "origin": "V24 — relevé historique"
  },
  "doc-4d40c020f7fccd2ee60f": {
    "seller": "Dafy Michelin · City Grip 2 68S",
    "price": "65,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-3668fb80eb1c63b2dbe3": {
    "seller": "Dafy Pirelli · Angel Scooter 68S",
    "price": "72,95 €",
    "url": "https://www.dafy-moto.com/pneu-angel-scooter-pirelli.html",
    "origin": "V24 — relevé historique"
  },
  "doc-2b744c59a1267d885031": {
    "seller": "Catalogue / revendeur",
    "price": "2,96 €",
    "url": "https://www.pieces-honda-moto.com/pieces-detachees/9453-crepine-de-filtre-a-huile-15421-k0r-v00.html",
    "note": "France, pièce seule",
    "origin": "V24 — relevé historique"
  },
  "doc-45cfcd809d382a0c096e": {
    "seller": "Catalogue / revendeur",
    "price": "14,70 €",
    "url": "https://www.cardy.fr/196583-vente-bougie-ngk-lmar8l-9-moto.html",
    "note": "Cardy prix public",
    "origin": "V24 — relevé historique"
  },
  "doc-8555d7fb5486437f30f8": {
    "seller": "Catalogue / revendeur",
    "price": "47,28 €",
    "url": "https://www.pieces-honda-moto.com/nss125ad-PEARL-FALCON-GRAY-NHC61-2026/nss125adt/531273-cote-mene/",
    "origin": "V24 — relevé historique"
  },
  "doc-6f89e36cb7658d3d789b": {
    "seller": "Pièces Honda Moto",
    "price": "20,00 €",
    "url": "https://www.pieces-honda-moto.com/nss125ad-PEARL-NIGHTSTAR-BLACK-NHA84-2026/nss125adst/531029-cote-secondaire/",
    "note": "France ; jeu OEM, microfiche 2026, repère 5 ; compatibilité 2027 à confirmer.",
    "origin": "V24 — relevé historique"
  },
  "doc-cb950fd3911e390152c7": {
    "seller": "Yuasa YTZ8V",
    "price": "123,25 €",
    "url": "https://www.forza125shop.com/fr/85-entretien",
    "note": "",
    "origin": "V24 — relevé historique"
  },
  "doc-cc7b774f2ae19e4b738d": {
    "seller": "La Bécanerie · Motul Scooter Power",
    "price": "15,80 €",
    "url": "https://www.la-becanerie.com/huile-moteur-4t-motul-scooter-power-4t-10w30-mb-1l.html",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-1d1f687653ac6fea9907": {
    "seller": "XL Pneus · Michelin City Grip 50P",
    "price": "57,24 €",
    "url": "https://www.xlpneus.com/fr/pneu-moto-110-70-14",
    "origin": "Consultation 10/12/2026 (index marchand)"
  },
  "doc-fca0c4e7ba1c58c2d40a": {
    "seller": "XL Pneus · Dunlop ScootSmart 2 50P",
    "price": "58,98 €",
    "url": "https://www.xlpneus.com/fr/pneu-moto-110-70-14",
    "origin": "Consultation 10/12/2026 (index marchand)"
  },
  "doc-9ff9e921fc359924fe70": {
    "seller": "Tecnium BTZ8V (adaptable) ; PCX 2026",
    "price": "60 €",
    "url": "https://catalogue.riderz.fr/m/50cc-maxi-scooter_honda_pcx-125-2026_2026",
    "note": "",
    "origin": "V24 — relevé historique"
  },
  "doc-5912ae83bad78f1a9b26": {
    "seller": "Yuasa YTZ8V ; PCX 2026",
    "price": "102,86 €",
    "url": "https://catalogue.riderz.fr/m/50cc-maxi-scooter_honda_pcx-125-2026_2026",
    "note": "",
    "origin": "V24 — relevé historique"
  },
  "doc-9606e4e9719edb31bace": {
    "seller": "Plaquettes arrière PCX 2025",
    "price": "42 €",
    "url": "https://www.asian-scootparts.com/fr/1789-autres-pieces-v6",
    "note": "",
    "origin": "V24 — relevé historique"
  },
  "doc-1dd200512fd96cff4c38": {
    "seller": "Catalogue / revendeur",
    "price": "20,00 €",
    "url": "https://www.pieces-honda-moto.com/pieces-detachees/43522-jeu-de-rouleau-de-poids-22123-k1y-j10.html",
    "note": "France, jeu ; millésime à confirmer",
    "origin": "V24 — relevé historique"
  },
  "doc-5e52c438303f4de86813": {
    "seller": "Tech2Roo · Champion Propulse TT Coolant",
    "price": "7,90 €",
    "url": "https://www.tech2roo.com/liquide-de-refroidissement/204479-liquide-de-refroidissement-champion-propulse-tt-coolant-1l-5413048258930.html",
    "origin": "V24 — relevé historique"
  },
  "doc-6d42cd9d2322ee30a1f5": {
    "seller": "Tech2Roo · Ipone Radiator Liquid",
    "price": "12,89 €",
    "url": "https://www.tech2roo.com/liquide-de-refroidissement/20735-liquide-de-refroidissement-ipone-radiator-liquid-1l-3700142300446.html",
    "origin": "V24 — relevé historique"
  },
  "doc-f0b63aa9fc5142b8b2a6": {
    "seller": "Tech2Roo · Motul Motocool Factory Line",
    "price": "15,27 €",
    "url": "https://www.tech2roo.com/liquide-de-refroidissement/100493-liquide-de-refroidissement-motul-motocool-factory-line-1l-3374650326870.html",
    "origin": "V24 — relevé historique"
  },
  "doc-1f645bd70c6dedd433c9": {
    "seller": "Dafy Michelin · City Grip 2 60S",
    "price": "63,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-7dce2b376a3da01d6ca0": {
    "seller": "CentralePneus Michelin · City Extra 60S",
    "price": "55,69 €",
    "url": "https://www.centralepneus.fr/pneu-moto/michelin/city-extra/",
    "origin": "V24 — relevé historique"
  },
  "doc-17969267ab96f4d79423": {
    "seller": "Catalogue / revendeur",
    "price": "2,96 €",
    "url": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535693-carter-vilebrequin-gauche/",
    "origin": "V24 — relevé historique"
  },
  "doc-6ad3b4709909c22044ba": {
    "seller": "Catalogue / revendeur",
    "price": "1,44 €",
    "url": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535693-carter-vilebrequin-gauche/",
    "origin": "V24 — relevé historique"
  },
  "doc-7547402eac16bf8a517d": {
    "seller": "Catalogue / revendeur",
    "price": "47,28 €",
    "url": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535690-cote-mene/",
    "origin": "V24 — relevé historique"
  },
  "doc-d5ea506fadfb7e5c5c40": {
    "seller": "La Bécanerie",
    "price": "66,50–89,90 €",
    "url": "https://www.la-becanerie.com/batterie-yuasa-ytz7v-12v-6-ah-prete-a-l-emploi.html",
    "note": "Yuasa YTZ7V 89,90 € ; compatibilité catalogue 2021–2025 ; alternative BS 66,50 € TTC ; vérifier 2027.",
    "origin": "V24 — relevé historique"
  },
  "doc-5c8aef446bf353d6e305": {
    "seller": "SP Moto Scooter",
    "price": "66,50 €",
    "url": "https://www.spomotoscooter.com/index.php?batterie-sla-bs-battery-pour-scooter-yamaha-125-x-max-2021-a-2025-ytz7v-12v-6.8ah-neuf-couleur-noir-matiere-plomb=&id_piece=1598630&page=pieces",
    "note": "BS Battery YTZ7V équivalent ; XMAX 2021–2025",
    "origin": "V24 — relevé historique"
  },
  "doc-bfb1369aabd689e7e22d": {
    "seller": "Catalogue / revendeur",
    "price": "26,82 € / 6",
    "url": "https://www.audemar.com/xmax-125/25557-galets-de-variateur-origine-yamaha-yamaha.html",
    "note": "France, 6 × 4,47 € promotion",
    "origin": "V24 — relevé historique"
  },
  "doc-ad5de1d1b1095b634cbc": {
    "seller": "Filtre huile XMAX Tech MAX 2025 uniquement",
    "price": "17 €",
    "url": "https://www.pieces-yam.com/yamaha-moto/125-SCOOTER/2025/XMAX/YP125R-DA/POMPE-A-HUILE/2025_82629-82629/08/0/88367",
    "note": "",
    "origin": "V24 — relevé historique"
  },
  "doc-3477e2d3bb9d08a40f29": {
    "seller": "Dafy Michelin · City Grip 2 59S",
    "price": "44,95 €",
    "url": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
    "origin": "V24 — relevé historique"
  },
  "doc-381338d88ccc6ce18eea": {
    "seller": "Neomatic Michelin · City Grip 2 59S",
    "price": "57,72 €",
    "url": "https://www.neomatic.fr/pneus-moto-quad/marques/michelin/scooter/city-grip-2",
    "origin": "V24 — relevé historique"
  },
  "doc-d76cb5158a234cfa2824": {
    "seller": "CentralePneus Michelin · City Extra 59S",
    "price": "60,59 €",
    "url": "https://www.centralepneus.fr/pneu-moto/michelin/city-extra/",
    "origin": "V24 — relevé historique"
  },
  "doc-7aaf383d41a0175e67b7": {
    "seller": "XL Pneus Pirelli · Angel Scooter 59S",
    "price": "56,47 €",
    "url": "https://www.xlpneus.com/pneu-moto-110-80-14",
    "origin": "V24 — relevé historique"
  },
  "doc-aad471b3bdf18ae12f6b": {
    "seller": "Tech2Roo · Champion Propulse TT",
    "price": "7,90 €",
    "url": "https://www.tech2roo.com/parts/pieces-scooter/honda/forza-350/3051-liquide-de-refroidissement",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-9f64777c7045d7f26655": {
    "seller": "Tech2Roo · Ipone Radiator Liquid",
    "price": "9,99 €",
    "url": "https://www.tech2roo.com/parts/pieces-scooter/honda/forza-350/3051-liquide-de-refroidissement",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-daff05681b19c4ea03fc": {
    "seller": "Tech2Roo · Motul Factory Line",
    "price": "13,49 €",
    "url": "https://www.tech2roo.com/parts/pieces-scooter/honda/forza-350/3051-liquide-de-refroidissement",
    "note": "Rupture au relevé",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-7c17780bdde15a3509ad": {
    "seller": "Forza125Shop",
    "price": "34,08 €",
    "url": "https://www.forza125shop.com/fr/freinage/24-plaquettes-de-frein-arriere-d-origine-honda.html",
    "note": "Forza 350 2026 listé",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-7deb8cf42a07767f7f27": {
    "seller": "Honda Store",
    "price": "42,00 €",
    "url": "https://www.hondastore.fr/entretien/forza-350-2026/",
    "note": "Catalogue 2026 TTC",
    "origin": "Consultation documentaire du 10/12/2026 ; prix et stock à recontrôler"
  },
  "doc-39d9ee9230c08a8bfdeb": {
    "seller": "XADVShop · Expert -37°",
    "price": "8,18 € HT",
    "url": "https://www.xadvshop.com/fr/moteur-vidange-x-adv-2017-2020/818-liquide-de-refroidissement-motul-motocool-x-adv.html",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-e76a347bf90a4bf38981": {
    "seller": "XADVShop · Motocool -35",
    "price": "11,18 € HT",
    "url": "https://www.xadvshop.com/fr/moteur-vidange-x-adv-2017-2020/803-liquide-de-refroidissement-motul-35-x-adv.html",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  },
  "doc-8b8be89370c07899823e": {
    "seller": "Forza750Shop · Dafy LR-35",
    "price": "5,75 € HT",
    "url": "https://www.forza750shop.com/fr/vidange/94-liquide-de-refroidissement-dafy-608004399901-dbi-lr-35-1l.html",
    "note": "",
    "origin": "Consultation index/page le 10/12/2026 ; prix à recontrôler"
  }
};
export const associationsDocumentaires: {id:string;model:string;category:string;label:string;reference:string|null;description:string}[] = [
  {
    "id": "doc-70b28c24ea1a3a82b2ac",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-90bdd49d1fb50147f610",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-590a5b98631f3d4b8836",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-51b63acc840bcc9e46f7",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/70-14"
  },
  {
    "id": "doc-31cb42715c4f949a6aee",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/70-14"
  },
  {
    "id": "doc-640051bb364e70c735b5",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/70-14"
  },
  {
    "id": "doc-2667b08f778f8e9616f1",
    "model": "piaggio-medley-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/70-14"
  },
  {
    "id": "doc-ea69ca8f26f49b5665d8",
    "model": "piaggio-medley-125-2026",
    "category": "filtre_huile_crepine",
    "label": "Filtre à huile (2025)",
    "reference": "1A022356",
    "description": "Medley 125 Euro 5+ catalogue 2025 ; vérifier VIN 2026"
  },
  {
    "id": "doc-234956acb5c59fcd8993",
    "model": "piaggio-medley-125-2026",
    "category": "filtre_air",
    "label": "Filtre à air (2025)",
    "reference": "1A016566",
    "description": "Catalogue pièces Piaggio E5+ 2025"
  },
  {
    "id": "doc-e92320a0e9c8cec701ba",
    "model": "piaggio-medley-125-2026",
    "category": "bougie",
    "label": "Bougie (prix UE)",
    "reference": "1A020263",
    "description": "Catalogue pièces Piaggio E5+ 2025"
  },
  {
    "id": "doc-e0e7df5b2e9841ab27a9",
    "model": "piaggio-medley-125-2026",
    "category": "frein_av",
    "label": "AV (UE 2025)",
    "reference": "1C000760",
    "description": "Jeu plaquettes avant — EU E5+ 2025"
  },
  {
    "id": "doc-b2f9a04c2bcdc06e3fa4",
    "model": "piaggio-medley-125-2026",
    "category": "frein_ar",
    "label": "AR (UE 2025)",
    "reference": "647079",
    "description": "Jeu plaquettes arrière Heng Tong — EU E5+ 2025"
  },
  {
    "id": "doc-2977c16b9a73276696d4",
    "model": "piaggio-medley-125-2026",
    "category": "batterie",
    "label": "Batteries (catalogue 2025)",
    "reference": null,
    "description": "YTX7L / PTX7L-BS, catalogue Medley 125 i-get E5+ 2025"
  },
  {
    "id": "doc-6bd45f43aaa979bec072",
    "model": "piaggio-medley-125-2026",
    "category": "batterie",
    "label": "Batteries (catalogue 2025)",
    "reference": null,
    "description": "YTX7L / PTX7L-BS, catalogue Medley 125 i-get E5+ 2025"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "piaggio-medley-125-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-b1506ae28fbebc082710",
    "model": "piaggio-medley-125-2026",
    "category": "courroie",
    "label": "Courroie OEM seule",
    "reference": "1A011455",
    "description": "Piaggio 1A011455 ; recoupement catalogue E5+ 2025"
  },
  {
    "id": "doc-6b292103876cfd62e07b",
    "model": "piaggio-medley-125-2026",
    "category": "courroie",
    "label": "Courroie OEM seule",
    "reference": "1A011455",
    "description": "Piaggio 1A011455 ; recoupement catalogue E5+ 2025"
  },
  {
    "id": "doc-9c7bb5a185bcd3b915fd",
    "model": "piaggio-medley-125-2026",
    "category": "courroie",
    "label": "Courroie OEM seule",
    "reference": "1A011455",
    "description": "Piaggio 1A011455 ; recoupement catalogue E5+ 2025"
  },
  {
    "id": "doc-c0856b21558db839d334",
    "model": "piaggio-medley-125-2026",
    "category": "galets",
    "label": "Galets (6)",
    "reference": "CM308506",
    "description": "CM308506 ; six unités selon microfiche E5+ 2025"
  },
  {
    "id": "doc-89f7ce6130fdfe608703",
    "model": "piaggio-medley-125-2026",
    "category": "galets",
    "label": "Galets (6)",
    "reference": "CM308506",
    "description": "CM308506 ; six unités selon microfiche E5+ 2025"
  },
  {
    "id": "doc-c9349e7cd911006c63d4",
    "model": "piaggio-medley-125-2026",
    "category": "patins",
    "label": "Curseurs (3)",
    "reference": "1A015664",
    "description": "1A015664 ; trois unités selon microfiche E5+ 2025"
  },
  {
    "id": "doc-1cad5f027a16ac05a2a9",
    "model": "piaggio-medley-125-2026",
    "category": "patins",
    "label": "Curseurs (3)",
    "reference": "1A015664",
    "description": "1A015664 ; trois unités selon microfiche E5+ 2025"
  },
  {
    "id": "doc-5a91008e394ce4e23266",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/70-13"
  },
  {
    "id": "doc-82f9feb175879cc321b8",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/70-13"
  },
  {
    "id": "doc-a74225e257ea38a368ec",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/70-13"
  },
  {
    "id": "doc-363d4b53e95bc91a07d7",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-e6386cae947b6627dd84",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-a3237dae343ffcd78e8b",
    "model": "yamaha-nmax-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-cec668cc9d665586995a",
    "model": "yamaha-nmax-125-2026",
    "category": "batterie",
    "label": "Origine (2025, indisponible au relevé)",
    "reference": "2DPH21004000",
    "description": "Batterie origine NMAX SEL11 2025"
  },
  {
    "id": "doc-83d763125726f70fb3aa",
    "model": "yamaha-nmax-125-2026",
    "category": "galets",
    "label": "Galets (jeu de 6, 2025)",
    "reference": "BALE76320000",
    "description": "Galet OEM SEL11 / SEL12 2025"
  },
  {
    "id": "doc-7b13556fde5832a6d548",
    "model": "yamaha-nmax-125-2026",
    "category": "filtre_huile_crepine",
    "label": "Crépine (2025, NL)",
    "reference": "54P-E3411-00-00",
    "description": "Crépine lavable OEM NMAX 125 2025"
  },
  {
    "id": "doc-2146209002c103dc837c",
    "model": "yamaha-nmax-125-2026",
    "category": "guides",
    "label": "Patin (2025, unité)",
    "reference": "44D-E7653-00",
    "description": "Patin de variateur BUF1 2025 (catalogue UK), prix unitaire"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "yamaha-nmax-125-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-261e63fcbd39753aea44",
    "model": "honda-forza-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "120/70-15"
  },
  {
    "id": "doc-35e8f2f7862febdf8a3e",
    "model": "honda-forza-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "120/70-15"
  },
  {
    "id": "doc-4d40c020f7fccd2ee60f",
    "model": "honda-forza-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "140/70-14"
  },
  {
    "id": "doc-3668fb80eb1c63b2dbe3",
    "model": "honda-forza-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "140/70-14"
  },
  {
    "id": "doc-2b744c59a1267d885031",
    "model": "honda-forza-125-2026",
    "category": "filtre_huile_crepine",
    "label": "Crépine",
    "reference": "15421-K0R-V00",
    "description": "Crépine huile NSS125ADT 2026"
  },
  {
    "id": "doc-45cfcd809d382a0c096e",
    "model": "honda-forza-125-2026",
    "category": "bougie",
    "label": "Bougie",
    "reference": null,
    "description": "NGK LMAR8L-9"
  },
  {
    "id": "doc-8555d7fb5486437f30f8",
    "model": "honda-forza-125-2026",
    "category": "courroie",
    "label": "Courroie",
    "reference": "23100-K40-A01",
    "description": "Courroie OEM 2026"
  },
  {
    "id": "doc-6f89e36cb7658d3d789b",
    "model": "honda-forza-125-2026",
    "category": "galets",
    "label": "Galets (jeu)",
    "reference": "22123-K40-A00",
    "description": "Galets de variateur"
  },
  {
    "id": "doc-cb950fd3911e390152c7",
    "model": "honda-forza-125-2026",
    "category": "batterie",
    "label": "Yuasa YTZ8V",
    "reference": null,
    "description": "Yuasa YTZ8V"
  },
  {
    "id": "doc-cc7b774f2ae19e4b738d",
    "model": "honda-forza-125-2026",
    "category": "huile_moteur",
    "label": "Bidon 1 L (10W-30 MB)",
    "reference": null,
    "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-forza-125-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-1d1f687653ac6fea9907",
    "model": "honda-pcx-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/70-14"
  },
  {
    "id": "doc-fca0c4e7ba1c58c2d40a",
    "model": "honda-pcx-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/70-14"
  },
  {
    "id": "doc-363d4b53e95bc91a07d7",
    "model": "honda-pcx-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-e6386cae947b6627dd84",
    "model": "honda-pcx-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-a3237dae343ffcd78e8b",
    "model": "honda-pcx-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-2b744c59a1267d885031",
    "model": "honda-pcx-125-2026",
    "category": "filtre_huile_crepine",
    "label": "Crépine (2025)",
    "reference": "15421-K0R-V00",
    "description": "Crépine — WW125AS 2025"
  },
  {
    "id": "doc-9ff9e921fc359924fe70",
    "model": "honda-pcx-125-2026",
    "category": "batterie",
    "label": "Batteries (catalogue 2026)",
    "reference": null,
    "description": "Tecnium BTZ8V (adaptable) ; PCX 2026 ; Yuasa YTZ8V ; PCX 2026"
  },
  {
    "id": "doc-5912ae83bad78f1a9b26",
    "model": "honda-pcx-125-2026",
    "category": "batterie",
    "label": "Batteries (catalogue 2026)",
    "reference": null,
    "description": "Tecnium BTZ8V (adaptable) ; PCX 2026 ; Yuasa YTZ8V ; PCX 2026"
  },
  {
    "id": "doc-9606e4e9719edb31bace",
    "model": "honda-pcx-125-2026",
    "category": "frein_ar",
    "label": "AR (2025)",
    "reference": "06435-K97-N01",
    "description": "Plaquettes arrière PCX 2025"
  },
  {
    "id": "doc-1dd200512fd96cff4c38",
    "model": "honda-pcx-125-2026",
    "category": "galets",
    "label": "Galets (jeu 2025)",
    "reference": "22123-K1Y-J10",
    "description": "Jeu OEM 2025"
  },
  {
    "id": "doc-5e52c438303f4de86813",
    "model": "honda-pcx-125-2026",
    "category": "liquide_refroidissement",
    "label": "Liquide (1 L)",
    "reference": null,
    "description": "Prémélange 50/50 compatible moteur aluminium · 1 L par bidon"
  },
  {
    "id": "doc-6d42cd9d2322ee30a1f5",
    "model": "honda-pcx-125-2026",
    "category": "liquide_refroidissement",
    "label": "Liquide (1 L)",
    "reference": null,
    "description": "Prémélange 50/50 compatible moteur aluminium · 1 L par bidon"
  },
  {
    "id": "doc-f0b63aa9fc5142b8b2a6",
    "model": "honda-pcx-125-2026",
    "category": "liquide_refroidissement",
    "label": "Liquide (1 L)",
    "reference": null,
    "description": "Prémélange 50/50 compatible moteur aluminium · 1 L par bidon"
  },
  {
    "id": "doc-cc7b774f2ae19e4b738d",
    "model": "honda-pcx-125-2026",
    "category": "huile_moteur",
    "label": "Bidon 1 L (10W-30 MB)",
    "reference": null,
    "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-pcx-125-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-70b28c24ea1a3a82b2ac",
    "model": "honda-sh125i-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-90bdd49d1fb50147f610",
    "model": "honda-sh125i-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-590a5b98631f3d4b8836",
    "model": "honda-sh125i-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "100/80-16"
  },
  {
    "id": "doc-1f645bd70c6dedd433c9",
    "model": "honda-sh125i-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/80-16"
  },
  {
    "id": "doc-7dce2b376a3da01d6ca0",
    "model": "honda-sh125i-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "120/80-16"
  },
  {
    "id": "doc-17969267ab96f4d79423",
    "model": "honda-sh125i-2026",
    "category": "filtre_huile_crepine",
    "label": "Crépine",
    "reference": "15421-K0R-V00",
    "description": "Crépine — SH125ADT 2026"
  },
  {
    "id": "doc-6ad3b4709909c22044ba",
    "model": "honda-sh125i-2026",
    "category": "filtre_huile_crepine",
    "label": "Ressort de crépine",
    "reference": "15426-K0R-V00",
    "description": "Ressort de crépine — SH125ADT 2026"
  },
  {
    "id": "doc-7547402eac16bf8a517d",
    "model": "honda-sh125i-2026",
    "category": "courroie",
    "label": "Courroie OEM",
    "reference": "23100-K0R-A01",
    "description": "Courroie OEM 2026"
  },
  {
    "id": "doc-cc7b774f2ae19e4b738d",
    "model": "honda-sh125i-2026",
    "category": "huile_moteur",
    "label": "Bidon 1 L (10W-30 MB)",
    "reference": null,
    "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-sh125i-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-261e63fcbd39753aea44",
    "model": "yamaha-xmax-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "120/70-15"
  },
  {
    "id": "doc-35e8f2f7862febdf8a3e",
    "model": "yamaha-xmax-125-2026",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "120/70-15"
  },
  {
    "id": "doc-4d40c020f7fccd2ee60f",
    "model": "yamaha-xmax-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "140/70-14"
  },
  {
    "id": "doc-3668fb80eb1c63b2dbe3",
    "model": "yamaha-xmax-125-2026",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "140/70-14"
  },
  {
    "id": "doc-d5ea506fadfb7e5c5c40",
    "model": "yamaha-xmax-125-2026",
    "category": "batterie",
    "label": "Batteries (2021–2025)",
    "reference": "2DP-H2100-00",
    "description": "Batterie — YP125RA BXM1 2025"
  },
  {
    "id": "doc-5c8aef446bf353d6e305",
    "model": "yamaha-xmax-125-2026",
    "category": "batterie",
    "label": "Batteries (2021–2025)",
    "reference": "2DP-H2100-00",
    "description": "Batterie — YP125RA BXM1 2025"
  },
  {
    "id": "doc-bfb1369aabd689e7e22d",
    "model": "yamaha-xmax-125-2026",
    "category": "galets",
    "label": "Galets (jeu de 6, 2025)",
    "reference": "B9YE76320000",
    "description": "Galet OEM SEL51 2025, six nécessaires"
  },
  {
    "id": "doc-ad5de1d1b1095b634cbc",
    "model": "yamaha-xmax-125-2026",
    "category": "filtre_huile_crepine",
    "label": "Crépine (Tech MAX 2025)",
    "reference": "54PE34110000",
    "description": "Filtre huile XMAX Tech MAX 2025 uniquement"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "yamaha-xmax-125-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-3477e2d3bb9d08a40f29",
    "model": "honda-adv125-2027",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/80-14"
  },
  {
    "id": "doc-381338d88ccc6ce18eea",
    "model": "honda-adv125-2027",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/80-14"
  },
  {
    "id": "doc-d76cb5158a234cfa2824",
    "model": "honda-adv125-2027",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/80-14"
  },
  {
    "id": "doc-7aaf383d41a0175e67b7",
    "model": "honda-adv125-2027",
    "category": "pneu_av",
    "label": "AV",
    "reference": null,
    "description": "110/80-14"
  },
  {
    "id": "doc-363d4b53e95bc91a07d7",
    "model": "honda-adv125-2027",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-e6386cae947b6627dd84",
    "model": "honda-adv125-2027",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-a3237dae343ffcd78e8b",
    "model": "honda-adv125-2027",
    "category": "pneu_ar",
    "label": "AR",
    "reference": null,
    "description": "130/70-13"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-forza-350-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-aad471b3bdf18ae12f6b",
    "model": "honda-forza-350-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (catalogue)",
    "reference": null,
    "description": "Catalogue Forza 350 2021–2026 ; produits universels, technologies distinctes"
  },
  {
    "id": "doc-9f64777c7045d7f26655",
    "model": "honda-forza-350-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (catalogue)",
    "reference": null,
    "description": "Catalogue Forza 350 2021–2026 ; produits universels, technologies distinctes"
  },
  {
    "id": "doc-daff05681b19c4ea03fc",
    "model": "honda-forza-350-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (catalogue)",
    "reference": null,
    "description": "Catalogue Forza 350 2021–2026 ; produits universels, technologies distinctes"
  },
  {
    "id": "doc-7c17780bdde15a3509ad",
    "model": "honda-forza-350-2026",
    "category": "frein_ar",
    "label": "AR (jeu OEM)",
    "reference": "06435-K40-F11",
    "description": "Honda 06435-K40-F11 ; Forza 350 2026 explicitement listé"
  },
  {
    "id": "doc-7deb8cf42a07767f7f27",
    "model": "honda-forza-350-2026",
    "category": "frein_ar",
    "label": "AR (jeu OEM)",
    "reference": "06435-K40-F11",
    "description": "Honda 06435-K40-F11 ; Forza 350 2026 explicitement listé"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-adv350-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-39d9ee9230c08a8bfdeb",
    "model": "honda-adv350-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (TVA 20 %)",
    "reference": null,
    "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés"
  },
  {
    "id": "doc-e76a347bf90a4bf38981",
    "model": "honda-adv350-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (TVA 20 %)",
    "reference": null,
    "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-forza-750-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-8b8be89370c07899823e",
    "model": "honda-forza-750-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (TVA 20 %)",
    "reference": null,
    "description": "Dafy LR-35 1 L proposé pour Forza 750"
  },
  {
    "id": "doc-9ab62d5492737b800691",
    "model": "honda-x-adv-750-2026",
    "category": "liquide_frein",
    "label": "DOT 4 (500 ml)",
    "reference": null,
    "description": "Ipone Brake DOT 4, flacon de 500 ml"
  },
  {
    "id": "doc-39d9ee9230c08a8bfdeb",
    "model": "honda-x-adv-750-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (TVA 20 %)",
    "reference": null,
    "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés"
  },
  {
    "id": "doc-e76a347bf90a4bf38981",
    "model": "honda-x-adv-750-2026",
    "category": "liquide_refroidissement",
    "label": "Bidon 1 L (TVA 20 %)",
    "reference": null,
    "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés"
  }
];

// V20F : rendu commun des offres, sans accordéon summary imbriqué.
const lmHtml = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export function offresVisibles(p: ProduitMarchand) {
  const valid = p.offres.filter(o => !o.historique && /^https:\/\//i.test(o.url));
  const priority = valid.filter(o => /^(motoblouz|speedway|cardy|maxxess)\b/i.test(o.revendeur));
  const ordered = [...trierOffres(priority), ...trierOffres(valid)];
  const seen = new Set<string>(); const merchants = new Set<string>();
  return ordered.filter(o => { const key=o.url.split('#')[0]; const merchant=o.revendeur.toLowerCase(); if(seen.has(key)||merchants.has(merchant))return false; seen.add(key); merchants.add(merchant); return true; }).slice(0,5);
}
const lmMoney = (v: number | null) => v === null ? 'Prix à consulter' : v.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const lmCta = 'text-shadow:none!important;-webkit-text-stroke:0!important;filter:none!important;display:flex!important;position:relative!important;inset:auto!important;transform:none!important;align-items:center!important;justify-content:center!important;min-height:44px!important;height:auto!important;padding:8px!important;box-sizing:border-box!important;font:700 13px/1.4 Arial,sans-serif!important;color:white!important;background:#c2410c!important;border:0!important;border-radius:6px!important;cursor:pointer!important;pointer-events:auto!important;text-decoration:none!important;white-space:normal!important;text-align:center!important;';
export function renderOffresCommunes(p: ProduitMarchand, compact = false): string {
  const offers = offresVisibles(p); if (!offers.length) return '';
  const prices = offers.flatMap(o => o.prix === null ? [] : [o.prix]);
  const rows = offers.map(o => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px;padding:6px 0;border-top:1px solid #eee"><span style="min-width:0;overflow-wrap:anywhere;font-size:12px">${lmHtml(o.revendeur)}<br><b>${lmHtml(lmMoney(o.prix))}</b></span><a class="lm-offre-cta lm-v20g-cta" style="${lmCta}" href="${lmHtml(o.url)}" target="_blank" rel="noopener noreferrer">Voir l’offre ↗</a></div>`).join('');
  const price = prices.length ? (offers.length > 1 ? 'Dès ' : '') + lmMoney(Math.min(...prices)) : 'Prix à consulter';
  const name = `${p.marque} ${p.nom.replace(/\s*[·–-]?\s*\d+(?:[.,]\d+)?\s*ml\b/gi,'').trim()}`;
  const meta = [p.reference ? 'Réf. '+p.reference : '', p.ml ? p.ml+' ml' : ''].filter(Boolean).join(' · ');
  if (compact) return `${meta?`<div style="font-size:12px;color:#64748b">${lmHtml(meta)}</div>`:''}${rows}`;
  return `<details class="lm-offre-produit" style="border:1px solid #fdba74;border-radius:8px;margin:6px 0;padding:9px;min-width:0;font-size:13px;line-height:1.4"><summary style="cursor:pointer;list-style:none;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:start"><span style="min-width:0;overflow-wrap:anywhere"><b>${lmHtml(name)}</b>${meta?`<span style="display:block;font-size:12px;color:#64748b">${lmHtml(meta)}</span>`:''}</span><strong style="color:#c2410c;white-space:nowrap;font-size:12px">${lmHtml(price)} ＋</strong></summary>${rows}</details>`;
}
export function handleOffresClick(event: Event): void {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest<HTMLButtonElement>('button[data-lm-offres-toggle]');
  if (!button) return;
  const list = button.parentElement?.querySelector<HTMLElement>('[data-lm-offres-list]');
  if (!list) return;
  event.preventDefault(); event.stopPropagation();
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Masquer les offres' : 'Voir les '+list.children.length+' offres';
  list.style.setProperty('display',open?'block':'none','important');
}
