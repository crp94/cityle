import { describe, expect, it } from 'vitest';
import { localeOfPath, localePath, localeUrl, LOCALES, SAVED_LANGUAGE_SCRIPT, savedLanguagePath } from './locales';
import { fill, getPageTexts } from './pageTexts';

describe('localePath', () => {
  it('moves a page between languages, whichever it starts in', () => {
    for (const start of ['/atlas', '/en/atlas', '/es/atlas', '/it/atlas']) {
      expect(LOCALES.map((locale) => localePath(locale, start))).toEqual(['/atlas', '/es/atlas', '/it/atlas']);
    }
    for (const start of ['/', '/en', '/es', '/it']) {
      expect(LOCALES.map((locale) => localePath(locale, start))).toEqual(['/', '/es', '/it']);
    }
  });

  it('keeps the query, and words that only start like a language', () => {
    expect(localePath('es', '/atlas?cityA=x')).toBe('/es/atlas?cityA=x');
    expect(localePath('es', '/?a=1')).toBe('/es?a=1');
    expect(localePath('it', '/item')).toBe('/it/item');
    expect(localeOfPath('/item')).toBe('en');
    expect(localeOfPath('/es')).toBe('es');
  });

  it('gives full addresses without a trailing slash', () => {
    expect(localeUrl('en')).not.toMatch(/\/$/);
    expect(localeUrl('es')).toMatch(/\/es$/);
  });
});

/** What the script in the page does for this address and saved language. */
function runScript(pathname: string, saved: string | null): string | null {
  let target: string | null = null;
  new Function('localStorage', 'location', SAVED_LANGUAGE_SCRIPT)(
    { getItem: () => saved },
    { pathname, search: '', hash: '', replace: (url: string) => (target = url) }
  );
  return target;
}

describe('the saved language', () => {
  const pages = ['/', '/atlas', '/almanac', '/marathon', '/notes', '/playlists', '/playlists/megacities', '/quickfire', '/time-machine'];
  const shared = ['/result/abc', '/challenge/abc', '/postcard/x', '/atlas/a/b', '/marathon/result/abc', '/playlists/p/result/abc'];

  it('takes an English page to the saved language once, and never on from there', () => {
    for (const page of pages) {
      const target = savedLanguagePath(page, 'es');
      expect(target).toBe(localePath('es', page));
      for (const saved of ['es', 'it', 'en']) expect(savedLanguagePath(target as string, saved)).toBeNull();
    }
  });

  it('leaves shared links and unknown values alone', () => {
    for (const page of shared) expect(savedLanguagePath(page, 'es')).toBeNull();
    for (const saved of [null, 'en', 'fr', '']) expect(savedLanguagePath('/', saved)).toBeNull();
  });

  it('is the same rule in the script of the first load', () => {
    for (const page of [...pages, ...shared, '/es', '/it/atlas', '/en/atlas', '/item']) {
      for (const saved of [null, 'en', 'es', 'it', 'fr']) {
        expect(runScript(page, saved), `${page} ${saved}`).toBe(savedLanguagePath(page, saved));
      }
    }
  });
});

describe('page texts', () => {
  const gaps = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  it('have the same gaps in every language', () => {
    const english = getPageTexts('en');
    for (const locale of ['es', 'it'] as const) {
      for (const [key, text] of Object.entries(getPageTexts(locale))) {
        expect(text, key).not.toBe('');
        expect(gaps(text), `${locale} ${key}`).toEqual(gaps(english[key as keyof typeof english]));
      }
    }
    expect(fill('{a} vs {b}', { a: 'X', b: 2 })).toBe('X vs 2');
  });
});
