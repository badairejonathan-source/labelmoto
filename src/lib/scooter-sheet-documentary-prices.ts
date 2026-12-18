import { offresDocumentaires } from '@/lib/labelmoto-offres-v9';
// LABEL MOTO — V05 : échantillons documentaires, non certification de compatibilité.
export type DocumentaryOffer = { seller?: string; price?: string; url?: string; note?: string; origin: string };
export type DocumentaryPrice = { section: string; category: string; label: string; price: string; description: string; source?: string; reference?: string | null; note: string; offers: DocumentaryOffer[]; kind: 'dimension' | 'reference' };
const DATA: Record<string, (Omit<DocumentaryPrice, "offers"> & {offers:string[]})[]> = {
  "piaggio-medley-125-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "45–63 €",
      "description": "100/80-16",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-70b28c24ea1a3a82b2ac",
        "doc-90bdd49d1fb50147f610",
        "doc-590a5b98631f3d4b8836"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "50–68 €",
      "description": "120/70-14",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs. Indice arrière 61P documenté sur Medley E5 2021 et homologation suisse ; confirmer sur le 2026. Offre 55P exclue. Sources : https://www.allopneus.com/pneu-moto/vehicule/piaggio/scooter/medley-125-150/ ; https://www.dauto.ch/fr/typenscheine/6pa654-piaggio-medley-125.",
      "offers": [
        "doc-51b63acc840bcc9e46f7",
        "doc-31cb42715c4f949a6aee",
        "doc-640051bb364e70c735b5",
        "doc-2667b08f778f8e9616f1"
      ],
      "kind": "dimension"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Filtre à huile (2025)",
      "price": "17,36 €",
      "description": "Medley 125 Euro 5+ catalogue 2025 ; vérifier VIN 2026",
      "source": "https://piaggio.pieces-detachees-origine.fr/gilera-piaggio-vespa/affectation_pieces_detachees/1A022356",
      "reference": "1A022356",
      "note": "Référence identique ; catalogue E5+ 2025, compatibilité VIN 2026 à confirmer. TTC ; référence catalogue Medley E5+ 2025 ; VIN 2027 à confirmer.",
      "offers": [
        "doc-ea69ca8f26f49b5665d8"
      ],
      "kind": "reference"
    },
    {
      "section": "admission",
      "category": "filtre_air",
      "label": "Filtre à air (2025)",
      "price": "14,81 €",
      "description": "Catalogue pièces Piaggio E5+ 2025",
      "source": "https://arnoroule.fr/accueil/236900289-filtre-a-air-origine-piaggio-125-sr-gt-2021-medley-2020-a-2021-1a016566-.html",
      "reference": "1A016566",
      "note": "Référence identique ; offre France et catalogue E5+ 2025, vérifier VIN 2026. France TTC ; même OEM dans le catalogue Medley E5+ 2025 ; offre cite E4 2020 et E5 2021+ ; vérifier 2027.",
      "offers": [
        "doc-234956acb5c59fcd8993"
      ],
      "kind": "reference"
    },
    {
      "section": "allumage",
      "category": "bougie",
      "label": "Bougie (prix UE)",
      "price": "37,44 €",
      "description": "Catalogue pièces Piaggio E5+ 2025",
      "source": "https://aprilia-parts.nl/fr/pieces/1a020263-aprilia-bougie-1371522",
      "reference": "1A020263",
      "note": "Référence identique ; prix européen, port et compatibilité VIN 2026 à confirmer. Prix européen de la référence exacte ; catalogue Medley E5+ 2025 ; port et VIN 2027 à vérifier.",
      "offers": [
        "doc-e92320a0e9c8cec701ba"
      ],
      "kind": "reference"
    },
    {
      "section": "freinage",
      "category": "frein_av",
      "label": "AV (UE 2025)",
      "price": "34,03 €",
      "description": "Jeu plaquettes avant — EU E5+ 2025",
      "source": "https://aprilia-parts.nl/fr/vue-eclatee/piaggio-medley-125-e5-eu-125-2025/durites-de-freins-etriers-abs",
      "note": "Relevé historique V24, hors pose. Catalogue du millésime indiqué Compatibilité 2027 à confirmer ; prix hors montage et livraison. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-e0e7df5b2e9841ab27a9"
      ],
      "kind": "reference",
      "reference": "1C000760"
    },
    {
      "section": "freinage",
      "category": "frein_ar",
      "label": "AR (UE 2025)",
      "price": "30,27 €",
      "description": "Jeu plaquettes arrière Heng Tong — EU E5+ 2025",
      "source": "https://aprilia-parts.nl/fr/vue-eclatee/piaggio-medley-125-e5-eu-125-2025/durites-de-freins-etriers-abs",
      "note": "Relevé historique V24, hors pose. Catalogue du millésime indiqué Compatibilité 2027 à confirmer ; prix hors montage et livraison. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-b2f9a04c2bcdc06e3fa4"
      ],
      "kind": "reference",
      "reference": "647079"
    },
    {
      "section": "batterie",
      "category": "batterie",
      "label": "Batteries (catalogue 2025)",
      "price": "33,40–61,49 €",
      "description": "YTX7L / PTX7L-BS, catalogue Medley 125 i-get E5+ 2025",
      "source": "https://www.moraco.fr/vehicle/?previous_category_id=313&vehicle=W6378%24",
      "note": "Montants TTC apparents (prix HT respectifs 27,83 et 51,24 €). Index marchand ; page redirigée lors de l’ouverture, stock non vérifié. Compatibilité 2026 à contrôler ; ne pas présenter comme batterie OEM.",
      "offers": [
        "doc-2977c16b9a73276696d4",
        "doc-6bd45f43aaa979bec072"
      ],
      "kind": "reference"
    },
    {
      "section": "frein-liquide",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "courroie",
      "label": "Courroie OEM seule",
      "price": "39,90–69,30 €",
      "description": "Piaggio 1A011455 ; recoupement catalogue E5+ 2025",
      "source": "https://aprilia-parts.nl/es/despiece/piaggio-medley-125-e5-eu-125-2025/polea-motriz",
      "reference": "1A011455",
      "note": "Prix pièce seule, hors port et montage. Référence à confirmer par VIN 2026. Bécanerie liste 2016–2018 ; Scooterpieces en rupture au relevé ; Velototal TVA incluse, marché à confirmer. La microfiche européenne affiche aussi 77,42 € avec une annotation pays Australie/Chine : ne pas utiliser comme prescription France.",
      "offers": [
        "doc-b1506ae28fbebc082710",
        "doc-6b292103876cfd62e07b",
        "doc-9c7bb5a185bcd3b915fd"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "galets",
      "label": "Galets (6)",
      "price": "23,40–24,12 €",
      "description": "CM308506 ; six unités selon microfiche E5+ 2025",
      "source": "https://aprilia-parts.nl/es/despiece/piaggio-medley-125-e5-eu-125-2025/polea-motriz",
      "reference": "CM308506",
      "note": "Calcul de six pièces à partir des prix unitaires ; hors port, montage. Compatibilité 2026 et prix TTC du catalogue UE à confirmer.",
      "offers": [
        "doc-c0856b21558db839d334",
        "doc-89f7ce6130fdfe608703"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "patins",
      "label": "Curseurs (3)",
      "price": "4,50–4,98 €",
      "description": "1A015664 ; trois unités selon microfiche E5+ 2025",
      "source": "https://aprilia-parts.nl/es/despiece/piaggio-medley-125-e5-eu-125-2025/polea-motriz",
      "reference": "1A015664",
      "note": "Calcul de trois pièces ; compatibilité 2026 et TVA du catalogue UE à confirmer ; hors port et montage.",
      "offers": [
        "doc-c9349e7cd911006c63d4",
        "doc-1cad5f027a16ac05a2a9"
      ],
      "kind": "reference"
    }
  ],
  "yamaha-nmax-125-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "48–58 €",
      "description": "110/70-13",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-5a91008e394ce4e23266",
        "doc-82f9feb175879cc321b8",
        "doc-a74225e257ea38a368ec"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "51–60 €",
      "description": "130/70-13",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-363d4b53e95bc91a07d7",
        "doc-e6386cae947b6627dd84",
        "doc-a3237dae343ffcd78e8b"
      ],
      "kind": "dimension"
    },
    {
      "section": "batterie",
      "category": "batterie",
      "label": "Origine (2025, indisponible au relevé)",
      "price": "109 €",
      "description": "Batterie origine NMAX SEL11 2025",
      "source": "https://www.team-menduni.com/consommables-scooter-yamaha-n-max-125-sel11",
      "note": "Relevé historique V24, hors pose. Catalogue : millésime indiqué, vérifier VIN Indisponible chez ce vendeur au relevé Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-cec668cc9d665586995a"
      ],
      "kind": "reference",
      "reference": "2DPH21004000"
    },
    {
      "section": "transmission",
      "category": "galets",
      "label": "Galets (jeu de 6, 2025)",
      "price": "26,82 € / 6",
      "description": "Galet OEM SEL11 / SEL12 2025",
      "source": "https://www.team-menduni.com/consommables-d-origine-yamaha-et-produits-yamalube/galet-variateur-bale76320000-yamaha",
      "note": "Relevé historique V24, hors pose. relevé catalogue ; vérifier millésime et VIN France, 6 × 4,47 € promotion ; prix relevé le 30/11/2026, compatibilité selon statut existant. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-83d763125726f70fb3aa"
      ],
      "kind": "reference",
      "reference": "BALE76320000"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Crépine (2025, NL)",
      "price": "16,00 € TTC (NL)",
      "description": "Crépine lavable OEM NMAX 125 2025",
      "source": "https://www.pieces-yam.com/yamaha-moto/125-SCOOTER/2025/NMAX/GPD125-A/POMPE-A-HUILE/2025_82587-82587/07/0/88325",
      "note": "Relevé historique V24, hors pose. relevé catalogue antérieur Pays-Bas ; nettoyage au contrôle, remplacement si détériorée ; relevé du 30/11/2026 ; compatibilité 2027 non confirmée. Hors pose et port. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-7b13556fde5832a6d548"
      ],
      "kind": "reference",
      "reference": "54P-E3411-00-00"
    },
    {
      "section": "transmission",
      "category": "guides",
      "label": "Patin (2025, unité)",
      "price": "6,20 €",
      "description": "Patin de variateur BUF1 2025 (catalogue UK), prix unitaire",
      "source": "https://www.pieces-yam.com/yamaha-moto/125-SCOOTER/2025/NMAX/GPD125-A/EMBRAYAGE/2025_82593-82593/12/0/88331",
      "note": "Relevé historique V24, hors pose. relevé catalogue ; vérifier millésime et VIN Prix pièce seule ; compatibilité 2026–2027 non confirmée. Catalogue BUF1 UK ; tarif à qualifier selon marché et variante. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-2146209002c103dc837c"
      ],
      "kind": "reference",
      "reference": "44D-E7653-00"
    },
    {
      "section": "frein-liquide",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    }
  ],
  "honda-forza-125-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "54–64 €",
      "description": "120/70-15",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-261e63fcbd39753aea44",
        "doc-35e8f2f7862febdf8a3e"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "65–73 €",
      "description": "140/70-14",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-4d40c020f7fccd2ee60f",
        "doc-3668fb80eb1c63b2dbe3"
      ],
      "kind": "dimension"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Crépine",
      "price": "2,96 €",
      "description": "Crépine huile NSS125ADT 2026",
      "source": "https://oem-bike-parts.de/fr/parts/honda/125cc-349cc/nss-125-forza/forza-125-nss125adt-2026/e-19-20-left-crankcase",
      "reference": "15421-K0R-V00",
      "note": "Catalogue NSS125ADT 2026 ; pièce seule, contrôler VIN. Référence catalogue 2026 ; ne pas confondre avec 15421-KPL-900. · France, pièce seule ; prix relevé le 30/11/2026, compatibilité selon statut existant.",
      "offers": [
        "doc-2b744c59a1267d885031"
      ],
      "kind": "reference"
    },
    {
      "section": "bougie",
      "category": "bougie",
      "label": "Bougie",
      "price": "14,70 €",
      "description": "NGK LMAR8L-9",
      "source": "honda-forza-125-2026-preview.ts",
      "reference": null,
      "note": "NGK LMAR8L-9 correspond au type de la fiche ; prix historique Cardy, vérifier millésime. Type relevé dans le manuel 2025. · Cardy prix public ; prix relevé le 30/11/2026, compatibilité selon statut existant.",
      "offers": [
        "doc-45cfcd809d382a0c096e"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "courroie",
      "label": "Courroie",
      "price": "47,28 €",
      "description": "Courroie OEM 2026",
      "source": "https://www.pieces-honda-moto.com/nss125ad-PEARL-FALCON-GRAY-NHC61-2026/nss125adt/531273-cote-mene/",
      "reference": "23100-K40-A01",
      "note": "Référence identique dans la fiche et le catalogue français 2026. ",
      "offers": [
        "doc-8555d7fb5486437f30f8"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "galets",
      "label": "Galets (jeu)",
      "price": "20,00 €",
      "description": "Galets de variateur",
      "source": "https://www.pieces-honda-moto.com/nss125ad-PEARL-NIGHTSTAR-BLACK-NHA84-2026/nss125adst/531029-cote-secondaire/",
      "reference": "22123-K40-A00",
      "note": "Référence identique ; catalogue Special Edition 2026, autres versions à vérifier. Catalogue Special Edition 2026 ; poids non confirmé. · France ; jeu OEM, microfiche 2026, repère 5 ; compatibilité 2027 à confirmer.",
      "offers": [
        "doc-6f89e36cb7658d3d789b"
      ],
      "kind": "reference"
    },
    {
      "section": "batterie",
      "category": "batterie",
      "label": "Yuasa YTZ8V",
      "price": "123,25 €",
      "description": "Yuasa YTZ8V",
      "source": "https://www.forza125shop.com/fr/85-entretien",
      "note": "Relevé historique V24, hors pose. Compatibilité annoncée par revendeur Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-cb950fd3911e390152c7"
      ],
      "kind": "reference"
    },
    {
      "section": "huile",
      "category": "huile_moteur",
      "label": "Bidon 1 L (10W-30 MB)",
      "price": "15,80 €/L",
      "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB",
      "source": "https://www.la-becanerie.com/huile-moteur-4t-motul-scooter-power-4t-10w30-mb-1l.html",
      "note": "Exemple de prix de conditionnement ; vérifier le manuel et les exigences API du millésime. Hors pose et port. Ne pas utiliser dans le pont par assimilation.",
      "offers": [
        "doc-cc7b774f2ae19e4b738d"
      ],
      "kind": "reference"
    },
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    }
  ],
  "honda-pcx-125-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "57–59 €",
      "description": "110/70-14",
      "source": "https://www.xlpneus.com/fr/pneu-moto-110-70-14",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs. Ancien relevé V24 48,03 € conservé dans le dossier ; échantillon affiché remplacé par les deux relevés plus récents du catalogue indexé. Stock non vérifié.",
      "offers": [
        "doc-1d1f687653ac6fea9907",
        "doc-fca0c4e7ba1c58c2d40a"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "51–60 €",
      "description": "130/70-13",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-363d4b53e95bc91a07d7",
        "doc-e6386cae947b6627dd84",
        "doc-a3237dae343ffcd78e8b"
      ],
      "kind": "dimension"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Crépine (2025)",
      "price": "2,96 €",
      "description": "Crépine — WW125AS 2025",
      "source": "https://oem-bike-parts.fr/fr/parts/honda/125cc-349cc/pcx-125/pcx-125-ww125as-2025/e-19-20-left-crankcase",
      "reference": "15421-K0R-V00",
      "note": "Catalogue PCX 2025 ; prix de la référence seulement, compatibilité 2026 non établie. Prix pièce seule si disponible ; compatibilité 2027 non confirmée. · France, pièce seule ; prix relevé le 30/11/2026, compatibilité selon statut existant.",
      "offers": [
        "doc-2b744c59a1267d885031"
      ],
      "kind": "reference"
    },
    {
      "section": "batterie",
      "category": "batterie",
      "label": "Batteries (catalogue 2026)",
      "price": "60–102,86 €",
      "description": "Tecnium BTZ8V (adaptable) ; PCX 2026 ; Yuasa YTZ8V ; PCX 2026",
      "source": "https://catalogue.riderz.fr/m/50cc-maxi-scooter_honda_pcx-125-2026_2026",
      "note": "Relevé historique V24, hors pose. Compatibilité annoncée par revendeur Compatibilité annoncée par revendeur Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-9ff9e921fc359924fe70",
        "doc-5912ae83bad78f1a9b26"
      ],
      "kind": "reference"
    },
    {
      "section": "freinage",
      "category": "frein_ar",
      "label": "AR (2025)",
      "price": "42 €",
      "description": "Plaquettes arrière PCX 2025",
      "source": "https://www.asian-scootparts.com/fr/1789-autres-pieces-v6",
      "note": "Relevé historique V24, hors pose. Catalogue : millésime indiqué, vérifier VIN Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-9606e4e9719edb31bace"
      ],
      "kind": "reference",
      "reference": "06435-K97-N01"
    },
    {
      "section": "transmission",
      "category": "galets",
      "label": "Galets (jeu 2025)",
      "price": "20,00 €",
      "description": "Jeu OEM 2025",
      "source": "https://oem-bike-parts.hr/en/parts/honda/125cc-349cc/pcx-125/pcx-125-ww125as-2025/e-16-drive-face",
      "note": "Relevé historique V24, hors pose. WW125AS 2025 ; VIN 2026 à confirmer France, jeu ; millésime à confirmer ; prix relevé le 30/11/2026, compatibilité selon statut existant. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-1dd200512fd96cff4c38"
      ],
      "kind": "reference",
      "reference": "22123-K1Y-J10"
    },
    {
      "section": "refroidissement",
      "category": "liquide_refroidissement",
      "label": "Liquide (1 L)",
      "price": "7,90–15,27 €",
      "description": "Prémélange 50/50 compatible moteur aluminium · 1 L par bidon",
      "source": "honda-pcx-125-2026-preview.ts",
      "note": "Relevé historique V24, hors pose. multiple_sources Offres listées dans le catalogue Tech2Roo PCX 125 (2010–2026). Compatibilité exacte des fluides avec le circuit et les exigences Honda PCX 2026 à contrôler avant achat ; ne pas mélanger des technologies de refroidissement incompatibles. Prix indicatifs TTC du bidon 1 L. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-5e52c438303f4de86813",
        "doc-6d42cd9d2322ee30a1f5",
        "doc-f0b63aa9fc5142b8b2a6"
      ],
      "kind": "reference"
    },
    {
      "section": "huile",
      "category": "huile_moteur",
      "label": "Bidon 1 L (10W-30 MB)",
      "price": "15,80 €/L",
      "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB",
      "source": "https://www.la-becanerie.com/huile-moteur-4t-motul-scooter-power-4t-10w30-mb-1l.html",
      "note": "Exemple de prix de conditionnement ; vérifier le manuel et les exigences API du millésime. Hors pose et port. Ne pas utiliser dans le pont par assimilation.",
      "offers": [
        "doc-cc7b774f2ae19e4b738d"
      ],
      "kind": "reference"
    },
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    }
  ],
  "honda-sh125i-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "45–63 €",
      "description": "100/80-16",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-70b28c24ea1a3a82b2ac",
        "doc-90bdd49d1fb50147f610",
        "doc-590a5b98631f3d4b8836"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "55–64 €",
      "description": "120/80-16",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-1f645bd70c6dedd433c9",
        "doc-7dce2b376a3da01d6ca0"
      ],
      "kind": "dimension"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Crépine",
      "price": "2,96 €",
      "description": "Crépine — SH125ADT 2026",
      "source": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535693-carter-vilebrequin-gauche/",
      "reference": "15421-K0R-V00",
      "note": "Catalogue SH125ADT 2026 ; contrôle VIN. Prix pièce seule si disponible ; compatibilité 2027 non confirmée.",
      "offers": [
        "doc-17969267ab96f4d79423"
      ],
      "kind": "reference"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Ressort de crépine",
      "price": "1,44 €",
      "description": "Ressort de crépine — SH125ADT 2026",
      "source": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535693-carter-vilebrequin-gauche/",
      "reference": "15426-K0R-V00",
      "note": "Catalogue SH125ADT 2026 ; pièce séparée, contrôle VIN. Prix pièce seule si disponible ; compatibilité 2027 non confirmée.",
      "offers": [
        "doc-6ad3b4709909c22044ba"
      ],
      "kind": "reference"
    },
    {
      "section": "transmission",
      "category": "courroie",
      "label": "Courroie OEM",
      "price": "47,28 €",
      "description": "Courroie OEM 2026",
      "source": "https://www.pieces-honda-moto.com/sh125ad-PEARL-COOL-WHITE-NHA16-2026/sh125adt/535690-cote-mene/",
      "reference": "23100-K0R-A01",
      "note": "Référence identique dans la fiche et le catalogue français 2026. ",
      "offers": [
        "doc-7547402eac16bf8a517d"
      ],
      "kind": "reference"
    },
    {
      "section": "huile",
      "category": "huile_moteur",
      "label": "Bidon 1 L (10W-30 MB)",
      "price": "15,80 €/L",
      "description": "Motul Scooter Power 4T SAE 10W-30 JASO MB",
      "source": "https://www.la-becanerie.com/huile-moteur-4t-motul-scooter-power-4t-10w30-mb-1l.html",
      "note": "Exemple de prix de conditionnement ; vérifier le manuel et les exigences API du millésime. Hors pose et port. Ne pas utiliser dans le pont par assimilation.",
      "offers": [
        "doc-cc7b774f2ae19e4b738d"
      ],
      "kind": "reference"
    },
    {
      "section": "frein-liquide",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    }
  ],
  "yamaha-xmax-125-2026": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "54–64 €",
      "description": "120/70-15",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-261e63fcbd39753aea44",
        "doc-35e8f2f7862febdf8a3e"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "65–73 €",
      "description": "140/70-14",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs.",
      "offers": [
        "doc-4d40c020f7fccd2ee60f",
        "doc-3668fb80eb1c63b2dbe3"
      ],
      "kind": "dimension"
    },
    {
      "section": "batterie",
      "category": "batterie",
      "label": "Batteries (2021–2025)",
      "price": "66,50–89,90 €",
      "description": "Batterie — YP125RA BXM1 2025",
      "source": "https://oem-bike-parts.com/en/parts/yamaha/motor-robogo/125cc-349cc/yp-125-x-max-125/xmax-125-yp125ra-bxm1-2025/electrical-1",
      "note": "Relevé historique V24, hors pose. relevé catalogue ; vérifier millésime et VIN Prix pièce seule si disponible ; compatibilité 2027 non confirmée. · Yuasa YTZ7V 89,90 € ; compatibilité catalogue 2021–2025 ; alternative BS 66,50 € TTC ; vérifier 2027. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-d5ea506fadfb7e5c5c40",
        "doc-5c8aef446bf353d6e305"
      ],
      "kind": "reference",
      "reference": "2DP-H2100-00"
    },
    {
      "section": "transmission",
      "category": "galets",
      "label": "Galets (jeu de 6, 2025)",
      "price": "26,82 € / 6",
      "description": "Galet OEM SEL51 2025, six nécessaires",
      "source": "https://www.team-menduni.com/consommables-d-origine-yamaha-et-produits-yamalube/galet-variateur-b9ye76320000-yamaha",
      "note": "Relevé historique V24, hors pose. relevé catalogue ; vérifier millésime et VIN France, 6 × 4,47 € promotion ; prix relevé le 30/11/2026, compatibilité selon statut existant. Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-bfb1369aabd689e7e22d"
      ],
      "kind": "reference",
      "reference": "B9YE76320000"
    },
    {
      "section": "huile",
      "category": "filtre_huile_crepine",
      "label": "Crépine (Tech MAX 2025)",
      "price": "17 €",
      "description": "Filtre huile XMAX Tech MAX 2025 uniquement",
      "source": "https://www.pieces-yam.com/yamaha-moto/125-SCOOTER/2025/XMAX/YP125R-DA/POMPE-A-HUILE/2025_82629-82629/08/0/88367",
      "note": "Relevé historique V24, hors pose. Finition standard et 2026 à confirmer Vérifier la référence, la variante et le millésime 2026 avant commande.",
      "offers": [
        "doc-ad5de1d1b1095b634cbc"
      ],
      "kind": "reference",
      "reference": "54PE34110000"
    },
    {
      "section": "frein-liquide",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    }
  ],
  "honda-adv125-2027": [
    {
      "section": "pneus",
      "category": "pneu_av",
      "label": "AV",
      "price": "44–61 €",
      "description": "110/80-14",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs. Ne pas assimiler à la monte Pirelli Tourance annoncée pour le modèle.",
      "offers": [
        "doc-3477e2d3bb9d08a40f29",
        "doc-381338d88ccc6ce18eea",
        "doc-d76cb5158a234cfa2824",
        "doc-7aaf383d41a0175e67b7"
      ],
      "kind": "dimension"
    },
    {
      "section": "pneus",
      "category": "pneu_ar",
      "label": "AR",
      "price": "51–60 €",
      "description": "130/70-13",
      "source": "https://www.dafy-moto.com/pneu-city-grip-2-michelin.html",
      "note": "Repères de prix par dimension, hors montage ; indices, construction et homologation exacte à vérifier avant commande. Relevés historiques V24, non exhaustifs. Ne pas assimiler à la monte Pirelli Tourance annoncée pour le modèle.",
      "offers": [
        "doc-363d4b53e95bc91a07d7",
        "doc-e6386cae947b6627dd84",
        "doc-a3237dae343ffcd78e8b"
      ],
      "kind": "dimension"
    }
  ],
  "honda-forza-350-2026": [
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    },
    {
      "section": "refroidissement",
      "category": "liquide_refroidissement",
      "label": "Bidon 1 L (catalogue)",
      "price": "7,90–13,49 €",
      "description": "Catalogue Forza 350 2021–2026 ; produits universels, technologies distinctes",
      "source": "https://www.tech2roo.com/parts/pieces-scooter/honda/forza-350/3051-liquide-de-refroidissement",
      "note": "Prix du produit hors pose. Contrôler la technologie et l’agrément Honda ; ne pas mélanger des fluides non compatibles. Motul en rupture dans la page consultée.",
      "offers": [
        "doc-aad471b3bdf18ae12f6b",
        "doc-9f64777c7045d7f26655",
        "doc-daff05681b19c4ea03fc"
      ],
      "kind": "reference"
    },
    {
      "section": "freinage",
      "category": "frein_ar",
      "label": "AR (jeu OEM)",
      "price": "34,08–42,00 €",
      "description": "Honda 06435-K40-F11 ; Forza 350 2026 explicitement listé",
      "source": "https://www.hondastore.fr/entretien/forza-350-2026/",
      "reference": "06435-K40-F11",
      "note": "Jeu arrière, hors montage ; compatibilité finale par VIN ; prix relevés sur deux catalogues.",
      "offers": [
        "doc-7c17780bdde15a3509ad",
        "doc-7deb8cf42a07767f7f27"
      ],
      "kind": "reference"
    }
  ],
  "honda-adv350-2026": [
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    },
    {
      "section": "refroidissement",
      "category": "liquide_refroidissement",
      "label": "Bidon 1 L (TVA 20 %)",
      "price": "9,82–13,42 € TTC*",
      "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés",
      "source": "https://www.xadvshop.com/fr/moteur-vidange-x-adv-2017-2020/818-liquide-de-refroidissement-motul-motocool-x-adv.html",
      "note": "*TTC calculé sur prix promotionnels 8,18 et 11,18 € HT avec TVA France 20 %. Pas de prix TTC directement affiché. Boutique annonce ADV350 toutes années mais liste détaillée ADV350 jusqu’à 2024 : 2026 à confirmer ; X-ADV 2026 listé. Vérifier agrément et technologie ; ne pas mélanger.",
      "offers": [
        "doc-39d9ee9230c08a8bfdeb",
        "doc-e76a347bf90a4bf38981"
      ],
      "kind": "reference"
    }
  ],
  "honda-forza-750-2026": [
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    },
    {
      "section": "refroidissement",
      "category": "liquide_refroidissement",
      "label": "Bidon 1 L (TVA 20 %)",
      "price": "6,90 € TTC*",
      "description": "Dafy LR-35 1 L proposé pour Forza 750",
      "source": "https://www.forza750shop.com/fr/vidange/94-liquide-de-refroidissement-dafy-608004399901-dbi-lr-35-1l.html",
      "note": "*TTC calculé avec TVA 20 % à partir du prix affiché 5,75 € HT. Contrôler les exigences Honda, hors pose et port.",
      "offers": [
        "doc-8b8be89370c07899823e"
      ],
      "kind": "reference"
    }
  ],
  "honda-x-adv-750-2026": [
    {
      "section": "freinage",
      "category": "liquide_frein",
      "label": "DOT 4 (500 ml)",
      "price": "9,80 €",
      "description": "Ipone Brake DOT 4, flacon de 500 ml",
      "source": "https://www.speedway.fr/34595-liquide-de-frein-ipone-brake-dot-4-500ml.html",
      "note": "Prix TTC du flacon, pas le prix de la purge. Spécification DOT 4 documentée dans les sources de la fiche ou du millésime précédent ; vérifier le carnet exact.",
      "offers": [
        "doc-9ab62d5492737b800691"
      ],
      "kind": "reference"
    },
    {
      "section": "refroidissement",
      "category": "liquide_refroidissement",
      "label": "Bidon 1 L (TVA 20 %)",
      "price": "9,82–13,42 € TTC*",
      "description": "Motul Motocool Expert et -35 ; conversion des tarifs HT affichés",
      "source": "https://www.xadvshop.com/fr/moteur-vidange-x-adv-2017-2020/818-liquide-de-refroidissement-motul-motocool-x-adv.html",
      "note": "*TTC calculé sur prix promotionnels 8,18 et 11,18 € HT avec TVA France 20 %. Pas de prix TTC directement affiché. Boutique annonce ADV350 toutes années mais liste détaillée ADV350 jusqu’à 2024 : 2026 à confirmer ; X-ADV 2026 listé. Vérifier agrément et technologie ; ne pas mélanger.",
      "offers": [
        "doc-39d9ee9230c08a8bfdeb",
        "doc-e76a347bf90a4bf38981"
      ],
      "kind": "reference"
    }
  ]
};
export function scooterDocumentaryPrices(modelId: string, sectionId: string): DocumentaryPrice[] {
  return Object.prototype.hasOwnProperty.call(DATA, modelId) ? DATA[modelId].filter(x => x.section === sectionId).map(x => ({...x, offers:x.offers.flatMap(id => offresDocumentaires[id] ? [{...offresDocumentaires[id]}] : [])})) : [];
}

const EXTRA_SECTIONS = {
  "honda-pcx-125-2026": [
    {
      "id": "batterie",
      "title": "Batterie",
      "summary": "Références et tarifs documentaires · vérifier dimensions et polarité",
      "rows": []
    }
  ],
  "honda-forza-125-2026": [
    {
      "id": "batterie",
      "title": "Batterie",
      "summary": "Références et tarifs documentaires · vérifier dimensions et polarité",
      "rows": []
    }
  ],
  "yamaha-nmax-125-2026": [
    {
      "id": "batterie",
      "title": "Batterie",
      "summary": "Références et tarifs documentaires · vérifier dimensions et polarité",
      "rows": []
    },
    {
      "id": "frein-liquide",
      "title": "Liquide de frein",
      "summary": "DOT 4 selon documentation antérieure · prix du flacon",
      "rows": []
    }
  ],
  "yamaha-xmax-125-2026": [
    {
      "id": "batterie",
      "title": "Batterie",
      "summary": "Références et tarifs documentaires · vérifier dimensions et polarité",
      "rows": []
    },
    {
      "id": "frein-liquide",
      "title": "Liquide de frein",
      "summary": "DOT 4 selon documentation antérieure · prix du flacon",
      "rows": []
    }
  ],
  "piaggio-medley-125-2026": [
    {
      "id": "batterie",
      "title": "Batterie",
      "summary": "Références et tarifs documentaires · vérifier dimensions et polarité",
      "rows": []
    },
    {
      "id": "frein-liquide",
      "title": "Liquide de frein",
      "summary": "DOT 4 selon documentation antérieure · prix du flacon",
      "rows": []
    }
  ]
};
export function scooterDocumentaryExtraSections(modelId: string): import("@/lib/motorcycle-sheet-v2").MotorcycleMaintenanceDetail[] {
  return Object.prototype.hasOwnProperty.call(EXTRA_SECTIONS, modelId) ? EXTRA_SECTIONS[modelId as keyof typeof EXTRA_SECTIONS] : [];
}
