
"use client";

import { useState } from "react";
import modelData from "@/data/consommables-scooters-2027/modeles.json";
import { scooterCrosslink } from "@/lib/scooter-crosslinks";

type MotorcycleOption = {
  id: string;
  name: string;
  brand: string;
};

type Props = {
  categories: string[];
  motorcycles: MotorcycleOption[];
  initialCategory: string;
  initialBrand: string;
  initialMoto: string;
};

const brandLabels: Record<string, string> = {
  cfmoto: "CFMOTO",
  kove: "Kove",
  voge: "Voge",
  zontes: "Zontes",
  honda: "Honda", yamaha: "Yamaha", piaggio: "Piaggio", aprilia: "Aprilia", qjmotor: "QJMotor", sym: "SYM", kymco: "Kymco", tvs: "TVS", orcal: "Orcal", suzuki: "Suzuki",
};

export default function PreviewFilters({
  categories,
  motorcycles,
  initialCategory,
  initialBrand,
  initialMoto,
}: Props) {
  const [brand, setBrand] = useState(initialBrand);
  const [moto, setMoto] = useState(initialMoto);

  const brands = [...new Set(motorcycles.map(m => m.brand))].sort();

  const models = motorcycles
    .filter(m => !brand || m.brand === brand)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));

  const selectedName = Object.entries(modelData).find(([, id]) => id === initialMoto)?.[0];
  const localFiche = selectedName ? scooterCrosslink(selectedName, "preview") : undefined;
  return (
    <>
    <form
      method="GET"
      className="mb-4 grid grid-cols-2 items-end gap-2 rounded-xl border border-zinc-200 bg-white p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:gap-3"
    >
      <label className="block min-w-0 text-xs font-medium">
        Marque
        <select
          name="brand"
          value={brand}
          onChange={e => {
            setBrand(e.target.value);
            setMoto("");
            const form = e.currentTarget.form;
            const modelSelect = form?.elements.namedItem("moto");
            const categorySelect = form?.elements.namedItem("category");
            if (modelSelect instanceof HTMLSelectElement) modelSelect.value = "";
            if (categorySelect instanceof HTMLSelectElement) categorySelect.value = "";
            // Changer de marque retire immediatement les resultats de l'ancien modele.
            form?.requestSubmit();
          }}
          className="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm"
        >
          <option value="">Toutes les marques</option>
          {brands.map(b => (
            <option key={b} value={b}>
              {brandLabels[b] || b.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-xs font-medium">
        Modèle
        <select
          name="moto"
          value={moto}
          onChange={e => {
            setMoto(e.target.value);
            const form = e.currentTarget.form;
            const categorySelect = form?.elements.namedItem("category");
            if (categorySelect instanceof HTMLSelectElement) categorySelect.value = "";
            // N'afficher les cartes qu'apres validation du modele selectionne.
            form?.requestSubmit();
          }}
          className="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm"
        >
          <option value="">Tous les modèles</option>
          {models.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-xs font-medium">
        Catégorie
        <select
          name="category"
          key={initialMoto}
          defaultValue={initialCategory}
          disabled={!moto}
          onChange={e => e.currentTarget.form?.requestSubmit()}
          className="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-400"
        >
          <option value="">{moto ? "Toutes les catégories" : "Choisir une moto d'abord"}</option>
          {[...new Set([...categories, ...(initialCategory ? [initialCategory] : [])])].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <div className="flex min-w-0 items-end justify-end gap-2">
        <button type="submit" className="sr-only focus:not-sr-only">Appliquer les filtres</button>
        <a
          href="?"
          className="flex min-h-11 items-center justify-center rounded-lg border border-zinc-200 px-3 text-sm font-semibold text-zinc-600 hover:bg-zinc-50"
        >
          Effacer
        </a>
      </div>
    </form>
    {localFiche?.href ? <div className="mb-4 text-sm"><a className="font-semibold text-orange-800 underline" href={localFiche.href}>Voir la fiche technique de {localFiche.name} (contrôle local) →</a><p className="text-xs text-zinc-600">Lien documentaire par famille de modèle, pas une preuve de compatibilité.</p></div> : null}
    </>
  );
}
