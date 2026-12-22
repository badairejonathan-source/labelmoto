// V33 — dossiers documentaires préparés, NON publiés. Le statut réel dépend de Firestore.
import { pcx125DisplayData } from './motorcycle-sheets-v2/honda-pcx-125-2026-preview';
import { forza125DisplayData } from './motorcycle-sheets-v2/honda-forza-125-2026-preview';
import { nmax125DisplayData } from './motorcycle-sheets-v2/yamaha-nmax-125-2026-preview';
import { xmax125DisplayData } from './motorcycle-sheets-v2/yamaha-xmax-125-2026-preview';
import { medley125DisplayData } from './motorcycle-sheets-v2/piaggio-medley-125-2026-preview';

const records: Record<string, Record<string, unknown>> = {
  "honda-adv125-2027": {
    "id": "honda-adv125-2027",
    "slug": "honda-adv125-2027",
    "brand": "Honda",
    "model": "ADV125",
    "display_title": "Honda ADV125",
    "year_range": "2027",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide",
      "power": "9,2 kW (12,5 ch) à 8 750 tr/min",
      "torque": "11,7 Nm à 6 500 tr/min",
      "fuel_system": "Injection électronique PGM-FI"
    },
    "imageUrl": "/scooter-fiches-v31/honda-adv125-2027/poster.webp",
    "seo": {
      "meta_title": "Honda ADV125 : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Honda ADV125. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "honda-sh125i-2026": {
    "id": "honda-sh125i-2026",
    "slug": "honda-sh125i-2026",
    "brand": "Honda",
    "model": "SH125i",
    "display_title": "Honda SH125i",
    "year_range": "2026",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre eSP+ 4 temps, 4 soupapes, refroidissement liquide",
      "power": "9,6 kW (13,1 ch) à 8 250 tr/min",
      "torque": "12 Nm à 6 500 tr/min",
      "fuel_system": "Injection électronique PGM-FI"
    },
    "imageUrl": "/scooter-fiches-v31/honda-sh125i-2026/poster.webp",
    "seo": {
      "meta_title": "Honda SH125i : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Honda SH125i. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "aprilia-sr-gt": {
    "id": "aprilia-sr-gt",
    "slug": "aprilia-sr-gt",
    "brand": "Aprilia",
    "model": "SR GT",
    "display_title": "Aprilia SR GT",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre i-get 4 temps, 4 soupapes, refroidissement liquide — génération Euro 5+",
      "power": "11 kW (≈ 15 ch) à 9 000 tr/min — annoncé 2027",
      "torque": "12 Nm à 6 750 tr/min",
      "cycle_parts": {
        "front_tire": "110/80-14 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/aprilia-sr-gt/poster.webp",
    "seo": {
      "meta_title": "Aprilia SR GT : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Aprilia SR GT. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "honda-sh-mode": {
    "id": "honda-sh-mode",
    "slug": "honda-sh-mode",
    "brand": "Honda",
    "model": "SH Mode",
    "display_title": "Honda SH Mode",
    "year_range": "2027",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, SACT, refroidissement liquide",
      "power": "8,7 kW (11,8 ch) à 8 500 tr/min",
      "torque": "12 Nm à 5 000 tr/min",
      "fuel_system": "Injection PGM-FI",
      "cycle_parts": {
        "front_tire": "80/90-16 M/C 43P (Honda France 2027)",
        "rear_tire": "100/90-14 M/C 57P (Honda France 2027)",
        "front_brake": "Disque 220 mm",
        "rear_brake": "Tambour 130 mm"
      }
    },
    "imageUrl": "/scooter-fiches-v31/honda-sh-mode/poster.webp",
    "seo": {
      "meta_title": "Honda SH Mode : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Honda SH Mode. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "kymco-downtown-gt": {
    "id": "kymco-downtown-gt",
    "slug": "kymco-downtown-gt",
    "brand": "Kymco",
    "model": "Downtown GT",
    "display_title": "Kymco Downtown GT",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "12,9 ch",
      "cycle_parts": {
        "front_tire": "120/70-15 (documentaire)",
        "rear_tire": "140/70-14 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/kymco-downtown-gt/poster.webp",
    "seo": {
      "meta_title": "Kymco Downtown GT : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Kymco Downtown GT. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "kymco-sky-town": {
    "id": "kymco-sky-town",
    "slug": "kymco-sky-town",
    "brand": "Kymco",
    "model": "Sky Town",
    "display_title": "Kymco Sky Town",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement par air",
      "power": "11 ch",
      "cycle_parts": {
        "front_tire": "110/70-14 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/kymco-sky-town/poster.webp",
    "seo": {
      "meta_title": "Kymco Sky Town : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Kymco Sky Town. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "orcal-arios": {
    "id": "orcal-arios",
    "slug": "orcal-arios",
    "brand": "Orcal",
    "model": "Arios+",
    "display_title": "Orcal Arios+",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, refroidissement liquide",
      "power": "14,6 ch",
      "cycle_parts": {
        "front_tire": "Non confirmé : 110/80-14 (manuel) ou 100/80-14 (site France)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/orcal-arios/poster.webp",
    "seo": {
      "meta_title": "Orcal Arios+ : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Orcal Arios+. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "orcal-vorei": {
    "id": "orcal-vorei",
    "slug": "orcal-vorei",
    "brand": "Orcal",
    "model": "Vorei",
    "display_title": "Orcal Vorei",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "≈14,5 ch (10,7 kW)",
      "cycle_parts": {
        "front_tire": "100/80-14 (documentaire)",
        "rear_tire": "120/70-14 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/orcal-vorei/poster.webp",
    "seo": {
      "meta_title": "Orcal Vorei : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Orcal Vorei. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "piaggio-liberty": {
    "id": "piaggio-liberty",
    "slug": "piaggio-liberty",
    "brand": "Piaggio",
    "model": "Liberty",
    "display_title": "Piaggio Liberty",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre i-get 4 temps, 3 soupapes, refroidissement par air",
      "power": "10,9 ch",
      "cycle_parts": {
        "front_tire": "90/80-16 51J TL (Piaggio Europe E5+)",
        "rear_tire": "100/80-14 54J TL (Piaggio Europe E5+)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/piaggio-liberty/poster.webp",
    "seo": {
      "meta_title": "Piaggio Liberty : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Piaggio Liberty. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "qjmotor-atr": {
    "id": "qjmotor-atr",
    "slug": "qjmotor-atr",
    "brand": "QJ Motor",
    "model": "ATR",
    "display_title": "QJMotor ATR",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, refroidissement liquide",
      "power": "10,8 kW (14,7 ch) à 8 750 tr/min — Euro 5+",
      "torque": "12 Nm à 8 250 tr/min",
      "fuel_system": "Injection",
      "cycle_parts": {
        "front_tire": "110/80-14 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/qjmotor-atr/poster.webp",
    "seo": {
      "meta_title": "QJMotor ATR : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le QJMotor ATR. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "qjmotor-fort-n": {
    "id": "qjmotor-fort-n",
    "slug": "qjmotor-fort-n",
    "brand": "QJ Motor",
    "model": "Fort N",
    "display_title": "QJMotor Fort N",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 124.9,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, simple ACT, refroidissement liquide",
      "power": "14,7 ch à 8 500 tr/min",
      "torque": "12 Nm à 8 250 tr/min",
      "fuel_system": "Injection Bosch",
      "cycle_parts": {
        "front_tire": "120/70-15",
        "rear_tire": "140/70-14"
      }
    },
    "imageUrl": "/scooter-fiches-v31/qjmotor-fort-n/poster.webp",
    "seo": {
      "meta_title": "QJMotor Fort N : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le QJMotor Fort N. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "qjmotor-ltr": {
    "id": "qjmotor-ltr",
    "slug": "qjmotor-ltr",
    "brand": "QJ Motor",
    "model": "LTR",
    "display_title": "QJMotor LTR",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, refroidissement liquide",
      "power": "10,8 kW (14,7 ch) à 8 750 tr/min — Euro 5",
      "torque": "12 Nm à 8 250 tr/min",
      "fuel_system": "Injection",
      "cycle_parts": {
        "front_tire": "100/90-12 (documentaire)",
        "rear_tire": "110/90-12 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/qjmotor-ltr/poster.webp",
    "seo": {
      "meta_title": "QJMotor LTR : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le QJMotor LTR. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "suzuki-burgman-street": {
    "id": "suzuki-burgman-street",
    "slug": "suzuki-burgman-street",
    "brand": "Suzuki",
    "model": "Burgman Street",
    "display_title": "Suzuki Burgman Street",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, simple ACT, refroidissement par air",
      "power": "8,4 ch (communiqué France 2027)",
      "cycle_parts": {
        "front_tire": "90/90-12 (documentaire)",
        "rear_tire": "100/80-12 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/suzuki-burgman-street/poster.webp",
    "seo": {
      "meta_title": "Suzuki Burgman Street : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Suzuki Burgman Street. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "sym-adx": {
    "id": "sym-adx",
    "slug": "sym-adx",
    "brand": "SYM",
    "model": "ADX",
    "display_title": "SYM ADX",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "12,2 ch",
      "cycle_parts": {
        "front_tire": "120/70-13 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/sym-adx/poster.webp",
    "seo": {
      "meta_title": "SYM ADX : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le SYM ADX. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "sym-jet-x": {
    "id": "sym-jet-x",
    "slug": "sym-jet-x",
    "brand": "SYM",
    "model": "Jet X",
    "display_title": "SYM Jet X",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "12,6 ch",
      "cycle_parts": {
        "front_tire": "100/90-14 (documentaire)",
        "rear_tire": "110/80-14 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/sym-jet-x/poster.webp",
    "seo": {
      "meta_title": "SYM Jet X : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le SYM Jet X. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "tvs-jupiter": {
    "id": "tvs-jupiter",
    "slug": "tvs-jupiter",
    "brand": "TVS",
    "model": "Jupiter",
    "display_title": "TVS Jupiter",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 124.8,
      "engine_type": "Monocylindre 4 temps, refroidissement par air",
      "power": "8 ch à 6 500 tr/min",
      "torque": "10,5 Nm à 4 500 tr/min",
      "cycle_parts": {
        "front_tire": "90/90-12 (documentaire)",
        "rear_tire": "90/90-12 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/tvs-jupiter/poster.webp",
    "seo": {
      "meta_title": "TVS Jupiter : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le TVS Jupiter. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "tvs-ntorq": {
    "id": "tvs-ntorq",
    "slug": "tvs-ntorq",
    "brand": "TVS",
    "model": "NTORQ",
    "display_title": "TVS NTORQ",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement par air — version documentée par TVS",
      "power": "9,4 ch",
      "cycle_parts": {
        "front_tire": "100/80-12 (documentaire)",
        "rear_tire": "110/80-12 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/tvs-ntorq/poster.webp",
    "seo": {
      "meta_title": "TVS NTORQ : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le TVS NTORQ. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "voge-sr1-adv": {
    "id": "voge-sr1-adv",
    "slug": "voge-sr1-adv",
    "brand": "VOGE",
    "model": "SR1 ADV",
    "display_title": "Voge SR1 ADV",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "11,5 ch à 8 500 tr/min (fiche France ; manuel 2025)",
      "torque": "11 Nm à 6 500 tr/min",
      "cycle_parts": {
        "front_tire": "110/80-14 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/voge-sr1-adv/poster.webp",
    "seo": {
      "meta_title": "Voge SR1 ADV : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Voge SR1 ADV. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "voge-sr1": {
    "id": "voge-sr1",
    "slug": "voge-sr1",
    "brand": "VOGE",
    "model": "SR1",
    "display_title": "Voge SR1",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 2 soupapes, simple ACT, refroidissement liquide",
      "power": "11,5 ch",
      "cycle_parts": {
        "front_tire": "110/70-14 (documentaire)",
        "rear_tire": "130/70-13 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/voge-sr1/poster.webp",
    "seo": {
      "meta_title": "Voge SR1 : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Voge SR1. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "voge-sr16": {
    "id": "voge-sr16",
    "slug": "voge-sr16",
    "brand": "VOGE",
    "model": "SR16",
    "display_title": "Voge SR16",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, refroidissement liquide",
      "power": "11,5 ch",
      "cycle_parts": {
        "front_tire": "Non confirmé : 100/80-16 (manuel) ou 110/80-16 (site France)",
        "rear_tire": "120/80-14 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/voge-sr16/poster.webp",
    "seo": {
      "meta_title": "Voge SR16 : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Voge SR16. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "yamaha-rayzr": {
    "id": "yamaha-rayzr",
    "slug": "yamaha-rayzr",
    "brand": "Yamaha",
    "model": "RayZR",
    "display_title": "Yamaha RayZR",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 2 soupapes, simple ACT, refroidissement par air",
      "power": "8,2 ch",
      "cycle_parts": {
        "front_tire": "90/90-12 (documentaire)",
        "rear_tire": "110/90-10 (documentaire)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/yamaha-rayzr/poster.webp",
    "seo": {
      "meta_title": "Yamaha RayZR : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Yamaha RayZR. Consultez les données disponibles et les informations restant à confirmer."
    }
  },
  "zontes-125-x": {
    "id": "zontes-125-x",
    "slug": "zontes-125-x",
    "brand": "ZONTES",
    "model": "125 X",
    "display_title": "Zontes 125 X",
    "year_range": "2027 (cible)",
    "category": "Scooter",
    "status": "draft",
    "service_guide_mode": "v2",
    "service_guide": {
      "layout_version": 2
    },
    "technical_sheet": {
      "displacement_cc": 125.0,
      "engine_type": "Monocylindre 4 temps, 4 soupapes, refroidissement liquide",
      "power": "15 ch",
      "cycle_parts": {
        "front_tire": "110/70-14 — construction et indices à confirmer",
        "rear_tire": "Non confirmé : 130/70-14 (France) ou 130/70-13 (autres marchés)"
      }
    },
    "imageUrl": "/scooter-fiches-v31/zontes-125-x/poster.webp",
    "seo": {
      "meta_title": "Zontes 125 X : fiche technique et entretien | LabelMoto",
      "meta_description": "Caractéristiques, entretien, consommables et conseils pour le Zontes 125 X. Consultez les données disponibles et les informations restant à confirmer."
    }
  }
};
// Les cinq modèles historiques du comparatif utilisent leurs données V2 existantes.
const legacyLocalDisplay = {
  "honda-pcx-125-2026": pcx125DisplayData,
  "honda-forza-125-2026": forza125DisplayData,
  "yamaha-nmax-125-2026": nmax125DisplayData,
  "yamaha-xmax-125-2026": xmax125DisplayData,
  "piaggio-medley-125-2026": medley125DisplayData,
};
export function getScooterLocalPrepublication(id: string) {
  if (process.env.NODE_ENV !== "development") return null;
  if (Object.prototype.hasOwnProperty.call(records,id)) return {...records[id], status: "published"};
  if (!Object.prototype.hasOwnProperty.call(legacyLocalDisplay,id)) return null;
  const data = legacyLocalDisplay[id as keyof typeof legacyLocalDisplay];
  return {
    id, slug: id, brand: data.brand, model: data.model,
    display_title: data.modelName, year_range: data.year, category: "Scooter",
    status: "published", // contrat de rendu local uniquement ; aucune publication Firestore
    service_guide_mode: "v2", service_guide: { layout_version: 2 },
    technical_sheet: {
      engine_type: data.engine.type, power: data.engine.power, torque: data.engine.torque,
      fuel_system: data.engine.alimentation,
      cycle_parts: {
        front_tire: data.cycleParts.frontTire, rear_tire: data.cycleParts.rearTire,
        front_brake: data.cycleParts.frontBrake, rear_brake: data.cycleParts.rearBrake
      }
    },
    imageUrl: `/scooter-fiches-v31/${id}/poster.webp`
  };
}
