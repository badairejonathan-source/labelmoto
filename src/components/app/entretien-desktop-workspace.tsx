'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import BrandLogo from '@/components/app/brand-logo';
import React, {
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  ChevronDown,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';

import LabelMotoLogo from '@/components/app/logo';
import UserMenu from '@/components/app/user-menu';
import EntretienRoadBackdrop from '@/components/app/entretien-road-backdrop';
import { LabelMotoRoadHeaderEntry } from '@/components/app/labelmoto-road-finishes';
import FicheClient from '@/components/app/fiche-client';

type SheetModel = {
  id: string;
  slug?: string;
  label: string;
  category?: string;
};

type BrandGroup = {
  name: string;
  models: SheetModel[];
};

type VehicleType = 'moto' | 'scooter';

function modelVehicleType(model: SheetModel): VehicleType {
  return /scooter/i.test(model.category || '') ? 'scooter' : 'moto';
}

type Props = {
  catalog: BrandGroup[];
  article: ReactNode;
  initialModel?: SheetModel & { brand: string };
  initialFiche?: any;
};

function normalizeSearch(
  value: string
) {
  return value
    .normalize('NFD')
    .replace(
      /[\u0300-\u036f]/g,
      ''
    )
    .toLowerCase();
}

export default function EntretienDesktopWorkspace({
  catalog,
  article,
  initialModel,
  initialFiche,
}: Props) {
  const router = useRouter();
  const selectedSheet = initialModel ?? null;
  const CatalogueHeading = selectedSheet ? 'h2' : 'h1';
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const scrollToRestore = useRef<number | null>(null);
  const storageKey = 'labelmoto:entretien-desktop:v2:' + (selectedSheet?.id || 'catalogue');

  const [
    query,
    setQuery,
  ] =
    useState('');

  const [vehicleFilters, setVehicleFilters] = useState<Record<string, VehicleType>>(() => initialModel ? { [initialModel.brand]: modelVehicleType(initialModel) } : {});

  const [
    openedBrand,
    setOpenedBrand,
  ] =
    useState<string | null>(
      initialModel?.brand ?? null
    );

  const filteredCatalog =
    useMemo(
      () => {
        const normalizedQuery =
          normalizeSearch(
            query.trim()
          );

        if (!normalizedQuery) {
          return catalog;
        }

        return catalog
          .map(
            group => {
              const brandMatches =
                normalizeSearch(
                  group.name
                ).includes(
                  normalizedQuery
                );

              const models =
                brandMatches
                  ? group.models
                  : group.models.filter(
                      model =>
                        normalizeSearch(
                          model.label
                        ).includes(
                          normalizedQuery
                        )
                    );

              return {
                ...group,
                models,
              };
            }
          )
          .filter(
            group =>
              group.models.length >
              0
          );
      },
      [
        catalog,
        query,
      ]
    );

  useEffect(
    () => {
      if (
        query.trim() &&
        filteredCatalog.length ===
          1
      ) {
        setOpenedBrand(
          filteredCatalog[0].name
        );
      }
    },
    [
      query,
      filteredCatalog,
    ]
  );

  const totalModels =
    catalog.reduce(
      (
        total,
        group
      ) =>
        total +
        group.models.length,
      0
    );

  // Restore the search and sidebar scroll only for the same catalogue selection.
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        const state = JSON.parse(saved) as { query?: string; openedBrand?: string; scrollTop?: number };
        setQuery(typeof state.query === 'string' ? state.query : '');
        if (typeof state.openedBrand === 'string') setOpenedBrand(state.openedBrand);
        if (typeof state.scrollTop === 'number' && Number.isFinite(state.scrollTop)) {
          scrollToRestore.current = Math.max(0, state.scrollTop);
        }
      }
    } catch {
      // Storage is optional; navigation still uses normal links.
    }
  }, [storageKey]);

  useEffect(() => {
    const list = sidebarRef.current;
    if (!list) return;
    const frame = window.requestAnimationFrame(() => {
      if (scrollToRestore.current !== null) {
        list.scrollTop = scrollToRestore.current;
        scrollToRestore.current = null;
        return;
      }
      const active = list.querySelector<HTMLElement>('[aria-current="page"]');
      if (active && list.clientHeight > 0) {
        const itemRect = active.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        if (itemRect.top < listRect.top || itemRect.bottom > listRect.bottom) {
          list.scrollTop += itemRect.top - listRect.top - 16;
        }
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [storageKey, query, openedBrand]);

  const rememberSelection = (brand: string, model: SheetModel) => {
    try {
      const scrollTop = sidebarRef.current?.scrollTop ?? 0;
      window.sessionStorage.setItem(storageKey, JSON.stringify({ query, openedBrand, scrollTop }));
      window.sessionStorage.setItem('labelmoto:entretien-desktop:v2:' + model.id,
        JSON.stringify({ query, openedBrand: brand, scrollTop }));
    } catch {
      // A blocked storage API must never block a real link.
    }
  };

  // Legacy homepage deep links resolve to the individual route on any viewport.
  useEffect(() => {
    if (initialModel) return;
    const target = new URLSearchParams(window.location.search).get('fiche')?.trim();
    if (!target || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(target)) return;
    const model = catalog.flatMap(group => group.models).find(item => item.id === target || item.slug === target);
    router.replace(`/fiches/${encodeURIComponent(model?.slug || target)}${window.location.hash}`);
  }, [catalog, initialModel, router]);

  return (
    <div
      className={selectedSheet
        ? "relative block min-h-screen lg:z-[1900] lg:overflow-hidden lg:bg-[#fbfcfc]"
        : "relative z-[1900] hidden overflow-hidden bg-[#fbfcfc] lg:block min-h-screen"}
    >
      {/* ==================================================
          COURBE
      =================================================== */}

      <div
        aria-hidden="true"
        className="
          hidden lg:block
          pointer-events-none
          absolute
          inset-0
          z-0
          overflow-hidden
          opacity-[1]
        "
      >
        <EntretienRoadBackdrop />
      </div>

      {/* ==================================================
          HEADER IDENTIQUE A LA DA DESKTOP
      =================================================== */}

      <header
        className="
          hidden lg:block
          absolute
          inset-x-0
          top-0
          z-[1600]
          h-[80px]
          border-b
          border-black/[0.06]
          bg-white/95
          backdrop-blur-xl
        "
      >
        <LabelMotoRoadHeaderEntry />
        <div
          className="
            flex
            h-full
            items-center
            px-8
          "
        >
          <div
            className="
              flex
              w-[410px]
              shrink-0
              items-center
            "
          >
            <LabelMotoLogo
              noBubble
              className="
                w-[150px]
                border-none
                bg-transparent
                px-0
                shadow-none
              "
            />
          </div>

          <nav
            className="
              flex
              h-full
              items-center
              gap-9
              text-[14px]
              font-bold
              text-foreground
            "
          >
            <a
              href="/map"
              className="
                flex
                h-full
                items-center
                border-b-[3px]
                border-transparent
                transition-colors
                hover:text-brand
              "
            >
              Carte
            </a>

            <a
              href="/entretien"
              className="
                flex
                h-full
                items-center
                border-b-[3px]
                border-brand
                text-brand
              "
            >
              Entretien / fiches techniques
            </a>

            <a
              href="/info"
              className="
                flex
                h-full
                items-center
                border-b-[3px]
                border-transparent
                transition-colors
                hover:text-brand
              "
            >
              Guides &amp; conseils
            </a>

          </nav>

          <div
            className="
              ml-auto
              flex
              items-center
            "
          >
            <UserMenu />
          </div>
        </div>
      </header>

            <div
        className="
          relative
          lg:z-20
          lg:ml-6
          lg:mr-8
          lg:pt-[104px]
          lg:grid
          lg:grid-cols-[394px_minmax(0,1fr)]
          lg:items-start
          lg:gap-6
        "
      >
{/* ==================================================
          COLONNE GAUCHE
      =================================================== */}

      <aside
        className="




          z-30
          hidden lg:flex
          w-[394px]
          flex-col
          overflow-hidden
          bg-[#fbfcfc]
          pr-5
          sticky
          top-[104px]
          h-[calc(100vh-128px)]
          self-start
        "
      >
        <div
          className="
            shrink-0
            pb-5
          "
        >
          <p
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.12em]
              text-brand
            "
          >
            Entretien moto
          </p>

          <CatalogueHeading
            className="
              mt-1
              text-[28px]
              font-bold
              tracking-[-0.035em]
              text-[#151515]
            "
          >
            Fiches techniques
          </CatalogueHeading>

          <p
            className="
              mt-1
              text-[12px]
              text-muted-foreground
            "
          >
            {totalModels} modèles disponibles
          </p>

          <label
            className="
              mt-5
              flex
              min-h-[52px]
              items-center
              gap-3
              rounded-[16px]
              border
              border-black/[0.07]
              bg-white
              px-4
              shadow-[0_4px_16px_rgba(0,0,0,0.035)]
              focus-within:border-brand/40
            "
          >
            <Search
              className="
                h-[17px]
                w-[17px]
                shrink-0
                text-brand
              "
            />

            <input
              value={query}
              onChange={
                event =>
                  setQuery(
                    event.target.value
                  )
              }
              placeholder="Rechercher une marque ou un modèle"
              className="
                min-w-0
                flex-1
                bg-transparent
                text-[13px]
                font-medium
                outline-none
                placeholder:text-muted-foreground
              "
            />

            {query && (
              <button
                type="button"
                onClick={() =>
                  setQuery('')
                }
                aria-label="Effacer"
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-full
                  hover:bg-black/[0.05]
                "
              >
                <X
                  className="
                    h-3.5
                    w-3.5
                  "
                />
              </button>
            )}
          </label>
        </div>

        {/* =================================================
            ACCORDEONS MARQUES
        ================================================== */}

        <div
          ref={sidebarRef}
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overscroll-contain
            pb-10
            pr-2
            [scrollbar-width:thin]
          "
        >
          <div
            className="
              space-y-2
            "
          >
            {filteredCatalog.map(
              group => {
                const isOpen =
                  openedBrand ===
                  group.name;
                const hasMotos = group.models.some(model => modelVehicleType(model) === 'moto');
                const hasScooters = group.models.some(model => modelVehicleType(model) === 'scooter');
                const isMixed = hasMotos && hasScooters;
                const selectedModel = group.models.find(model => model.id === selectedSheet?.id);
                const activeType = vehicleFilters[group.name] ?? (selectedModel ? modelVehicleType(selectedModel) : 'moto');
                // Une recherche ne doit jamais masquer un mod├¿le ├á cause du s├⌐lecteur.
                const visibleModels = isMixed && !query.trim()
                  ? group.models.filter(model => modelVehicleType(model) === activeType)
                  : group.models;

                return (
                  <div
                    key={
                      group.name
                    }
                    className="
                      overflow-hidden
                      rounded-[18px]
                      border
                      border-black/[0.065]
                      bg-white
                    "
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenedBrand(
                          current =>
                            current ===
                            group.name
                              ? null
                              : group.name
                        )
                      }
                      className="
                        flex
                        min-h-[64px]
                        w-full
                        items-center
                        gap-3
                        px-4
                        text-left
                        hover:bg-black/[0.018]
                      "
                    >
                      <BrandLogo
          brand={group.name}
          className="h-8 w-10 shrink-0 object-contain"
        />

                      <span
                        className="
                          min-w-0
                          flex-1
                          truncate
                          text-[14px]
                          font-semibold
                          text-[#161616]
                        "
                      >
                        {group.name}
                      </span>

                      <span
                        className="
                          text-[10px]
                          font-semibold
                          uppercase
                          tracking-[0.04em]
                          text-muted-foreground
                        "
                      >
                        {group.models.length}{' '}
                        {group.models.length >
                        1
                          ? 'modèles'
                          : 'modèle'}
                      </span>

                      <ChevronDown
                        className={`
                          h-4
                          w-4
                          shrink-0
                          text-muted-foreground
                          transition-transform
                          ${
                            isOpen
                              ? 'rotate-180'
                              : ''
                          }
                        `}
                      />
                    </button>

                    {isOpen && (
                      <div
                        className="
                          border-t
                          border-black/[0.05]
                          bg-[#fafafa]
                          px-2
                          py-2
                        "
                      >
                        {isMixed && !query.trim() && (
                          <div className="mx-2 mb-3 mt-1 grid grid-cols-2 gap-1 rounded-xl bg-[#ededed] p-1" role="group" aria-label={`Type de v├⌐hicule ${group.name}`}>
                            {(['moto', 'scooter'] as const).map(type => (
                              <button
                                key={type}
                                type="button"
                                aria-pressed={activeType === type}
                                onClick={() => setVehicleFilters(current => ({ ...current, [group.name]: type }))}
                                className={`min-h-10 rounded-[9px] px-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${activeType === type ? 'bg-brand text-white shadow-sm' : 'text-[#4b4b4b] hover:bg-white/80'}`}
                              >
                                {type === 'moto' ? 'Motos' : 'Scooters'}
                              </button>
                            ))}
                          </div>
                        )}
                        {visibleModels.map(
                          model => {
                            const active = selectedSheet?.id === model.id;
                            return (
                              <React.Fragment key={model.id}>
                              <Link
                                href={`/fiches/${encodeURIComponent(model.slug || model.id)}`}
                                prefetch={false}
                                aria-current={active ? 'page' : undefined}
                                onClick={() => rememberSelection(group.name, model)}
                                className={`
                                  flex
                                  min-h-[47px]
                                  w-full
                                  items-center
                                  gap-3
                                  rounded-[12px]
                                  px-3
                                  text-left
                                  transition-colors
                                  ${
                                    active
                                      ? 'bg-brand text-white'
                                      : 'hover:bg-white'
                                  }
                                `}
                              >
                                <span
                                  className="
                                    min-w-0
                                    flex-1
                                    truncate
                                    text-[13px]
                                    font-semibold
                                  "
                                >
                                  <span className="inline-flex min-w-0 items-center gap-2">
                                    <BrandLogo
                                      brand={group.name}
                                      className="h-5 w-7 shrink-0 object-contain"
                                    />
                                    <span className="truncate">
                                      {model.label}
                                    </span>
                                  </span>
                                </span>

                                <ChevronRight
                                  className="
                                    h-3.5
                                    w-3.5
                                    shrink-0
                                  "
                                />
                              </Link>
                              </React.Fragment>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                );
              }
            )}
            {/* Catalogue documentaire : avertissements de compatibilite conserves. */}
              {process.env.NODE_ENV === "development" && (
<a
                href="/entretien/consommables"
                aria-label="Voir tous les consommables moto"
                className="group block rounded-[18px] border border-brand/25 bg-[#fff9f5] px-4 py-4 text-left shadow-[0_3px_14px_rgba(0,0,0,0.02)] transition-colors hover:bg-[#fff1e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">Consommables moto</span>
                <span className="mt-1 block text-[14px] font-bold text-[#151515]">Voir tous les consommables</span>
                <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">Filtres, bougies, plaquettes et entretien : choisissez votre moto.</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-brand">Acceder au catalogue <span aria-hidden="true">→</span></span>
              </a>
)}
          </div>
        </div>
      </aside>

      {/* ==================================================
          CONTENU PRINCIPAL
      =================================================== */}

      <div
        role={selectedSheet ? undefined : "main"}
        data-labelmoto-sheet-scroll="true"
        className="





          lg:z-20


          lg:h-[calc(100vh-104px)]
          min-w-0
          w-full
          lg:overflow-y-auto
          lg:overscroll-auto
          bg-transparent
          lg:pb-16
          lg:pr-2
          [scrollbar-width:thin]
        "
      >
        {selectedSheet ? (
          <div
            className="
              relative
              min-h-full
              w-full
            "
          >
            {/*
              Fermer est superposé au contenu.
              Il n'occupe aucune hauteur :
              RIEN au-dessus de l'image.
            */}

            <Link
              href="/entretien"
              prefetch={false}
              className="
                fixed
                right-12
                top-[166px]
                z-[2100]
                hidden lg:flex
                min-h-[44px]
                items-center
                gap-2
                rounded-full
                border
                border-black/[0.08]
                bg-white/95
                px-4
                text-[12px]
                font-semibold
                shadow-[0_5px_18px_rgba(0,0,0,0.09)]
                backdrop-blur-md
              "
            >
              <X
                className="
                  h-4
                  w-4
                "
              />

              Fermer
            </Link>
            <div data-labelmoto-sheet-panel="true">
              <FicheClient
                key={selectedSheet.id}
                modelId={selectedSheet.id}
                initialFiche={initialFiche}
                embeddedOnDesktop
              />
            </div>
          </div>
        ) : (
          <div
            className="
              relative
              w-full
            "
          >
            <>
              <style>{`
                .entretien-desktop-article h1 {
                  font-family: inherit !important;
                  font-size: clamp(36px, 2.7vw, 46px) !important;
                  font-weight: 700 !important;
                  line-height: 1.03 !important;
                  letter-spacing: -0.035em !important;
                  text-transform: none !important;
                }

                .entretien-desktop-article h2 {
                  font-family: inherit !important;
                  font-size: 30px !important;
                  font-weight: 700 !important;
                  line-height: 1.08 !important;
                  letter-spacing: -0.03em !important;
                  text-transform: none !important;
                }

                .entretien-desktop-article h3 {
                  font-family: inherit !important;
                  font-size: 22px !important;
                  font-weight: 600 !important;
                  line-height: 1.15 !important;
                  letter-spacing: -0.02em !important;
                  text-transform: none !important;
                }

                .entretien-desktop-article h4 {
                  font-family: inherit !important;
                  font-weight: 600 !important;
                  line-height: 1.2 !important;
                  letter-spacing: -0.015em !important;
                  text-transform: none !important;
                }

                .entretien-desktop-article p {
                  font-family: inherit !important;
                  font-size: 16px !important;
                  font-weight: 400 !important;
                  line-height: 1.62 !important;
                }

                .entretien-desktop-article li {
                  font-family: inherit !important;
                  font-size: 16px !important;
                  font-weight: 400 !important;
                  line-height: 1.55 !important;
                }

                .entretien-desktop-article strong {
                  font-weight: 600 !important;
                }

                .entretien-desktop-article a {
                  font-weight: 600;
                }

                .entretien-desktop-article table {
                  font-family: inherit !important;
                }

                .entretien-desktop-article th {
                  font-weight: 600 !important;
                }

                .entretien-desktop-article td {
                  font-weight: 400 !important;
                }

                /* LABELMOTO V3.17 : surface de lecture uniforme et douce.
                   Les petits caches individuels causaient les lignes fragmentees. */
                /* LABELMOTO V3.19.8 : fond article transparent, halo typographique conserve. */
                .entretien-desktop-article {
                  position: relative;
                  background-color: transparent;
                }
                .entretien-desktop-article .border-dashed {
                  background-color: #f8f3ef !important;
                }
              `}</style>

              <div className="entretien-desktop-article">
                {article}
              </div>
            </>
          </div>
        )}


                  </div>
      </div>

    </div>
  );
}
