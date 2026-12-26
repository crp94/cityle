import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { localePath, LOCALES } from './locales';

/** Every language's address of a page, as search engines want them listed. */
export const languageAlternates = (path: string): Record<string, string> => ({
  ...Object.fromEntries(LOCALES.map((locale) => [locale, localePath(locale, path)])),
  'x-default': localePath('en', path),
});

interface PageMetadataOptions {
  /** False for a page whose text exists in English only: the English address is then the one to index. */
  isTranslated?: boolean;
  /** False when the page folder has preview images of its own. */
  usesSiteImage?: boolean;
}

/** Title, description, canonical address and language links of a page. `path` is its English address. */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title: string; description: string },
  { isTranslated = true, usesSiteImage = true }: PageMetadataOptions = {}
): Metadata {
  const url = localePath(isTranslated ? locale : 'en', path);
  // Next.js replaces the whole Open Graph block of the layout, its images included, so name them again.
  const image = (kind: 'opengraph' | 'twitter') =>
    usesSiteImage ? { images: [{ url: localePath(locale, `/${kind}-image`), width: 1200, height: 630 }] } : {};
  return {
    title,
    description,
    alternates: { canonical: url, ...(isTranslated && { languages: languageAlternates(path) }) },
    openGraph: { title, description, url, type: 'website', siteName: 'Cityle', locale, ...image('opengraph') },
    twitter: { card: 'summary_large_image', title, description, ...image('twitter') },
  };
}
