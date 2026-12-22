export type BudgetPresentation = { basis:string; limit:string; next?:string; partial?:boolean; unavailable?:boolean; breakdown?:{label:string;value:string}[] };
export const SCOOTER_BUDGET_PRESENTATION: Record<string,BudgetPresentation> = {
  "qjmotor-fort-n": {
    "basis": "Nous avons retenu une estimation prudente de 15 interventions jusqu’à 30 000 km, dont trois remplacements de courroie provisionnés.",
    "limit": "Le programme français et le détail des opérations restent à confirmer. Les trois courroies ne sont pas des remplacements obligatoires établis. Demande un devis écrit et évite de payer deux fois une même vidange.",
    "breakdown": [
      {
        "label": "Total estimé des 15 interventions",
        "value": "1 730 €"
      },
      {
        "label": "Courroies incluses dans cette estimation",
        "value": "3, à confirmer"
      }
    ],
    "next": "À 33 000 km, notre estimation ajoute 75 €, soit 1 805 € au total. Ce passage reste à confirmer."
  },
  "qjmotor-atr": {
    "basis": "Nous avons retenu une estimation prudente de 15 interventions jusqu’à 30 000 km, dont trois remplacements de courroie provisionnés.",
    "limit": "Le programme français et le détail des opérations restent à confirmer. Les trois courroies ne sont pas des remplacements obligatoires établis. Demande un devis écrit et évite de payer deux fois une même vidange.",
    "breakdown": [
      {
        "label": "Total estimé des 15 interventions",
        "value": "1 730 €"
      },
      {
        "label": "Courroies incluses dans cette estimation",
        "value": "3, à confirmer"
      }
    ],
    "next": "À 33 000 km, notre estimation ajoute 75 €, soit 1 805 € au total. Ce passage reste à confirmer."
  },
  "voge-sr1": {
    "basis": "Le carnet français récent prévoit sept passages, avec première révision à 1 000 km puis un entretien tous les 5 000 km. Nous utilisons les forfaits d’un concessionnaire français.",
    "limit": "Vérifie que l’huile de pont et le contrôle des soupapes sont compris. Le supplément de 49 € est documenté à 20 000 km ; nous l’avons aussi prévu à 10 000 et 30 000 km.",
    "breakdown": [
      {
        "label": "Forfaits atelier",
        "value": "1 503 €"
      },
      {
        "label": "Provision contrôle des soupapes",
        "value": "147 €"
      },
      {
        "label": "Total",
        "value": "1 650 €"
      }
    ]
  },
  "voge-sr16": {
    "basis": "Le carnet français récent prévoit sept passages, avec première révision à 1 000 km puis un entretien tous les 5 000 km. Nous utilisons les forfaits d’un concessionnaire français.",
    "limit": "Vérifie que l’huile de pont et le contrôle des soupapes sont compris. Le supplément de 49 € est documenté à 20 000 km ; nous l’avons aussi prévu à 10 000 et 30 000 km.",
    "breakdown": [
      {
        "label": "Forfaits atelier",
        "value": "1 503 €"
      },
      {
        "label": "Provision contrôle des soupapes",
        "value": "147 €"
      },
      {
        "label": "Total",
        "value": "1 650 €"
      }
    ]
  },
  "voge-sr1-adv": {
    "basis": "Le carnet français récent prévoit sept passages, avec première révision à 1 000 km puis un entretien tous les 5 000 km. Nous utilisons les forfaits d’un concessionnaire français.",
    "limit": "Vérifie que l’huile de pont et le contrôle des soupapes sont compris. Le supplément de 49 € est documenté à 20 000 km ; nous l’avons aussi prévu à 10 000 et 30 000 km.",
    "breakdown": [
      {
        "label": "Forfaits atelier",
        "value": "1 503 €"
      },
      {
        "label": "Provision contrôle des soupapes",
        "value": "147 €"
      },
      {
        "label": "Total",
        "value": "1 650 €"
      }
    ]
  },
  "orcal-vorei": {
    "basis": "Les forfaits d’un atelier français sur un rythme de 5 000 km servent de base. Une provision couvre trois contrôles de soupapes.",
    "limit": "Le carnet historique ne suit pas exactement ce rythme. Confirme les intervalles et les suppléments pour la version Euro 5+ avant de comparer les budgets.",
    "breakdown": [
      {
        "label": "Forfaits",
        "value": "1 503 €"
      },
      {
        "label": "Provision soupapes",
        "value": "147 €"
      }
    ]
  },
  "orcal-arios": {
    "basis": "Les forfaits d’un atelier français sur un rythme de 5 000 km servent de base. Une provision couvre trois contrôles de soupapes.",
    "limit": "Le carnet historique ne suit pas exactement ce rythme. Confirme les intervalles et les suppléments pour la version Euro 5+ avant de comparer les budgets.",
    "breakdown": [
      {
        "label": "Forfaits",
        "value": "1 503 €"
      },
      {
        "label": "Provision soupapes",
        "value": "147 €"
      }
    ]
  },
  "aprilia-sr-gt": {
    "basis": "Les quatre forfaits de base proviennent d’un atelier et du programme de l’ancienne génération Euro 5.",
    "limit": "Les soupapes, le pont et le refroidissement peuvent nécessiter des suppléments. Demande les tarifs de la génération 2027. Les trois vidanges supplémentaires constituent un entretien renforcé, pas une obligation établie.",
    "partial": true,
    "breakdown": [
      {
        "label": "Forfaits de base",
        "value": "642 €"
      },
      {
        "label": "Provision supplémentaire",
        "value": "250 €"
      },
      {
        "label": "Estimation avec provision",
        "value": "892 €"
      },
      {
        "label": "Avec trois vidanges supplémentaires",
        "value": "1 117 €"
      }
    ]
  },
  "honda-sh-mode": {
    "basis": "Six passages chiffrés à partir d’une grille de révisions Honda SH125, avec une hypothèse d’entretien tous les 6 000 km.",
    "limit": "Ce n’est pas un forfait spécifique au SH Mode 2027. Vérifie la courroie à 24 000 km, les soupapes et les fluides dans son carnet."
  },
  "piaggio-liberty": {
    "basis": "Quatre passages issus de l’ancien programme Liberty et de forfaits multimarques. La transmission est comprise dans les montants.",
    "limit": "Vérifie la périodicité de la courroie du moteur Euro 5+ et les vidanges annuelles. Aucun devis spécifique à cette génération n’a été obtenu."
  },
  "qjmotor-ltr": {
    "basis": "Sept passages estimés à partir du carnet espagnol Euro 5, avec vidange tous les 5 000 km et transmission à 20 000 km.",
    "limit": "Confirme le programme applicable en France et la disponibilité du millésime vendu."
  },
  "sym-jet-x": {
    "basis": "Ce budget repose sur le carnet espagnol du Jet X 125 : une première révision à 1 000 km, puis une tous les 3 000 km à partir de 3 000 km. Le carnet de la version française Euro 5+ reste à confirmer.",
    "limit": "Le carnet espagnol prévoit le remplacement de la courroie et des galets à 12 000 km. À 24 000 km, demande aussi le prix de la demi-poulie et de son canon, non chiffrés ici. Suis les échéances du carnet de ton scooter.",
    "next": "À 33 000 km, 75 € supplémentaires sont estimés, soit 1 650 € au total."
  },
  "tvs-jupiter": {
    "basis": "Six passages à partir du carnet indien, associés à des tarifs multimarques français.",
    "limit": "La gratuité de certaines interventions en Inde n’est pas transposée. Demande le calendrier et le prix des pièces au réseau français."
  },
  "tvs-ntorq": {
    "basis": "Onze passages estimés à partir du programme indien, avec entretien tous les 3 000 km et transmission à 24 000 km dans le manuel historique.",
    "limit": "Confirme la périodicité et les tarifs du réseau français. Le prix des pièces TVS reste estimé."
  },
  "yamaha-rayzr": {
    "basis": "Six forfaits issus d’une grille tarifaire Yamaha 2024.",
    "limit": "Vérifie le forfait applicable au RayZR de ton millésime et les opérations non comprises. Ce n’est pas une moyenne nationale."
  },
  "zontes-125-x": {
    "basis": "Le manuel de septembre 2026 sert de base : première révision à 1 000 km, passages tous les 6 000 km et courroie à 20 000 km. Les prix de main-d’œuvre sont estimés.",
    "limit": "Vérifie les contrôles de soupapes, l’huile de pont et les pièces supplémentaires à 30 000 km. Les montants ne constituent pas un devis."
  },
  "sym-adx": {
    "basis": "Le manuel espagnol donne des intervalles d’entretien, mais nous ne disposons pas d’un calendrier français chiffré complet.",
    "limit": "Demande un devis couvrant les vidanges, la courroie, les galets et les soupapes.",
    "unavailable": true
  },
  "kymco-sky-town": {
    "basis": "Les programmes européens divergent. Nous avons retiré l’ancien montant car ses interventions ne pouvaient pas être reconstituées.",
    "limit": "Demande le carnet du Sky Town CBS vendu en France et les tarifs à chaque échéance.",
    "unavailable": true
  },
  "kymco-downtown-gt": {
    "basis": "Les tarifs des anciens Downtown ne permettent pas de chiffrer le nouveau GT.",
    "limit": "Demande le carnet SK25HA et le coût de la révision de transmission.",
    "unavailable": true
  },
  "suzuki-burgman-street": {
    "basis": "Le moteur 2027 évolue ; le calendrier complet de cette version n’est pas encore établi.",
    "limit": "Ne reprends pas automatiquement le programme de l’ancien Street EX. Attends le carnet du nouveau modèle.",
    "unavailable": true
  }
};
