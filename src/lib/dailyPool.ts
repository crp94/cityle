import dailyPool from '../data/daily-pool.json';

/**
 * The cities the daily and the marathon draw from, kept apart from the catalogue on purpose:
 * adding, removing or reordering catalogue cities must never move a puzzle.
 *
 * Every day belongs to a cycle, in which each city comes up once. The order of a cycle is a fixed
 * shuffle of the groups that have joined by then, so past days depend only on this list.
 *
 * To add cities, append a group whose `fromCycle` is a cycle that has not started yet. Never edit,
 * reorder or remove an id in a group whose cycle has started. The ids stand in catalogue order, not in
 * the order they will be played, so the file does not give future answers away.
 */
export interface DailyPoolGroup {
  fromCycle: number;
  cityIds: string[];
}

export const DAILY_POOL: DailyPoolGroup[] = dailyPool;

export function poolForCycle(cycle: number, pool: DailyPoolGroup[] = DAILY_POOL): string[] {
  return pool.filter((group) => group.fromCycle <= cycle).flatMap((group) => group.cityIds);
}

export interface CycleInfo {
  /** 1 for the first cycle. */
  cycle: number;
  /** 1 for the first day of the cycle. */
  position: number;
  poolSize: number;
  firstDay: number;
  lastDay: number;
}

export function getCycleInfo(dailyNumber: number, pool: DailyPoolGroup[] = DAILY_POOL): CycleInfo {
  const day = Math.max(1, Math.floor(dailyNumber));
  let cycle = 1;
  let firstDay = 1;
  let poolSize = poolForCycle(cycle, pool).length;
  if (!poolSize) throw new Error('The daily pool is empty');
  while (day >= firstDay + poolSize) {
    firstDay += poolSize;
    cycle += 1;
    poolSize = poolForCycle(cycle, pool).length;
  }
  return { cycle, position: day - firstDay + 1, poolSize, firstDay, lastDay: firstDay + poolSize - 1 };
}

function seededRandom(seed: number): number {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** The same seed and list always give the same order. */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed += 1;
    const swapIndex = Math.floor(seededRandom(seed) * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function findPoolCity<T extends { id: string }>(cities: T[], id: string): T {
  const city = cities.find((candidate) => candidate.id === id);
  if (!city) throw new Error(`"${id}" is in the daily pool but not in the catalogue`);
  return city;
}
