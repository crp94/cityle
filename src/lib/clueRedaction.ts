import type { City } from './types';

/** What a hidden name looks like inside a clue. */
export const REDACTION = '█████';

/**
 * Names that identify a city as surely as its own name does, but that do not
 * contain it: demonyms, local names and short forms used in the clue texts.
 */
const EXTRA_IDENTIFIERS: Record<string, string[]> = {
  'moscow-ru': ['Moskva', 'Kremlin'],
  'casablanca-ma': ['Moroccan'],
  'naples-it': ['Neapolitan'],
  'venice-it': ['Venetian'],
  'santa-cruz-de-la-sierra-bo': ['Santa Cruz'],
  'xian-cn': ['Xi’an'],
  'fez-ma': ['Fes el-Bali'],
  'havana-cu': ['Habana Vieja'],
};

const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Lower-cases and strips accents one UTF-16 unit at a time, so indexes still match the input. */
function foldInPlace(text: string): string {
  return Array.from({ length: text.length }, (_, i) => fold(text[i]).charAt(0) || text[i]).join('');
}

function identifiers(city: Pick<City, 'id' | 'name' | 'country'>): string[] {
  const names = [city.name, city.country, ...(EXTRA_IDENTIFIERS[city.id] ?? [])];
  // "Port Moresby" also hides "Moresby"; short words such as "New" or "San" would over-match.
  const words = city.name.split(/[\s\-()/,]+/).filter((word) => word.length >= 6);
  return [...new Set([...names, ...words].map(foldInPlace))].sort((a, b) => b.length - a.length);
}

/** True when `text` contains the city's name, its country or another direct identifier. */
export function leaksCity(text: string, city: Pick<City, 'id' | 'name' | 'country'>): boolean {
  const folded = foldInPlace(text);
  return identifiers(city).some((name) => folded.includes(name));
}

/**
 * Hides the answer inside a clue. A name that opens a sentence becomes "This city"
 * so the text still reads naturally; anywhere else it becomes a redaction bar.
 * A match swallows the rest of its word, so demonyms such as "Romanian" go too.
 */
export function redactCity(text: string, city: Pick<City, 'id' | 'name' | 'country'>): string {
  const folded = foldInPlace(text);
  const cityName = foldInPlace(city.name);
  const names = identifiers(city);
  let out = '';
  let i = 0;
  while (i < text.length) {
    const hit = names.find((name) => folded.startsWith(name, i));
    if (!hit) {
      out += text[i];
      i += 1;
      continue;
    }
    // Drop any letters already written that belong to the same word.
    out = out.replace(/\p{L}+$/u, '');
    let end = i + hit.length;
    while (end < text.length && /\p{L}/u.test(text[end])) end += 1;
    const opensSentence = /(^|[.!?]\s+)$/.test(out);
    const nextIsProperNoun = /^\s+\p{Lu}/u.test(text.slice(end));
    out += opensSentence && hit === cityName && !nextIsProperNoun ? 'This city' : REDACTION;
    i = end;
  }
  return out;
}
