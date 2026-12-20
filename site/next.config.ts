import type { NextConfig } from 'next';

const veiligheid = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const config: NextConfig = {
  // De huidige site gebruikt adressen met een schuine streep aan het eind; die houden we gelijk.
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:pad*', headers: veiligheid },
      // Foto's, letters en tekeningen veranderen zelden; opmaak en scripts wel eens.
      { source: '/assets/:map(foto|fonts|beeld|documenten)/:pad*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
      { source: '/assets/:map(css|js)/:pad*', headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=604800' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/wp-admin/:pad*', destination: '/studio/', permanent: false },
      { source: '/wp-login.php', destination: '/studio/', permanent: false },
      { source: '/home/', destination: '/', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/:kaart(wp-sitemap-.*\\.xml)', destination: '/sitemap.xml', permanent: true },
      { source: '/feed/', destination: '/', permanent: true },
    ];
  },
};

export default config;
