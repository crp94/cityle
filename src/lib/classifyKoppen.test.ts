import { describe, expect, it } from 'vitest';
import { classifyKoppen } from './classifyKoppen';

const flat = (value: number) => new Array<number>(12).fill(value);
/** A year running from `winter` in January to `summer` in July. */
const seasonal = (winter: number, summer: number) =>
  Array.from({ length: 12 }, (_, month) => winter + ((summer - winter) * (1 - Math.cos((month / 6) * Math.PI))) / 2);

describe('classifyKoppen', () => {
  it.each([
    ['Af', flat(27), flat(200), 1],
    ['Aw', flat(27), seasonal(0, 300), 10],
    ['BWh', seasonal(14, 35), flat(5), 25],
    ['BWk', seasonal(-8, 25), flat(5), 40],
    ['BSk', seasonal(0, 24), flat(25), 40],
    ['Csa', seasonal(8, 26), seasonal(110, 5), 38],
    ['Cfb', seasonal(4, 18), flat(60), 51],
    ['Cwa', seasonal(12, 28), seasonal(10, 300), 25],
    ['Dfb', seasonal(-8, 19), flat(55), 56],
    ['Dwa', seasonal(-15, 24), seasonal(3, 160), 43],
    ['Dfc', seasonal(-20, 13), flat(40), 65],
    ['ET', seasonal(-15, 8), flat(30), 70],
    ['EF', seasonal(-40, -5), flat(10), 80],
  ])('finds %s', (code, temps, precip, latitude) => {
    expect(classifyKoppen(temps, precip, latitude)).toBe(code);
  });

  it('swaps the seasons south of the equator', () => {
    // Warm, dry January and cool, wet July: a Mediterranean climate in the south.
    expect(classifyKoppen(seasonal(24, 13), seasonal(8, 170), -32)).toBe('Csa');
  });

  it('rejects incomplete years', () => {
    expect(() => classifyKoppen([1], [1], 0)).toThrow();
  });
});
