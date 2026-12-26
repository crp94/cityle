import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import type { City } from './types';
import { classifyKoppen } from './classifyKoppen';

const cities = citiesData as unknown as City[];

describe('city climate data', () => {
  it.each(cities.map((city) => [city.id, city] as const))('%s is sourced and consistent', (_, city) => {
    const { climate_sources: sources, monthly_temps_c: temps, monthly_precip_mm: rain } = city;
    for (const source of [sources?.temp, sources?.rain, sources?.high]) {
      expect(source?.years).toMatch(/^\d{4}-\d{4}$/);
      if (source?.kind !== 'grid') expect(source?.km).toBeLessThanOrEqual(40);
    }
    expect(rain.reduce((a, b) => a + b, 0)).toBeCloseTo(city.precip_annual_mm, -0.5);
    expect(temps.reduce((a, b) => a + b, 0) / 12).toBeCloseTo(city.temp_mean_annual_c, 0.9);
    expect(city.koppen_current.code).toBe(classifyKoppen(temps, rain, city.lat));
    expect(city.hottest_month_high_c).toBeGreaterThan(Math.max(...temps));
    for (const [mid, range] of [
      [city.temp_2050_anomaly_c, city.temp_2050_anomaly_range_c],
      [city.precip_2050_shift_pct, city.precip_2050_shift_range_pct],
      [city.hottest_month_high_2050_c, city.hottest_month_high_2050_range_c],
    ] as const) {
      expect(range![0]).toBeLessThanOrEqual(mid!);
      expect(range![1]).toBeGreaterThanOrEqual(mid!);
    }
  });
});
