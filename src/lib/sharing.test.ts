import { describe, expect, it } from 'vitest';
import { getDateForDailyNumber } from './gameLogic';
import { decodeMultiRoundResult, encodeMultiRoundResult } from './multiRoundResultEncoding';
import { decodeResult, encodeResult } from './resultEncoding';
import { scramble, unscramble } from './shareCode';
import { marathonHidesAnswers, resultHidesAnswer } from './spoilers';

describe('share codes', () => {
  it('round-trips and rejects tampering', () => {
    const code = scramble('d.12.madrid-es.rome-it');
    expect(unscramble(code)).toBe('d.12.madrid-es.rome-it');
    expect(unscramble(`${code.slice(0, -2)}AA`)).not.toBe('d.12.madrid-es.rome-it');
    expect(unscramble('%%%')).toBeNull();
  });
  it('does not show the city in a result link, and still reads old links', () => {
    const encoded = encodeResult('daily', 12, 'madrid-es', ['rome-it', 'madrid-es']);
    expect(encoded).not.toContain('madrid');
    const expected = { mode: 'daily', dailyNumber: 12, targetId: 'madrid-es', guessIds: ['rome-it', 'madrid-es'] };
    expect(decodeResult(encoded)).toMatchObject(expected);
    expect(decodeResult('v1.d.12.madrid-es.rome-it_madrid-es')).toMatchObject(expected);
  });
  it('does the same for marathon links', () => {
    const run = { kind: 'marathon' as const, collectionId: '12', rounds: [{ targetId: 'madrid-es', guessIds: ['rome-it'] }] };
    const encoded = encodeMultiRoundResult(run);
    expect(encoded).not.toContain('madrid');
    expect(decodeMultiRoundResult(encoded)).toEqual(run);
    expect(decodeMultiRoundResult('mv1.m.12.madrid-es_rome-it')).toEqual(run);
  });
});

describe('spoilers', () => {
  const day12 = getDateForDailyNumber(12);
  it('hides a daily until its day is over', () => {
    expect(resultHidesAnswer({ mode: 'daily', dailyNumber: 12 }, day12)).toBe(true);
    expect(resultHidesAnswer({ mode: 'daily', dailyNumber: 11 }, day12)).toBe(false);
    expect(marathonHidesAnswers(12, day12)).toBe(true);
    expect(marathonHidesAnswers(11, day12)).toBe(false);
  });
  it('always hides a challenge and never hides practice games', () => {
    expect(resultHidesAnswer({ mode: 'challenge', dailyNumber: 1 }, day12)).toBe(true);
    expect(resultHidesAnswer({ mode: 'unlimited', dailyNumber: 99 }, day12)).toBe(false);
  });
});
