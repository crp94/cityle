import { searchableCountryNames, searchableNames } from './placeNames';
import type { City } from './types';

/** Lower-cases, strips accents and unifies punctuation, so "Bogota" finds "Bogotá". */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`.]/g, '')
    .replace(/[-\s]+/g, ' ')
    .trim();
}

interface SearchKeys {
  names: string[];
  countries: string[];
}

const keyCache = new Map<string, SearchKeys>();

function keysFor(city: City): SearchKeys {
  let keys = keyCache.get(city.id);
  if (!keys) {
    keys = {
      names: searchableNames(city).map(normalizeForSearch),
      countries: searchableCountryNames(city).map(normalizeForSearch),
    };
    keyCache.set(city.id, keys);
  }
  return keys;
}

/** 0 is the best match: a name starts with it, then contains it, then the same for countries. */
function matchRank(city: City, needle: string): number {
  const { names, countries } = keysFor(city);
  if (names.some((name) => name.startsWith(needle))) return 0;
  if (names.some((name) => name.includes(needle))) return 1;
  if (city.countryCode.toLowerCase() === needle || countries.some((name) => name.startsWith(needle))) return 2;
  if (countries.some((name) => name.includes(needle))) return 3;
  return -1;
}

/** Cities matching `query` in English, Spanish or Italian, best match first. */
export function searchCities(
  cities: City[],
  query: string,
  excludedIds: string[] = [],
  limit = 10
): City[] {
  const needle = normalizeForSearch(query);
  if (!needle) return [];
  const excluded = new Set(excludedIds);
  return cities
    .filter((city) => !excluded.has(city.id))
    .map((city) => ({ city, rank: matchRank(city, needle) }))
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map(({ city }) => city);
}

export const matchesCity = (city: City, query: string) => matchRank(city, normalizeForSearch(query)) >= 0;
