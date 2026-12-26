import { getDailyGameNumber } from './gameLogic';
import type { GameMode } from './types';

/**
 * True while a shared result could still spoil somebody's game: today's daily
 * (UTC, like the puzzle itself), and any challenge, whose whole point is that
 * the next person has not found the city yet.
 */
export function resultHidesAnswer(
  result: { mode: GameMode; dailyNumber: number },
  now: Date = new Date()
): boolean {
  if (result.mode === 'challenge') return true;
  return result.mode === 'daily' && result.dailyNumber >= getDailyGameNumber(now);
}

/** Same rule for a marathon run: its cities stay hidden until its day is over. */
export function marathonHidesAnswers(marathonNumber: number, now: Date = new Date()): boolean {
  return marathonNumber >= getDailyGameNumber(now);
}
