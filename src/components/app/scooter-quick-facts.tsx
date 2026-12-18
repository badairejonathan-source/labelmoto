import type { MotorcycleQuickFact } from '@/lib/motorcycle-sheet-v2';

/** Présentation commune scooter. Les valeurs et la provenance restent celles de la fiche. */
export function ScooterQuickFacts({ facts }: { facts: readonly MotorcycleQuickFact[] }) {
  return (
    <section id="v2-quickfacts-carousel" aria-labelledby="scooter-quickfacts-heading" className="mt-2 min-w-0 rounded-[24px] border border-zinc-200 bg-white shadow-sm">
      <div className="px-4 pb-2 pt-4 sm:px-5">
        <div className="text-[10px] font-black uppercase tracking-[0.16em] text-orange-700">En un coup d’œil</div>
        <h2 id="scooter-quickfacts-heading" className="mt-1 text-xl font-black uppercase leading-tight tracking-tight text-zinc-950">Les chiffres clés</h2>
      </div>
      <dl tabIndex={0} aria-labelledby="scooter-quickfacts-heading" className="flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto px-3 pb-3 [scrollbar-width:thin] [scrollbar-color:#f97316_#f4f4f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-600 md:grid md:grid-cols-3 md:gap-2 lg:grid-cols-6">
        {facts.map((item, index) => (
          <div key={`${item.label}-${index}`} className="w-[168px] min-w-0 flex-none snap-start rounded-xl border border-zinc-100 bg-zinc-50 p-3 md:w-auto">
            <dt className="break-words text-[10px] font-bold uppercase leading-snug tracking-wide text-zinc-600">{item.label}</dt>
            <dd className="mt-1 min-w-0 whitespace-normal break-words text-sm font-black leading-snug text-zinc-950 [overflow-wrap:anywhere] xl:text-base">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
