import { describe, expect, it } from 'vitest';
import citiesData from '../data/curated-cities.json';
import { searchCities } from './citySearch';
import type { City } from './types';

const cities = citiesData as City[];
const names = (query: string, excluded: string[] = []) => searchCities(cities, query, excluded).map((c) => c.name);

describe('searchCities', () => {
  it.each([['bogota', 'Bogotá'], ['SAO PAULO', 'São Paulo'], ['belem', 'Belém'], ['zürich', 'Zurich']])(
    'finds %s',
    (query, name) => expect(names(query)[0]).toBe(name)
  );
  it('puts names that start with the query first', () => {
    const [first] = names('lima');
    expect(first).toBe('Lima');
  });
  it('finds cities by country', () => {
    expect(names('spain')).toContain('Madrid');
  });
  it('leaves out guessed cities and ignores blank input', () => {
    const madrid = cities.find((c) => c.name === 'Madrid')!;
    expect(names('madrid', [madrid.id])).not.toContain('Madrid');
    expect(names('  ')).toEqual([]);
  });
});
