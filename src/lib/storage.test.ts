import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  archiveFinishedDaily,
  getArchiveCompletionMap,
  getLiveStreak,
  getPlayerStats,
  getSettings,
  recordDailyResult,
  saveSettings,
} from './storage';
import type { GameState } from './types';

beforeEach(() => {
  const store = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  };
  vi.stubGlobal('localStorage', localStorage);
  vi.stubGlobal('window', { localStorage });
});

describe('getSettings', () => {
  it('gives players from before the climate rules those rules, and keeps their other choices', () => {
    localStorage.setItem('cityle_settings_v1', JSON.stringify({ difficulty: 'hard', livesMode: true }));
    expect(getSettings()).toEqual({ difficulty: 'hard', livesMode: true, rules: 'climate' });
  });
  it('remembers the classic rules', () => {
    saveSettings({ ...getSettings(), rules: 'classic' });
    expect(getSettings().rules).toBe('classic');
  });
});

describe('getLiveStreak', () => {
  const stats = { currentStreak: 5, lastPlayedDate: '2026-12-10' };
  it('holds today and the day after, then ends', () => {
    expect(getLiveStreak(stats, '2026-12-10')).toBe(5);
    expect(getLiveStreak(stats, '2026-12-11')).toBe(5);
    expect(getLiveStreak(stats, '2026-12-12')).toBe(0);
  });
});

describe('recordDailyResult', () => {
  it('lets the next daily count when the last one ended after midnight', () => {
    recordDailyResult(true, 3, '2026-12-10');
    recordDailyResult(true, 4, '2026-12-11');
    expect(getPlayerStats().currentStreak).toBe(2);
    expect(getPlayerStats().played).toBe(2);
  });
  it('counts each puzzle once and ignores older ones', () => {
    recordDailyResult(true, 3, '2026-12-10');
    recordDailyResult(true, 3, '2026-12-10');
    recordDailyResult(false, 6, '2026-12-09');
    expect(getPlayerStats().played).toBe(1);
    expect(getPlayerStats().currentStreak).toBe(1);
  });
});

describe('archiveFinishedDaily', () => {
  const daily = { mode: 'daily', dailyNumber: 7, status: 'won', guesses: [] } as unknown as GameState;
  it('marks a finished daily as played, once, and skips unfinished ones', () => {
    archiveFinishedDaily({ ...daily, dailyNumber: 8, status: 'playing' });
    archiveFinishedDaily(daily);
    archiveFinishedDaily({ ...daily, status: 'lost' });
    expect(getArchiveCompletionMap()).toEqual({ 7: 'won' });
  });
});
