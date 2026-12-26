import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import { giniTier, millions } from './labels';
import { getPlaylistById, getPlaylistCities } from './playlists';
import { playlistText } from './playlistTexts';
import type { City } from './types';

const cities = citiesData as unknown as City[];
const byId = (id: string) => cities.find((city) => city.id === id)!;

describe('sourced city numbers', () => {
  it('has a size, its kind of count, and clean-air data for every city', () => {
    for (const city of cities) {
      expect(city.population_metro, city.id).toBeGreaterThanOrEqual(200_000);
      expect(['agglomeration', 'dense-city', 'national'], city.id).toContain(city.population_count);
      expect(city.pm25_annual_ugm3, city.id).toBeGreaterThan(0);
    }
  });

  it('uses the metro area where the dense city leaves out the suburbs, and the reverse', () => {
    expect(byId('dallas-us').population_metro).toBeGreaterThan(6_000_000);
    expect(byId('detroit-us').population_metro).toBeGreaterThan(3_000_000);
    expect(byId('jakarta-id').population_metro).toBeGreaterThan(30_000_000);
    expect(byId('durban-za').population_metro).toBeGreaterThan(3_000_000);
  });

  it('leaves the density out only where the UN has no usable record', () => {
    expect(cities.filter((city) => city.density_urban_pop_km2 == null).map((city) => city.id).sort()).toEqual([
      'canberra-au',
      'iquitos-pe',
    ]);
  });

  it('gives cities of one country the same country figures, none older than 2010', () => {
    const seen = new Map<string, string>();
    for (const city of cities) {
      const figures = JSON.stringify(city.country_figures);
      expect(seen.get(city.countryCode) ?? figures).toBe(figures);
      seen.set(city.countryCode, figures);
      for (const figure of Object.values(city.country_figures)) expect(figure[1]).toBeGreaterThanOrEqual(2010);
    }
  });
});

describe('playlist descriptions', () => {
  // The lists are computed from the data, so a data update must not leave old numbers in their texts.
  const ends = (id: string) => {
    const list = getPlaylistCities(getPlaylistById(id)!, cities);
    return [list[0], list[list.length - 1]];
  };
  const blurbs = (id: 'megacities' | 'small-but-mighty' | 'cleanest-air') => ({
    en: getPlaylistById(id)!.blurb,
    es: playlistText(getPlaylistById(id)!, 'es').blurb,
    it: playlistText(getPlaylistById(id)!, 'it').blurb,
  });

  it('quotes the real extremes of the air, large and small lists', () => {
    const [cleanest, twelfth] = ends('cleanest-air').map((city) => city.pm25_annual_ugm3.toFixed(1));
    const largest = millions(ends('megacities')[0].population_metro);
    const [smallest, twelfthSmallest] = ends('small-but-mighty').map((city) => String(city.population_metro / 1000));
    for (const [locale, text] of Object.entries(blurbs('cleanest-air'))) {
      const local = (value: string) => (locale === 'en' ? value : value.replace('.', ','));
      expect(text).toContain(local(cleanest));
      expect(text).toContain(local(twelfth));
      expect(blurbs('megacities')[locale as 'en']).toContain(local(largest));
      expect(blurbs('small-but-mighty')[locale as 'en']).toContain(smallest);
      expect(blurbs('small-but-mighty')[locale as 'en']).toContain(twelfthSmallest);
    }
  });
});

describe('number labels', () => {
  it('keeps small cities apart and puts Gini in bands', () => {
    expect(millions(234_000)).toBe('0.23');
    expect(millions(41_914_000)).toBe('41.9');
    expect([0.29, 0.3, 0.4, 0.5].map(giniTier).map((tier) => tier.split(' (')[0])).toEqual(['Low', 'Moderate', 'High', 'Very High']);
  });
});
