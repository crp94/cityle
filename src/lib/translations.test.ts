import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import spanish from '../data/city-texts.es.json';
import italian from '../data/city-texts.it.json';
import citiesData from '../data/curated-cities.json';
import type { CityTexts } from './cityTexts';
import { hasLabel, labelText } from './labels';
import { analogueName, cityName, countryName, searchableNames } from './placeNames';
import { PLAYLISTS } from './playlists';
import { playlistText } from './playlistTexts';
import type { City } from './types';

const cities = citiesData as City[];
const TEXTS = { es: spanish, it: italian } as Record<'es' | 'it', Record<string, CityTexts>>;

/** Clues that say which country it is in English too ("U.S. city", "Chinese Eastern Railway"). */
const COUNTRY_IS_GIVEN = new Set(['houston-us', 'chengdu-cn', 'tianjin-cn', 'harbin-cn', 'qiqihar-cn']);

/** Pieces of a name that give it away on their own. */
const GIVEAWAY_PARTS: Record<string, string[]> = {
  'munich-de': ['monaco', 'monaci'],
  'havana-cu': ['habana', 'avana'],
  'bangui-cf': ['bangui'],
};

const fold = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const hasWord = (text: string, word: string) =>
  new RegExp(`(^|[^a-z])${fold(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(fold(text));

describe.each(['es', 'it'] as const)('city texts in %s', (locale) => {
  const texts = TEXTS[locale];

  it('cover every text of every city', () => {
    const missing = cities.flatMap((city) => {
      const text = texts[city.id];
      const keys: (keyof CityTexts)[] = ['factClue', 'fact', 'debrief', 'smog'];
      if (city.cryptic_clue) keys.push('riddle');
      if (city.image_caption) keys.push('caption');
      return keys.filter((key) => !text?.[key]?.trim()).map((key) => `${city.id} ${key}`);
    });
    expect(missing).toEqual([]);
    expect(Object.keys(texts)).toHaveLength(cities.length);
  });

  it('never name the answer in a clue', () => {
    const leaks = cities.flatMap((city) => {
      // "LA" is also an article.
      const names = searchableNames(city).filter((name) => name !== 'LA');
      if (!COUNTRY_IS_GIVEN.has(city.id)) names.push(city.country, countryName(city, locale));
      const clues = (['riddle', 'factClue', 'smog'] as const).map((key) => texts[city.id]?.[key] ?? '');
      // Inside a word counts too: the Spanish for the river Ubangi holds "Bangui".
      const parts = GIVEAWAY_PARTS[city.id] ?? [];
      const hidden = parts.filter((part) => clues.some((clue) => fold(clue).includes(part)));
      return (['riddle', 'factClue', 'smog'] as const).flatMap((key) =>
        names.filter((name) => hasWord(texts[city.id]?.[key] ?? '', name)).map((name) => `${city.id} ${key}: ${name}`)
      ).concat(hidden.map((part) => `${city.id}: ${part}`));
    });
    expect(leaks.join('\n')).toBe('');
  });

  it('covers every playlist', () => {
    for (const playlist of PLAYLISTS) expect(playlistText(playlist, locale)).not.toBe(playlist);
  });
});

describe('labels', () => {
  it('exist for every tier, continent and climate class in the data', () => {
    const used = new Set(
      cities.flatMap((city) => [
        city.continent, city.aqi_tier, city.gini_tier, city.coastal_flood_risk, city.water_stress_2050,
        city.koppen_current.name, city.koppen_2050.name,
      ])
    );
    expect([...used].filter((label) => !hasLabel(label))).toEqual([]);
  });
  it('exist for every colour grade', () => {
    const source = fs.readFileSync(new URL('./colorGrading.ts', import.meta.url), 'utf8');
    const used = [...source.matchAll(/label: '([^']+)'/g)].map((match) => match[1]);
    expect(used.length).toBeGreaterThan(30);
    expect(used.filter((label) => !hasLabel(label))).toEqual([]);
  });
  it('leave English and unknown text alone', () => {
    expect(labelText('Good', 'en')).toBe('Good');
    expect(labelText('Dfb', 'it')).toBe('Dfb');
  });
});

describe('place names', () => {
  it('follow the language', () => {
    const london = cities.find((city) => city.id === 'london-gb')!;
    expect(cityName(london, 'es')).toBe('Londres');
    expect(countryName(london, 'it')).toBe('Regno Unito');
    expect(cityName(london, 'en')).toBe('London');
  });
  it('resolve every climate twin', () => {
    const byName = new Map(cities.map((city) => [`${city.name} ${city.countryCode}`, city]));
    for (const { analogue_current, analogue_2050 } of cities) {
      for (const twin of [analogue_current, analogue_2050]) {
        if (!twin) continue;
        const city = byName.get(`${twin.cityName} ${twin.countryCode}`);
        expect(city).toBeDefined();
        expect(analogueName(twin, 'es')).toBe(cityName(city!, 'es'));
      }
    }
  });
});
