import { SITE_URL } from './siteUrl';
import type { Locale } from './i18n';

export const LOCALES: Locale[] = ['en', 'es', 'it'];
export const LOCALE_STORAGE_KEY = 'cityle_locale';

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

/** The language an address is in. English has no prefix; inside Next.js it is `/en`. */
export function localeOfPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return isLocale(first) ? first : 'en';
}

/** The same page's address in another language: `/es/atlas` and `/atlas` both become `/it/atlas`. */
export function localePath(locale: Locale, path: string): string {
  const bare = path.replace(/^\/(?:en|es|it)(?=[/?#]|$)/, '') || '/';
  if (locale === 'en') return bare.startsWith('/') ? bare : `/${bare}`;
  return `/${locale}${bare === '/' ? '' : bare.replace(/^\/(?=[?#])/, '')}`;
}

export const localeUrl = (locale: Locale, path = '/') => `${SITE_URL}${localePath(locale, path)}`.replace(/\/$/, '');

/**
 * Addresses that keep their language whatever the player chose before: those that already name one, and
 * links to one result, challenge, postcard or comparison, which open in the language of who sent them.
 */
const KEEPS_ITS_LANGUAGE = /^\/(?:en|es|it)(?:\/|$)|\/result\/|^\/(?:challenge|postcard|atlas)\/./;

/** Where a player with a saved language should be instead, or null to stay. Never leads to another move. */
export function savedLanguagePath(pathname: string, saved: string | null): string | null {
  if ((saved !== 'es' && saved !== 'it') || KEEPS_ITS_LANGUAGE.test(pathname)) return null;
  return localePath(saved, pathname);
}

/** The same rule for the first load, run before anything is drawn. */
export const SAVED_LANGUAGE_SCRIPT = `try{var l=localStorage.getItem('${LOCALE_STORAGE_KEY}'),p=location.pathname;if((l==='es'||l==='it')&&!${KEEPS_ITS_LANGUAGE}.test(p))location.replace('/'+l+(p==='/'?'':p)+location.search+location.hash)}catch(e){}`;

export function readSavedLocale(): string | null {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage may be blocked; the address still carries the language.
  }
}
