import { describe, expect, it } from 'vitest';
import { climateMatchPct } from './climateMatch';

const temps = [5, 6, 9, 12, 16, 20, 23, 23, 19, 14, 9, 6];
const rain = [50, 45, 50, 55, 60, 50, 40, 40, 50, 60, 55, 50];
const shift = (values: number[]) => [...values.slice(6), ...values.slice(0, 6)];

describe('climateMatchPct', () => {
  it('is 100 for the same climate, and symmetric', () => {
    const a = { lat: 40, temps, rain };
    const b = { lat: 45, temps: temps.map((t) => t + 4), rain: rain.map((r) => r * 2) };
    expect(climateMatchPct(a, a)).toBe(100);
    expect(climateMatchPct(a, b)).toBe(climateMatchPct(b, a));
    expect(climateMatchPct(a, b)).toBeLessThan(60);
  });

  it('compares summer with summer across the equator', () => {
    expect(climateMatchPct({ lat: 40, temps, rain }, { lat: -40, temps: shift(temps), rain: shift(rain) })).toBe(100);
  });
});
