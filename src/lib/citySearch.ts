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

/** Cities matching `query`, best first: name starts with it, then name contains it, then country. */
export function searchCities(
  cities: City[],
  query: string,
  excludedIds: string[] = [],
  limit = 10
): City[] {
  const needle = normalizeForSearch(query);
  if (!needle) return [];
  const excluded = new Set(excludedIds);
  const ranked: { city: City; rank: number }[] = [];
  for (const city of cities) {
    if (excluded.has(city.id)) continue;
    const name = normalizeForSearch(city.name);
    const country = normalizeForSearch(city.country);
    const rank = name.startsWith(needle)
      ? 0
      : name.includes(needle)
        ? 1
        : country.startsWith(needle) || city.countryCode.toLowerCase() === needle
          ? 2
          : country.includes(needle)
            ? 3
            : -1;
    if (rank >= 0) ranked.push({ city, rank });
  }
  return ranked
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((entry) => entry.city);
}
