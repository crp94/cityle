import { climateMatchPct } from './climateMatch';
import { calculateDistanceKm } from './geo';
import type { City } from './types';

/** Upper limits of the distance bands, in km. Farther than the last one is a band of its own. */
export const DISTANCE_BANDS_KM = [1000, 3000, 6000, 10000];

/** What the mystery city is, compared with the guess. */
export type Comparison = 'more' | 'less' | 'similar';

export interface ClimateFeedback {
  matchPct: number;
  /** Index into DISTANCE_BANDS_KM, or its length when farther than all of them. */
  distanceBand: number;
  warmer: Comparison;
  wetter: Comparison;
  bigger: Comparison;
}

const SIMILAR_TEMP_C = 1.5;
const SIMILAR_RAIN_RATIO = 1.25;
const SIMILAR_SIZE_RATIO = 1.5;

function compare(difference: number, tolerance: number): Comparison {
  return Math.abs(difference) <= tolerance ? 'similar' : difference > 0 ? 'more' : 'less';
}

const compareRatio = (target: number, guess: number, ratio: number) =>
  compare(Math.log(Math.max(target, 1) / Math.max(guess, 1)), Math.log(ratio));

export function climateMatch(a: City, b: City): number {
  const monthly = ({ lat, monthly_temps_c, monthly_precip_mm }: City) => ({
    lat,
    temps: monthly_temps_c,
    rain: monthly_precip_mm,
  });
  const match = climateMatchPct(monthly(a), monthly(b));
  // Two cities can round up to 100, which would read as the answer.
  return a.id === b.id ? 100 : Math.min(match, 99);
}

/** How many of the five squares in a shared row a wrong guess fills. */
export const matchSquares = (matchPct: number) => Math.min(4, Math.round(matchPct / 20));

/**
 * Lives mode: a match below this costs a life. Matches run lower than distance
 * closeness, so this keeps the share of guesses that cost one about the same.
 */
export const LIVES_MODE_MATCH_THRESHOLD = 20;

export function climateFeedback(guess: City, target: City): ClimateFeedback {
  const km = calculateDistanceKm(guess.lat, guess.lng, target.lat, target.lng);
  const band = DISTANCE_BANDS_KM.findIndex((limit) => km < limit);
  return {
    matchPct: climateMatch(guess, target),
    distanceBand: band === -1 ? DISTANCE_BANDS_KM.length : band,
    warmer: compare(target.temp_mean_annual_c - guess.temp_mean_annual_c, SIMILAR_TEMP_C),
    wetter: compareRatio(target.precip_annual_mm, guess.precip_annual_mm, SIMILAR_RAIN_RATIO),
    bigger: compareRatio(target.population_metro, guess.population_metro, SIMILAR_SIZE_RATIO),
  };
}

/** Points each clue costs. Clues that nearly give the city away cost the most. */
export const CLUE_COSTS = {
  peopleEconomy: 5,
  mobilityForm: 5,
  '2050Outlook': 5,
  climateAir: 10,
  builtUpMap: 10,
  riddle: 20,
  place: 20,
} as const;

export type PaidClue = keyof typeof CLUE_COSTS;
export const PAID_CLUES = Object.keys(CLUE_COSTS) as PaidClue[];

export const MAX_POINTS = 100;
const WRONG_GUESS_COST = 10;
const MIN_WIN_POINTS = 10;

/** Clues cost double in hard mode. */
export const clueCost = (clue: PaidClue, isHard: boolean) => CLUE_COSTS[clue] * (isHard ? 2 : 1);

/** Points a win is worth after `wrongGuesses` misses with these clues open. */
export function pointsLeft(wrongGuesses: number, clues: Iterable<string>, isHard: boolean): number {
  let points = MAX_POINTS - wrongGuesses * WRONG_GUESS_COST;
  const open = new Set(clues);
  for (const clue of PAID_CLUES) if (open.has(clue)) points -= clueCost(clue, isHard);
  return Math.max(points, MIN_WIN_POINTS);
}
