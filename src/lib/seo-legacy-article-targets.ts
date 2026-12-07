// Correspondances exactes : export GSC 404 du 04/12 + sitemap du 07/12/2026.
// Ne pas déduire une destination à partir d’un simple motif de slug.
const legacy: Readonly<Record<string, string>> = {
  "suzuki-gsx-8s-2023-plus": "/fiches/suzuki-gsx-8s-2023-plus",
  "suzuki-v-strom-650-2017-plus": "/fiches/suzuki-v-strom-650-2017-plus",
  "honda-cb650r-2020-plus": "/fiches/honda-cb650r-2020-plus",
  "cfmoto-450mt-2024-plus": "/fiches/cfmoto-450mt-2024-plus",
  "honda-cb750-hornet-2023-plus": "/fiches/honda-cb750-hornet-2023-plus",
  "suzuki-sv650-2016-plus": "/fiches/suzuki-sv650-2016-plus",
  "cfmoto-675sr-r-2025-plus": "/fiches/cfmoto-675sr-r-2025-plus",
  "bmw-g310r-2021-plus": "/fiches/bmw-g310r-2021-plus",
  "kawasaki-kle-500-2026-plus": "/fiches/kawasaki-kle-500-2026-plus",
  "yamaha-yzf-r125-2019-plus": "/fiches/yamaha-yzf-r125-2019-plus"
};

export function legacyFicheTarget(id: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(legacy, id) ? legacy[id] : undefined;
}
