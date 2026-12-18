import type {NextConfig} from 'next';
import { SCOOTERS_2027_PUBLICATION } from './src/lib/scooters-2027-publication';
const nextConfig: NextConfig = {
  // Délai supplémentaire pour les pages SEO générées depuis Firestore.
  staticPageGenerationTimeout: 180,
  outputFileTracingIncludes: {
    '/api/scooter-media-v31/*': ['./public/scooter-fiches-v31/*/*'],
    '/api/scooter-cover-2027': ['./public/images/comparatif-scooters-125-2027.webp'],
    '/info/meilleur-scooter-125-comparatif/media/*': ['./src/app/info/meilleur-scooter-125-comparatif/_media/*.webp'],
    '/info/meilleur-scooter-125-comparatif/animations/*': ['./src/app/info/meilleur-scooter-125-comparatif/_animations/*'],
  },
  serverExternalPackages: ['googleapis', 'firebase-admin'],
  allowedDevOrigins: ["*.cloudworkstations.dev", "*.cluster-nle52mxuvfhlkrzyrq6g2cwb52.cloudworkstations.dev"],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Désactive le header X-Powered-By (sécurité + légèreté)
  poweredByHeader: false,
  // Compression gzip activée
  compress: true,
  // Tree-shaking optimisé pour les grosses librairies
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-accordion',
      '@radix-ui/react-alert-dialog',
      '@radix-ui/react-avatar',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-label',
      '@radix-ui/react-popover',
      '@radix-ui/react-select',
      '@radix-ui/react-slot',
      '@radix-ui/react-switch',
      '@radix-ui/react-tabs',
      '@radix-ui/react-toast',
      '@radix-ui/react-tooltip',
      'firebase',
    ],
  },
  // Contournement : l'adaptateur Firebase App Hosting ne sert pas fiablement
  // certains fichiers de public/ (.webp, .geojson) une fois déployés. On les
  // sert depuis Firebase Storage à la place, de façon transparente.
  async redirects() {
    return [
      { source: '/marque/dafy-moto', destination: '/marque/dafy', permanent: true },
      ...(SCOOTERS_2027_PUBLICATION ? [{
        source: '/info/meilleur-scooter-125-2026-comparatif-complet',
        destination: '/info/meilleur-scooter-125-comparatif',
        permanent: true,
      }] : []),
    ];
  },
  async rewrites() {
    return [
      { source: '/scooter-fiches-v31/:model/:file', destination: '/api/scooter-media-v31/:model/:file' },
      { source: '/images/comparatif-scooters-125-2027.webp', destination: '/api/scooter-cover-2027' },
      ...(process.env.NODE_ENV === 'production'
        ? [
            {
              source: '/images/:path((?!comparatif-scooters-125-2027\\.webp$).*)',
              destination:
                'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/images/:path*',
            },
          ]
        : []),
      { source: '/departements.geojson', destination: 'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/departements.geojson' },
      { source: '/arrondissements/:path*', destination: 'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/arrondissements/:path*' },
    ];
  },
  async headers() {
    return [
      // Cache long sur assets statiques Next.js
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Cache sur images publiques
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      // Cache GeoJSON
      {
        source: '/departements.geojson',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      // Cache CDN sur pages statiques SSG
      {
        source: '/concessions/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/garages-moto/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/fiches/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/entretien/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/marque/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/info/:path((?!meilleur-scooter-125-comparatif/animations(?:/|$)).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      // Sécurité headers sur toutes les pages
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: 'https', hostname: '**.googleusercontent.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: '**.googleapis.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: '**.google.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: '**.gstatic.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'placehold.co', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'upload.wikimedia.org', port: '', pathname: '/**' },
      { protocol: 'https', hostname: '**.fbcdn.net', port: '', pathname: '/**' },
    ],
  },
};
export default nextConfig;
