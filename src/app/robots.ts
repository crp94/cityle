import type { MetadataRoute } from 'next';
import { localePath, LOCALES } from '../lib/locales';
import { SITE_URL } from '../lib/siteUrl';

// Robots file convention (node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/robots.md):
// a robots.ts under app/ that default-exports a function returning
// MetadataRoute.Robots is served by Next as /robots.txt automatically.
const BASE_URL = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /result/* and /challenge/* are personalized, per-player pages (a
      // specific completed game's guess trail / a specific challenge
      // invite) — no canonical SEO value, and no reason for a search
      // engine to index someone's specific completed game result.
      disallow: LOCALES.flatMap((locale) => [localePath(locale, '/result/*'), localePath(locale, '/challenge/*')]),
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
