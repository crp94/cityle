import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import { DAILY_POOL, getCycleInfo } from './dailyPool';
import { getDailyTargetCity } from './gameLogic';
import { getMarathonCities } from './marathonLogic';
import type { City } from './types';

const cities = citiesData as unknown as City[];
const FIRST_CYCLE = Array.from({ length: 255 }, (_, index) => index + 1);
const hash = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 16);

/** How a daily was picked until December 2026: from the catalogue itself. */
function oldDailyCity(ids: string[], day: number): string {
  const random = (seed: number) => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const shuffled = [...ids];
  let seed = Math.floor((day - 1) / ids.length) * 7919 + 42;
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed += 1;
    const swap = Math.floor(random(seed) * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled[(day - 1) % ids.length];
}

describe('the daily pool', () => {
  const firstGroup = DAILY_POOL[0].cityIds;

  it('gives every day of the first cycle the city it had before the pool existed', () => {
    for (const day of FIRST_CYCLE) expect(getDailyTargetCity(cities, day).id, `day ${day}`).toBe(oldDailyCity(firstGroup, day));
  });

  // Hashes and not ids, so that a failing test does not print future answers. Taken from the code before
  // the pool existed. When a new cycle starts, freeze it here too.
  it('has not moved a daily or a marathon of the first cycle', () => {
    expect(hash(FIRST_CYCLE.map((day) => getDailyTargetCity(cities, day).id).join())).toBe('cf96ca97719b233b');
    expect(hash(FIRST_CYCLE.map((day) => getMarathonCities(day, cities).map((city) => city.id).join('+')).join())).toBe('bb2fe89e8d716daf');
  });

  it('holds each city once, and only cities of the catalogue', () => {
    const ids = DAILY_POOL.flatMap((group) => group.cityIds);
    const catalogue = new Set(cities.map((city) => city.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => !catalogue.has(id))).toEqual([]);
  });

  it('ignores a longer or reordered catalogue', () => {
    const grown = [{ ...cities[0], id: 'new-city' }, ...[...cities].reverse()];
    for (const day of [1, 100, 148, 255, 256, 700]) {
      expect(getDailyTargetCity(grown, day).id).toBe(getDailyTargetCity(cities, day).id);
      expect(getMarathonCities(day, grown)).toEqual(getMarathonCities(day, cities));
    }
  });

  it('lets new cities in from the cycle they join, without moving earlier days', () => {
    const grown = [...cities, { ...cities[0], id: 'new-city' }];
    const pool = [...DAILY_POOL, { fromCycle: 2, cityIds: ['new-city'] }];
    for (const day of FIRST_CYCLE) {
      expect(getDailyTargetCity(grown, day, pool).id).toBe(getDailyTargetCity(cities, day).id);
      expect(getMarathonCities(day, grown, 5, pool)).toEqual(getMarathonCities(day, cities));
    }
    const { firstDay, lastDay, poolSize } = getCycleInfo(256, pool);
    expect([firstDay, lastDay, poolSize]).toEqual([256, 511, 256]);
    const second = Array.from({ length: poolSize }, (_, index) => getDailyTargetCity(grown, firstDay + index, pool).id);
    expect(new Set(second).size).toBe(256);
    expect(second).toContain('new-city');
  });

  it('counts days, positions and cycles', () => {
    expect(getCycleInfo(-3)).toMatchObject({ cycle: 1, position: 1 });
    expect(getCycleInfo(255)).toEqual({ cycle: 1, position: 255, poolSize: 255, firstDay: 1, lastDay: 255 });
    expect(getCycleInfo(256)).toMatchObject({ cycle: 2, position: 1, firstDay: 256 });
  });

  it('says which city is missing if one leaves the catalogue', () => {
    expect(() => getDailyTargetCity([], 1)).toThrow(/not in the catalogue/);
  });
});
