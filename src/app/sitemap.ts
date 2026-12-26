import type { MetadataRoute } from 'next';
import { localeUrl, LOCALES } from '../lib/locales';
import { PLAYLISTS } from '../lib/playlists';

/**
 * The public pages, each in every language. Left out: shared results and challenges, city pairs of the Atlas
 * (too many to list), and `/es/notes` and `/it/notes`, whose essays are in English.
 */
const PAGES: { path: string; changeFrequency: 'daily' | 'weekly'; priority: number }[] = [
  { path: '/', changeFrequency: 'daily', priority: 1 },
  { path: '/almanac', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/marathon', changeFrequency: 'daily', priority: 0.8 },
  { path: '/playlists', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/atlas', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/time-machine', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/quickfire', changeFrequency: 'weekly', priority: 0.7 },
  ...PLAYLISTS.map(({ id }) => ({ path: `/playlists/${id}`, changeFrequency: 'weekly' as const, priority: 0.5 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const translated = PAGES.flatMap(({ path, ...rest }) => {
    const languages = {
      ...Object.fromEntries(LOCALES.map((locale) => [locale, localeUrl(locale, path)])),
      'x-default': localeUrl('en', path),
    };
    return LOCALES.map((locale) => ({ url: localeUrl(locale, path), lastModified, ...rest, alternates: { languages } }));
  });
  return [...translated, { url: localeUrl('en', '/notes'), lastModified, changeFrequency: 'weekly', priority: 0.5 }];
}
