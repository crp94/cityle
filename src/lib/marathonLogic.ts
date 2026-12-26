import { localeUrl } from './locales';
import type { Locale } from './i18n';
import { DAILY_POOL, findPoolCity, getCycleInfo, poolForCycle, seededShuffle, type DailyPoolGroup } from './dailyPool';
import { getDailyGameNumber } from './gameLogic';
import { City, GuessResult, MarathonState } from './types';

/**
 * Marathon resets on the same UTC day as Daily mode, so this delegates
 * directly to the existing epoch/day-boundary logic in gameLogic.ts rather
 * than duplicating it.
 */
export function getMarathonNumber(date: Date = new Date()): number {
  return getDailyGameNumber(date);
}

// Distinct multiplier/offset from getDailyTargetCity's seed formula
// (`cycle * 7919 + 42`) in gameLogic.ts, so a given day's Marathon sequence
// isn't just a prefix of that same day's Daily rotation. Both large,
// unrelated constants relative to Daily's.
const MARATHON_SEED_MULTIPLIER = 1_000_003;
const MARATHON_SEED_OFFSET = 424_242;

/** The cities of a day's marathon: the same for every player, drawn from the daily pool of that day's cycle. */
export function getMarathonCities(
  marathonNumber: number,
  cities: City[],
  count: number = 5,
  pool: DailyPoolGroup[] = DAILY_POOL
): City[] {
  const { cycle } = getCycleInfo(marathonNumber, pool);
  const seed = Math.floor(marathonNumber) * MARATHON_SEED_MULTIPLIER + MARATHON_SEED_OFFSET;
  return seededShuffle(poolForCycle(cycle, pool), seed)
    .slice(0, Math.max(1, Math.floor(count)))
    .map((id) => findPoolCity(cities, id));
}

/** Max guesses per round (mirrors GameState.maxGuesses' default of 6). */
export const MARATHON_MAX_GUESSES_PER_ROUND = 6;

/**
 * Penalty applied to a round's score when it wasn't solved
 * (maxGuesses + 1) — always worse than any real guess count.
 */
export const MARATHON_UNSOLVED_PENALTY = MARATHON_MAX_GUESSES_PER_ROUND + 1;

/**
 * Sum of guessesUsed across all rounds; any round where `won` is false
 * contributes MARATHON_UNSOLVED_PENALTY (7) regardless of its actual
 * guessesUsed value, so an unsolved round is always scored worse than a
 * real 6-guess solve.
 */
export function computeMarathonScore(roundResults: MarathonState['roundResults']): number {
  return roundResults.reduce(
    (total, round) => total + (round.won ? round.guessesUsed : MARATHON_UNSOLVED_PENALTY),
    0
  );
}

/**
 * Builds one emoji-summary row per round, approximating the same
 * closeness-based box logic generateShareText (gameLogic.ts) uses per guess
 * — continent/country match, exact population, exact PM2.5, Köppen
 * closeness — applied to the round's final guess, plus a solved/unsolved
 * marker. Not a literal re-export since generateShareText's per-row logic
 * isn't factored out as its own function in gameLogic.ts.
 */
function formatRoundRow(round: MarathonState['roundResults'][number]): string {
  const lastGuess: GuessResult | undefined = round.guesses[round.guesses.length - 1];

  if (round.won) {
    return `🟩🟩🟩🎯 SOLVED! (${round.guessesUsed}/${MARATHON_MAX_GUESSES_PER_ROUND})`;
  }

  if (!lastGuess) {
    return `⬛⬛⬛⬛ ❌ (0/${MARATHON_MAX_GUESSES_PER_ROUND})`;
  }

  const continentBox = lastGuess.continentMatch
    ? lastGuess.countryMatch
      ? '🟩'
      : '🟨'
    : '⬛';
  const popBox = lastGuess.populationComp.status === 'exact' ? '🟩' : '⬛';
  const pmBox = lastGuess.pm25Comp.status === 'exact' ? '🟩' : '⬛';
  const koppenBox =
    lastGuess.koppenComp.status === 'exact'
      ? '🟩'
      : lastGuess.koppenComp.status === 'same-subtype' ||
          lastGuess.koppenComp.status === 'same-group'
        ? '🟨'
        : '⬛';

  return `${continentBox}${popBox}${pmBox}${koppenBox} ❌ (${round.guessesUsed}/${MARATHON_MAX_GUESSES_PER_ROUND})`;
}

/**
 * Generates a shareable Wordle-like text summary for a completed marathon,
 * following the same title-line + emoji-rows + link pattern as
 * generateShareText (gameLogic.ts): a title line with the total score out
 * of `rounds * MARATHON_MAX_GUESSES_PER_ROUND`, one row per city round, then
 * the same closing link.
 */
export function generateMarathonShareText(
  marathonNumber: number,
  roundResults: MarathonState['roundResults'],
  locale: Locale = 'en'
): string {
  const score = computeMarathonScore(roundResults);
  // Worst-case per round is MARATHON_UNSOLVED_PENALTY (7), not
  // MARATHON_MAX_GUESSES_PER_ROUND (6) — using the latter here let an
  // all-losses run display a score higher than its own stated maximum
  // (e.g. "35/30"), which is self-contradictory in a "score/max" display.
  const maxScore = roundResults.length * MARATHON_UNSOLVED_PENALTY;
  const title = `🏙️ Cityle Marathon #${marathonNumber} — ${score}/${maxScore}`;

  const rows = roundResults.map(formatRoundRow);

  return `${title}\n\n${rows.join('\n')}\n\n${localeUrl(locale)}`;
}
