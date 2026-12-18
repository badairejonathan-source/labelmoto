import { materielReferences } from "@/lib/materiel-references-fabricants";
// Visuels génériques de matériel d’entretien. Aucune référence commerciale ou compatibilité implicite.
const items = [
  {
    "slug": "brosse-chaine",
    "title": "Brosse pour chaîne"
  },
  {
    "slug": "nettoyant-chaine",
    "title": "Nettoyant pour chaîne"
  },
  {
    "slug": "lubrifiant-chaine",
    "title": "Lubrifiant pour chaîne"
  },
  {
    "slug": "mesure-chaine",
    "title": "Règle de mesure"
  },
  {
    "slug": "bequille-arriere",
    "title": "Béquille arrière"
  },
  {
    "slug": "manometre",
    "title": "Manomètre"
  },
  {
    "slug": "jauge-pneus",
    "title": "Jauge de profondeur"
  },
  {
    "slug": "lampe-inspection",
    "title": "Lampe d’inspection"
  },
  {
    "slug": "chiffon-microfibre",
    "title": "Chiffon microfibre"
  },
  {
    "slug": "entonnoir",
    "title": "Entonnoir"
  },
  {
    "slug": "gants-nitrile",
    "title": "Gants de protection"
  }
];

export default function MaterielEntretienVisuels() {
  return (
    <section aria-labelledby="materiel-entretien-visuels" className="mt-10 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6">
      <h2 id="materiel-entretien-visuels" className="text-xl font-bold text-zinc-900">Matériel d’entretien</h2>
      <p className="mt-1 text-sm text-zinc-600">Illustrations génériques du matériel utile pour les contrôles courants. Aucun produit ou modèle précis n’est représenté.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map(item => (
          <figure key={item.slug} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
            <img src={`/images/materiel-entretien/${item.slug}.png`} alt={`${item.title} — visuel générique`} loading="lazy" className="h-32 w-full object-contain sm:h-40" />
            <figcaption className="mt-2 text-center text-sm font-medium text-zinc-800">{item.title}</figcaption>
            <div className="mt-3 flex flex-col gap-1.5" aria-label={`Références fabricants pour ${item.title}`}>
              {materielReferences[item.slug]?.map(ref => (
                <a key={ref.brand} href={ref.url} target="_blank" rel="noopener noreferrer external" className="rounded-lg border border-orange-200 bg-white px-2 py-2 text-center text-xs leading-snug text-orange-700 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500">
                  {ref.brand} · {ref.name}
                </a>
              ))}
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
