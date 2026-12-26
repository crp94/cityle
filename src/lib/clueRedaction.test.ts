import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import { leaksCity, REDACTION, redactCity } from './clueRedaction';
import type { City } from './types';

const cities = citiesData as City[];
const bogota = { id: 'bogota-co', name: 'Bogotá', country: 'Colombia' };

describe('redactCity', () => {
  it('hides the name with or without its accent', () => {
    expect(redactCity('The plateau of Bogota is high.', bogota)).toBe(`The plateau of ${REDACTION} is high.`);
  });
  it('opens a sentence with "This city"', () => {
    expect(redactCity('Bogotá is high. Bogotá is wet.', bogota)).toBe('This city is high. This city is wet.');
  });
  it('hides demonyms and possessives with the country', () => {
    expect(redactCity("The Colombian capital, Colombia's largest", bogota)).toBe(
      `The ${REDACTION} capital, ${REDACTION}'s largest`
    );
  });
  it('leaves other text alone', () => {
    expect(redactCity('A high plateau.', bogota)).toBe('A high plateau.');
  });
});

describe('clue texts in the data', () => {
  it.each(['urban_fact_clue', 'peak_smog_season', 'cryptic_clue'] as const)('%s never names the answer', (field) => {
    expect(cities.filter((city) => leaksCity(city[field] ?? '', city)).map((city) => city.id)).toEqual([]);
  });
});
