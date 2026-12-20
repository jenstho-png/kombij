import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Alleen het echte domein mag in Google; voorbeeldadressen van Vercel niet.
  const echt = process.env.VERCEL_ENV === 'production' || !process.env.VERCEL_ENV;
  return echt
    ? { rules: [{ userAgent: '*', allow: '/', disallow: ['/studio/', '/api/'] }], sitemap: 'https://kombijmaasbommel.nl/sitemap.xml' }
    : { rules: [{ userAgent: '*', disallow: '/' }] };
}
