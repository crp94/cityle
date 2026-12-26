'use client';

import Image from 'next/image';
import { BarChart3, CalendarDays, Flame, Heart, HelpCircle, RotateCcw, Swords, Zap } from 'lucide-react';
import { ExploreMenu } from './ExploreMenu';
import { PhoneMenu } from './PhoneMenu';
import { Locale, Translations } from '../lib/i18n';
import { Difficulty, GameMode, GameStats, Rules } from '../lib/types';

interface HeaderProps {
  mode: GameMode;
  dailyNumber: number;
  archiveDayNumber: number | null;
  onToggleMode: (mode: GameMode) => void;
  onOpenStats: () => void;
  onOpenHelp: () => void;
  onOpenArchive: () => void;
  onNewUnlimitedGame: () => void;
  // Phase 4, Workstream Y: mirrors onNewUnlimitedGame for the new Photo
  // pill's reroll button — optional so this stays a purely additive prop
  // for any other Header caller that hasn't wired Photo mode in.
  onNewPhotoGame?: () => void;
  stats: GameStats;
  difficulty: Difficulty;
  onToggleDifficulty: () => void;
  difficultyLocked: boolean;
  livesMode: boolean;
  onToggleLives: () => void;
  livesLocked: boolean;
  rules: Rules;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  t: Translations;
}

export const Header = ({
  mode,
  dailyNumber,
  archiveDayNumber,
  onToggleMode,
  onOpenStats,
  onOpenHelp,
  onOpenArchive,
  onNewUnlimitedGame,
  onNewPhotoGame,
  stats,
  difficulty,
  onToggleDifficulty,
  difficultyLocked,
  livesMode,
  onToggleLives,
  livesLocked,
  rules,
  locale,
  onChangeLocale,
  t,
}: HeaderProps) => {
  const streakValue = mode === 'unlimited' ? stats.unlimited.currentRun : stats.currentStreak;

  const hardModeHint = rules === 'climate' ? t.hardModeClimateHint : t.difficultyToggleHint;

  const difficultyHint = difficultyLocked ? t.difficultyLockedHint : hardModeHint;
  const livesHint = livesLocked ? t.livesModeLockedHint : t.livesModeToggleHint;

  return (
  <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0C10]/96 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl items-center gap-1.5 px-3 py-2 lg:flex-wrap lg:justify-between lg:gap-x-3 lg:gap-y-2 sm:px-5 lg:py-2.5">
      <div className="flex shrink-0 items-center gap-2.5">
        <Image src="/cityle-logo.png" alt="" width={38} height={38} priority className="h-9 w-9 object-contain" />
        <div>
          <span className="sr-only font-mono text-xl font-bold tracking-[-0.08em] text-[#eef1f3] lg:not-sr-only lg:block">{t.appName}</span>
          <span className="hidden text-[0.68rem] text-[#8f9dac] lg:block">{t.headerTagline}</span>
        </div>
      </div>

      <select
        aria-label={t.gameModeLabel}
        value={mode}
        onChange={(event) => onToggleMode(event.target.value as GameMode)}
        className="mr-auto h-11 min-w-0 max-w-64 flex-1 rounded border border-[#2a3340] bg-[#10151c] px-2 text-base font-semibold text-[#eef1f3] focus:border-[#3FD17C] focus:outline-none lg:hidden"
      >
        {/* Modes that are opened from elsewhere, so that the box never names the wrong one. */}
        {mode === 'archive' && <option value="archive" hidden>{t.archiveDayLabel.replace('{n}', String(archiveDayNumber ?? ''))}</option>}
        {mode === 'challenge' && <option value="challenge" hidden>{t.challengeModeLabel}</option>}
        <option value="daily">{t.daily} #{dailyNumber}</option>
        <option value="unlimited">{t.unlimited}</option>
        <option value="photo">{t.photo}</option>
      </select>

      <nav aria-label={t.gameModeLabel} className="hidden flex-wrap items-center gap-1.5 lg:flex">
        <div className="flex rounded-md border border-[#2a3340] bg-[#10151c] p-1">
          <button
            onClick={() => onToggleMode('daily')}
            aria-pressed={mode === 'daily'}
            className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${mode === 'daily' ? 'bg-[#F4F6F8] text-[#0A0C10]' : 'text-[#96a3af] hover:text-white'}`}
          >
            {t.daily} #{dailyNumber}
          </button>
          <button
            onClick={() => onToggleMode('unlimited')}
            aria-pressed={mode === 'unlimited'}
            className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${mode === 'unlimited' ? 'bg-[#F4F6F8] text-[#0A0C10]' : 'text-[#96a3af] hover:text-white'}`}
          >
            {t.unlimited}
          </button>
          <button
            onClick={() => onToggleMode('photo')}
            aria-pressed={mode === 'photo'}
            className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${mode === 'photo' ? 'bg-[#F4F6F8] text-[#0A0C10]' : 'text-[#96a3af] hover:text-white'}`}
          >
            {t.photo}
          </button>
        </div>
        <button
          type="button"
          onClick={onOpenArchive}
          aria-label={t.openArchiveLabel}
          title={t.openArchiveLabel}
          className="icon-button shrink-0"
        >
          <CalendarDays className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onToggleDifficulty}
          disabled={difficultyLocked}
          aria-pressed={difficulty === 'hard'}
          aria-label={difficultyHint}
          title={difficultyHint}
          className={`shrink-0 flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-semibold transition-colors border disabled:cursor-not-allowed disabled:opacity-40 ${
            difficulty === 'hard'
              ? 'border-[#FFB238]/60 bg-[#FFB238]/15 text-[#FFB238]'
              : 'border-[#2a3340] bg-[#10151c] text-[#96a3af] hover:text-white'
          }`}
        >
          <Swords className="h-3.5 w-3.5" />{' '}
          <span className="hidden lg:inline">{difficulty === 'hard' ? t.difficultyHard : t.difficultyStandard}</span>
        </button>
        <button
          type="button"
          onClick={onToggleLives}
          disabled={livesLocked}
          aria-pressed={livesMode}
          aria-label={livesHint}
          title={livesHint}
          className={`shrink-0 flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-semibold transition-colors border disabled:cursor-not-allowed disabled:opacity-40 ${
            livesMode
              ? 'border-[#FF4D4D]/60 bg-[#FF4D4D]/15 text-[#FF4D4D]'
              : 'border-[#2a3340] bg-[#10151c] text-[#96a3af] hover:text-white'
          }`}
        >
          <Heart className="h-3.5 w-3.5" />{' '}
          <span className="hidden lg:inline">{livesMode ? t.livesModeOn : t.livesModeOff}</span>
        </button>
      </nav>

      <div className="flex shrink-0 items-center gap-1.5">
        {(mode === 'unlimited' || mode === 'photo') && (
          <button
            onClick={mode === 'photo' ? onNewPhotoGame : onNewUnlimitedGame}
            aria-label={t.nextRandom}
            title={t.nextRandom}
            className="icon-button"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
        {streakValue > 0 && (
          <span className="hidden items-center gap-1 text-xs font-semibold text-[#FFB238] lg:inline-flex">
            {mode === 'unlimited' ? <Zap className="h-4 w-4" /> : <Flame className="h-4 w-4" />} {streakValue}
          </span>
        )}
        <div className="hidden lg:block"><ExploreMenu t={t} /></div>
        <label className="sr-only" htmlFor="locale">{t.languageLabel}</label>
        <select
          id="locale"
          value={locale}
          onChange={(event) => onChangeLocale(event.target.value as Locale)}
          className="hidden h-9 rounded border border-[#2a3340] bg-[#10151c] px-2 text-xs font-semibold uppercase text-[#b8c2cb] focus:border-[#3FD17C] focus:outline-none lg:block"
        >
          <option value="en">EN</option>
          <option value="es">ES</option>
          <option value="it">IT</option>
        </select>
        <button onClick={onOpenStats} aria-label={t.statisticsLabel} className="icon-button"><BarChart3 className="h-4 w-4" /></button>
        <span className="hidden lg:block"><button onClick={onOpenHelp} aria-label={t.howToPlay} className="icon-button"><HelpCircle className="h-4 w-4" /></button></span>
        <PhoneMenu
          switches={[
            { icon: Swords, label: difficultyHint, isOn: difficulty === 'hard', isLocked: difficultyLocked, onToggle: onToggleDifficulty },
            { icon: Heart, label: livesHint, isOn: livesMode, isLocked: livesLocked, onToggle: onToggleLives },
          ]}
          locale={locale}
          onChangeLocale={onChangeLocale}
          onOpenArchive={onOpenArchive}
          onOpenHelp={onOpenHelp}
          t={t}
        />
      </div>
    </div>
  </header>
  );
};
