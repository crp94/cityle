import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import { climateFeedback, climateMatch, DISTANCE_BANDS_KM, PAID_CLUES, pointsLeft } from './climateRules';
import type { City } from './types';

const cities = citiesData as unknown as City[];
const city = (id: string) => cities.find((c) => c.id === id)!;

describe('climateFeedback', () => {
  it('describes the mystery city, not the guess', () => {
    // Guessing Madrid when the answer is Singapore: hotter, wetter, about the same size, far away.
    expect(climateFeedback(city('madrid-es'), city('singapore-sg'))).toMatchObject({
      warmer: 'more',
      wetter: 'more',
      distanceBand: DISTANCE_BANDS_KM.length,
    });
    expect(climateFeedback(city('singapore-sg'), city('madrid-es'))).toMatchObject({ warmer: 'less', wetter: 'less' });
  });

  it('calls a city similar to itself in everything', () => {
    expect(climateFeedback(city('madrid-es'), city('madrid-es'))).toEqual({
      matchPct: 100,
      distanceBand: 0,
      warmer: 'similar',
      wetter: 'similar',
      bigger: 'similar',
    });
  });

  it('never shows 100% for a wrong city', () => {
    const twin = { ...city('madrid-es'), id: 'twin' };
    expect(climateMatch(city('madrid-es'), twin)).toBe(99);
  });

  it('leaves more than one city open after the first guess, for most answers', () => {
    const guess = city('madrid-es');
    // The bar on screen can only be read in steps of about ten.
    const seen = (target: City) => {
      const { matchPct, ...rest } = climateFeedback(guess, target);
      return JSON.stringify([Math.floor(matchPct / 10), rest]);
    };
    const groups = new Map<string, number>();
    for (const target of cities) groups.set(seen(target), (groups.get(seen(target)) ?? 0) + 1);
    const settledAtOnce = cities.filter((target) => groups.get(seen(target)) === 1).length;
    expect(settledAtOnce / cities.length).toBeLessThan(0.35);
  });
});

describe('pointsLeft', () => {
  it('takes points off for misses and open clues', () => {
    expect(pointsLeft(0, [], false)).toBe(100);
    expect(pointsLeft(2, ['climateAir'], false)).toBe(70);
    expect(pointsLeft(2, ['climateAir'], true)).toBe(60);
  });

  it('ignores unknown clues and never drops below ten', () => {
    expect(pointsLeft(0, ['bonusInsight'], false)).toBe(100);
    expect(pointsLeft(5, PAID_CLUES, true)).toBe(10);
  });
});
