
"use client";

import { useState } from "react";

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

  return (
    <form
      method="GET"
      className="mb-8 flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow-sm md:p-5"
    >
      <p className="w-full text-sm font-semibold text-zinc-800">
        Choisissez d’abord votre moto, puis affinez les résultats.
      </p>
      <label className="block min-w-28 flex-1 basis-32 text-sm font-medium">
        Marque de la moto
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
          className="mt-2 w-full min-w-0 rounded-lg border border-zinc-300 p-3 sm:px-2"
        >
          <option value="">Toutes les marques</option>
          {brands.map(b => (
            <option key={b} value={b}>
              {brandLabels[b] || b.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-28 flex-1 basis-32 text-sm font-medium">
        Modèle de moto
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
          className="mt-2 w-full min-w-0 rounded-lg border border-zinc-300 p-3 sm:px-2"
        >
          <option value="">Tous les modèles</option>
          {models.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </label>
      <label className="block min-w-28 flex-1 basis-32 text-sm font-medium">
        Catégorie
        <select
          name="category"
          key={initialMoto}
          defaultValue={initialCategory}
          disabled={!moto}
          className="mt-2 w-full min-w-0 rounded-lg border border-zinc-300 p-3 sm:px-2 disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-400"
        >
          <option value="">{moto ? "Toutes les catégories" : "Choisir une moto d'abord"}</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <div className="flex shrink-0 items-end gap-2">
        <button
          type="submit"
          className="min-h-11 flex-1 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700 sm:px-3 sm:text-sm"
        >
          Rechercher
        </button>
        <a
          href="?"
          className="flex min-h-11 items-center rounded-lg border border-zinc-200 px-3 text-sm font-semibold text-zinc-600 hover:bg-zinc-50 sm:px-2"
        >
          Effacer
        </a>
      </div>
    </form>
  );
}
