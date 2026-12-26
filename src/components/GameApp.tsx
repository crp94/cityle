'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { Database, Globe2, Heart, Trophy } from 'lucide-react';
import citiesData from '../data/curated-cities.json';
import { CityPhoto } from './CityPhoto';
import { ClimateGuesses } from './ClimateGuesses';
import { ClimateStripes, StripesLegend } from './ClimateStripes';
import { ClueShop } from './ClueShop';
import { ComparisonMatrix } from './ComparisonMatrix';
import { Dossier, toClueCategorySet, type ClueCategory } from './Dossier';
import { Header } from './Header';
import { ArchiveModal } from './Modals/ArchiveModal';
import { HelpModal } from './Modals/HelpModal';
import { StatsModal } from './Modals/StatsModal';
import { VictoryModal } from './Modals/VictoryModal';
import { WelcomeModal } from './Modals/WelcomeModal';
import { MissionBriefing } from './MissionBriefing';
import { RobinsonMap } from './RobinsonMap';
import { RulesPicker } from './RulesPicker';
import { SearchInput } from './SearchInput';
import { createDefaultAchievementsState, evaluateAchievements } from '../lib/achievements';
import {
  evaluateGuess,
  getDailyGameNumber,
  getDailyTargetCity,
  getDateForDailyNumber,
  isDayAgnosticMode,
  LIVES_MODE_START_COUNT,
  shouldLoseLife,
} from '../lib/gameLogic';
import { climateMatch, CLUE_COSTS, LIVES_MODE_MATCH_THRESHOLD, pointsLeft, type PaidClue } from '../lib/climateRules';
import { getTranslation, Locale } from '../lib/i18n';
import {
  archiveFinishedDaily,
  createDefaultStats,
  getAchievementsState,
  getArchiveState,
  getLastSavedDaily,
  getLiveStreak,
  getPlayerStats,
  getSavedChallengeState,
  getSavedDailyState,
  getSavedPhotoState,
  getSavedUnlimitedState,
  getSettings,
  hasSeenWelcome,
  markWelcomeSeen,
  recordDailyResult,
  recordUnlimitedResult,
  saveAchievementsState,
  saveArchiveState,
  saveChallengeState,
  saveDailyState,
  savePhotoState,
  saveSettings,
  saveUnlimitedState,
} from '../lib/storage';
import { City, Difficulty, GameMode, GameState, GameStats, GameStatus, GuessResult, Rules } from '../lib/types';
import { cityName } from '../lib/placeNames';

const cities = citiesData as City[];
const MAX_GUESSES = 6;

function randomCity(previousId?: string): City {
  const available = cities.filter((city) => city.id !== previousId);
  return available[Math.floor(Math.random() * available.length)] ?? cities[0];
}

interface GameAppProps {
  // Both are unused/undefined by default and byte-for-byte inert unless set —
  // wired up by Workstream J (challenge links, /challenge/[code]/page.tsx).
  // When set, GameApp skips daily-target/localStorage logic entirely, seeds
  // targetCity from challengeTargetCity, and reads/writes the single-slot
  // challenge save via getSavedChallengeState/saveChallengeState instead of
  // the daily one.
  forcedMode?: 'challenge';
  challengeTargetCity?: City;
  /**
   * The puzzle day the server rendered. The first client render must use the same
   * number, or React discards the page; the mount effect then moves on to today.
   */
  initialDailyNumber?: number;
}

const isoDateOf = (dailyNumber: number) => getDateForDailyNumber(dailyNumber).toISOString().slice(0, 10);
const freshLives = () => (getSettings().livesMode ? LIVES_MODE_START_COUNT : undefined);

const isPaidClue = (clue: string): clue is PaidClue => clue in CLUE_COSTS;

/** The clues paid for in a saved climate game. */
function savedPaidClues(saved: GameState | null | undefined): PaidClue[] {
  return saved?.rules === 'climate' ? (saved.unlockedClueCategories ?? []).filter(isPaidClue) : [];
}

/** A game keeps the rules it started with. Before its first guess or paid clue it follows the settings. */
function rulesFor(
  saved: GameState | null | undefined
): { rules: Rules; difficulty: Difficulty; lives: number | undefined } {
  const settings = getSettings();
  if (!saved || (!saved.guesses.length && !savedPaidClues(saved).length)) {
    return { rules: settings.rules, difficulty: settings.difficulty, lives: freshLives() };
  }
  return {
    rules: saved.rules ?? 'classic',
    difficulty: saved.difficulty ?? settings.difficulty,
    lives: saved.livesRemaining,
  };
}

export function GameApp({ forcedMode, challengeTargetCity, initialDailyNumber }: GameAppProps = {}) {
  const isChallenge = forcedMode === 'challenge' && !!challengeTargetCity;

  const [locale, setLocale] = useState<Locale>('en');
  const [mode, setMode] = useState<GameMode>(() => (isChallenge ? 'challenge' : 'daily'));
  const [dailyNumber, setDailyNumber] = useState<number>(() => initialDailyNumber ?? getDailyGameNumber());
  const [archiveDayNumber, setArchiveDayNumber] = useState<number | null>(null);
  const [targetCity, setTargetCity] = useState<City>(() =>
    isChallenge ? (challengeTargetCity as City) : getDailyTargetCity(cities, dailyNumber)
  );
  // Starts at the safe SSR-matching default and is corrected post-mount in the effect below (same
  // deferred pattern as locale/stats/achievements) — a real hydration-mismatch bug, previously
  // fixed by reading getSettings().difficulty synchronously here instead, since SSR has no
  // localStorage: the server always renders 'standard', but the client's first hydration pass
  // already has localStorage access, so a previously-saved 'hard' would render immediately and
  // diverge from the server-rendered HTML (React then discards and regenerates the whole tree,
  // the exact "Recoverable Error" Next.js's dev overlay flags). That synchronous-read fix was only
  // needed because Dossier.tsx's unlock state used to be keyed on city.id alone: a static
  // 'standard' default corrected a frame later left Hard Mode games permanently stuck with
  // Climate & Air pre-unlocked for the rest of that game. Dossier's key now also includes
  // difficulty/isPhotoMode (see Dossier.tsx), so it cleanly remounts when this corrects a frame
  // after mount — which is what makes the safe deferred pattern correct here again.
  const [difficulty, setDifficulty] = useState<Difficulty>('standard');
  const [rules, setRules] = useState<Rules>('climate');
  /** Clues paid for in a climate game, in the order they were opened. */
  const [openClues, setOpenClues] = useState<PaidClue[]>([]);
  // Lives mode (GameSettings.livesMode in storage.ts): resolved once per fresh game exactly
  // like difficulty above, and re-resolved the same way whenever a fresh/resumed game is set
  // up elsewhere in this file (startNewUnlimitedGame, startNewPhotoGame, handleToggleMode,
  // handleSelectArchiveDay, and the mount-effect resume below) — never re-read mid-game.
  // undefined means Lives mode is off for this run, in which case the shouldLoseLife/decrement
  // logic in handleSelectCity is a no-op.
  // Starts undefined and is corrected in the mount effect, like difficulty above.
  const [livesRemaining, setLivesRemaining] = useState<number | undefined>(undefined);
  // Set once the player picks a mode or an archive day. The mount effect restores the
  // daily a frame after load and must not write it over a game started in between.
  const hasSwitchedGame = useRef(false);
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [status, setStatus] = useState<GameStatus>('playing');
  // Mirrors Dossier's "Choose Your Clue" token economy (GameState.
  // unlockedClueCategories/.bankedTokenCount) so it can be (a) threaded back
  // into Dossier as a resume seed and (b) folded into the next save call.
  // undefined means "no seed for the game currently on screen" — either a
  // genuinely fresh game (Dossier falls back to its own default) or an old
  // save from before this field existed (same fallback, for the same
  // reason). Updated via handleTokenStateChange (fired by Dossier itself)
  // and reset via resumeTokenEconomy below every time a fresh/resumed game
  // is set up elsewhere in this file — never derived any other way.
  const [tokenEconomy, setTokenEconomy] = useState<
    { unlockedCategories: Set<ClueCategory>; bankedTokenCount: number } | undefined
  >(undefined);
  // Bumped every time resumeTokenEconomy (below) resolves a fresh/resumed
  // token-economy baseline for the city currently on screen. Threaded to
  // Dossier as `resumeGeneration`, purely to force it to remount and pick up
  // the corresponding tokenEconomy seed above — see that prop's comment on
  // DossierProps for why this is needed on top of city.id/difficulty
  // already being part of Dossier's remount key.
  const [resumeGeneration, setResumeGeneration] = useState(0);
  const [isVictoryModalOpen, setIsVictoryModalOpen] = useState(false);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState(false);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false);
  const [stats, setStats] = useState<GameStats>(() => createDefaultStats());
  const [achievements, setAchievements] = useState(() => createDefaultAchievementsState());
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);
  // Daily streak as it stood immediately before a loss resets it to 0 —
  // captured here (before recordDailyResult runs) so VictoryModal's
  // streak-aware loss subline can still name the streak that just broke.
  const [streakBeforeLoss, setStreakBeforeLoss] = useState<number>(0);
  const t = useMemo(() => getTranslation(locale), [locale]);
  const hasStarted = status !== 'playing' || guesses.length > 0 || openClues.length > 0;
  const isHard = difficulty === 'hard';
  const wrongGuesses = guesses.filter((guess) => !guess.isCorrect).length;
  const points = pointsLeft(wrongGuesses, openClues, isHard);

  function resumeRules(saved: GameState | null | undefined) {
    const { rules, difficulty, lives } = rulesFor(saved);
    setRules(rules);
    setDifficulty(difficulty);
    setLivesRemaining(lives);
  }

  // Resolves tokenEconomy/resumeGeneration together for whichever game is
  // about to be shown — called from every place in this file that already
  // resolves guesses/difficulty/livesRemaining for a fresh-or-resumed game
  // (the mount effect's daily/challenge branches, handleToggleMode's three
  // branches, handleSelectArchiveDay's two branches, and startNewUnlimited/
  // PhotoGame). `saved` is whatever GameState that call site already
  // determined is the relevant one to resume from — null/undefined for a
  // fresh game, exactly like the `validSaved`/`saved`/`savedDaily`-style
  // variables those call sites already use for guesses/difficulty.
  function resumeTokenEconomy(saved: GameState | null | undefined) {
    setOpenClues(savedPaidClues(saved));
    setTokenEconomy(
      saved?.unlockedClueCategories && saved.rules !== 'climate'
        ? {
            unlockedCategories: toClueCategorySet(saved.unlockedClueCategories) ?? new Set(),
            bankedTokenCount: saved.bankedTokenCount ?? 0,
          }
        : undefined
    );
    // Always bumped, even when nothing changed (e.g. a fresh game, or a
    // resumed game whose city.id/difficulty already differs and would force
    // a Dossier remount on its own) — one consistent mechanism is simpler
    // to reason about than trying to predict exactly when it's redundant,
    // and a redundant remount here is harmless (see DossierProps' comment).
    setResumeGeneration((generation) => generation + 1);
  }

  useEffect(() => {
    // dailyNumber/targetCity are already correct from lazy initial state (no flash to fix here) —
    // this effect restores what genuinely requires localStorage: locale, stats, achievements,
    // difficulty (see the safe-default comment on its useState above), and any in-progress daily
    // (or, in challenge mode, challenge) save (which may carry its own difficulty, set when that
    // game's first guess was made — see the branches below). Deferred one frame (matching the
    // app's existing localStorage-restore timing) so the batch of setState calls below doesn't
    // fire synchronously within the effect body.
    const frame = requestAnimationFrame(() => {
      let savedLocale: Locale | null = null;
      try {
        savedLocale = localStorage.getItem('cityle_locale') as Locale | null;
      } catch {
        // Storage may be unavailable in strict privacy modes.
      }

      setStats(getPlayerStats());
      setAchievements(getAchievementsState());

      if (savedLocale && ['en', 'es', 'it'].includes(savedLocale)) {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale;
      }

      if (isChallenge) {
        // Challenge mode (Workstream J) skips getDailyTargetCity/daily localStorage entirely and
        // resumes from the single-slot challenge save instead — but only when that save is for
        // *this* link's target city; a challenge link for a different city always starts fresh
        // (empty guesses, matching the lazy initial state above), never showing another
        // challenge's in-progress guesses.
        if (hasSwitchedGame.current) return;
        const savedChallenge = getSavedChallengeState();
        if (savedChallenge?.targetCityId === targetCity.id) {
          setGuesses(savedChallenge.guesses);
          setStatus(savedChallenge.status);
          resumeRules(savedChallenge);
          resumeTokenEconomy(savedChallenge);
        } else {
          // No in-progress save for this challenge's target city — still a fresh game, but
          // `difficulty`'s initial state is a hardcoded SSR-safe default (see its useState above),
          // not the player's real saved preference, so it needs the same correction a resumed
          // game gets above.
          resumeRules(null);
          resumeTokenEconomy(null);
        }
        return;
      }

      // The page may have been rendered (or cached) on an earlier day.
      const today = getDailyGameNumber();
      const todaysCity = getDailyTargetCity(cities, today);
      setDailyNumber(today);

      // Dailies finished before the archive recorded them live only in the daily slot.
      const lastDaily = getLastSavedDaily();
      if (lastDaily) archiveFinishedDaily(lastDaily);

      if (hasSwitchedGame.current) return;
      setTargetCity(todaysCity);
      const savedDaily = getSavedDailyState(today);
      if (savedDaily?.targetCityId === todaysCity.id) {
        setGuesses(savedDaily.guesses);
        setStatus(savedDaily.status);
        // A resumed game's own recorded difficulty takes precedence over the current settings
        // default (the player may have changed the global setting after this game started).
        resumeRules(savedDaily);
        resumeTokenEconomy(savedDaily);
      } else {
        // No in-progress save for today's puzzle — still a fresh game, but `difficulty`/
        // `livesRemaining`'s initial state is a hardcoded SSR-safe default, not the player's real
        // saved preference (see the useState comments above), so it needs the same correction a
        // resumed game gets above.
        resumeRules(null);
        resumeTokenEconomy(null);
      }
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // First-run onboarding (Phase 5, Workstream BB). Marks the flag the moment
  // the modal is shown, not on dismiss — so a player who closes the tab or
  // navigates away mid-modal never sees it re-trigger on a later visit.
  // Deferred via requestAnimationFrame, matching the mount effect above —
  // calling setState synchronously in the effect body trips the
  // react-hooks/set-state-in-effect lint rule.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!hasSeenWelcome()) {
        setIsWelcomeModalOpen(true);
        markWelcomeSeen();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function startNewUnlimitedGame() {
    const nextCity = randomCity(targetCity.id);
    const nextDifficulty = getSettings().difficulty;
    const nextLivesRemaining = freshLives();
    setTargetCity(nextCity);
    setGuesses([]);
    setStatus('playing');
    setRules(getSettings().rules);
    setDifficulty(nextDifficulty);
    setLivesRemaining(nextLivesRemaining);
    setIsVictoryModalOpen(false);
    setNewlyUnlockedBadges([]);
    // A brand-new game's token economy is exactly Dossier's own fresh-game
    // default — nothing to seed, and nothing stale from the previous game
    // should leak into this one (targetCity's change already forces a
    // Dossier remount, but tokenEconomy itself must still be reset, since
    // it's not re-derived from city.id).
    resumeTokenEconomy(null);
    saveUnlimitedState({
      mode: 'unlimited',
      dailyNumber: 0,
      targetCityId: nextCity.id,
      guesses: [],
      status: 'playing',
      maxGuesses: MAX_GUESSES,
      difficulty: nextDifficulty,
      livesRemaining: nextLivesRemaining,
      rules: getSettings().rules,
    });
  }

  // Photo mode (Workstream V): same free-repeat/random-city cadence as
  // Unlimited above — mirrors startNewUnlimitedGame byte-for-byte, just
  // swapping in the single-slot getSavedPhotoState/savePhotoState pair.
  function startNewPhotoGame() {
    const nextCity = randomCity(targetCity.id);
    const nextDifficulty = getSettings().difficulty;
    const nextLivesRemaining = freshLives();
    setTargetCity(nextCity);
    setGuesses([]);
    setStatus('playing');
    setRules(getSettings().rules);
    setDifficulty(nextDifficulty);
    setLivesRemaining(nextLivesRemaining);
    setIsVictoryModalOpen(false);
    setNewlyUnlockedBadges([]);
    // See the matching call in startNewUnlimitedGame above.
    resumeTokenEconomy(null);
    savePhotoState({
      mode: 'photo',
      dailyNumber: 0,
      targetCityId: nextCity.id,
      guesses: [],
      status: 'playing',
      maxGuesses: MAX_GUESSES,
      difficulty: nextDifficulty,
      livesRemaining: nextLivesRemaining,
      rules: getSettings().rules,
    });
  }

  function handleToggleMode(nextMode: GameMode) {
    if (nextMode === mode) return;
    hasSwitchedGame.current = true;
    setMode(nextMode);
    setArchiveDayNumber(null);
    setIsVictoryModalOpen(false);
    setNewlyUnlockedBadges([]);

    if (nextMode === 'daily') {
      const dailyCity = getDailyTargetCity(cities, dailyNumber);
      const saved = getSavedDailyState(dailyNumber);
      const validSaved = saved?.targetCityId === dailyCity.id ? saved : null;
      setTargetCity(dailyCity);
      setGuesses(validSaved?.guesses ?? []);
      setStatus(validSaved?.status ?? 'playing');
      resumeRules(validSaved);
      resumeTokenEconomy(validSaved);
      return;
    }

    if (nextMode === 'photo') {
      const savedPhoto = getSavedPhotoState();
      const savedPhotoCity = savedPhoto
        ? cities.find((city) => city.id === savedPhoto.targetCityId)
        : undefined;
      if (savedPhoto?.status === 'playing' && savedPhotoCity) {
        setTargetCity(savedPhotoCity);
        setGuesses(savedPhoto.guesses);
        setStatus('playing');
        resumeRules(savedPhoto);
        resumeTokenEconomy(savedPhoto);
      } else {
        startNewPhotoGame();
      }
      return;
    }

    const saved = getSavedUnlimitedState();
    const savedCity = saved ? cities.find((city) => city.id === saved.targetCityId) : undefined;
    if (saved?.status === 'playing' && savedCity) {
      setTargetCity(savedCity);
      setGuesses(saved.guesses);
      setStatus('playing');
      resumeRules(saved);
      resumeTokenEconomy(saved);
    } else {
      startNewUnlimitedGame();
    }
  }

  /**
   * Daily Archive day selection (Workstream 4.2). `day === dailyNumber` always routes to real
   * daily mode — there is exactly one representation of "today," never a duplicate archive
   * entry for it. Otherwise loads/saves via the archive map and switches to `mode: 'archive'`.
   * Archive plays never call recordDailyResult/recordUnlimitedResult (see handleSelectCity) —
   * this preserves streak/stats integrity exactly the way real Wordle-archive clones do it.
   */
  function handleSelectArchiveDay(day: number) {
    hasSwitchedGame.current = true;
    setIsArchiveModalOpen(false);
    setIsVictoryModalOpen(false);
    setNewlyUnlockedBadges([]);

    if (day === dailyNumber) {
      setMode('daily');
      setArchiveDayNumber(null);
      const dailyCity = getDailyTargetCity(cities, dailyNumber);
      const saved = getSavedDailyState(dailyNumber);
      const validSaved = saved?.targetCityId === dailyCity.id ? saved : null;
      setTargetCity(dailyCity);
      setGuesses(validSaved?.guesses ?? []);
      setStatus(validSaved?.status ?? 'playing');
      resumeRules(validSaved);
      resumeTokenEconomy(validSaved);
      return;
    }

    const dayCity = getDailyTargetCity(cities, day);
    const saved = getArchiveState(day);
    const validSaved = saved?.targetCityId === dayCity.id ? saved : null;
    setMode('archive');
    setArchiveDayNumber(day);
    setTargetCity(dayCity);
    setGuesses(validSaved?.guesses ?? []);
    setStatus(validSaved?.status ?? 'playing');
    resumeRules(validSaved);
    resumeTokenEconomy(validSaved);
  }

  // Changing difficulty mid-game would desync already-unlocked clues, so the toggle only
  // affects the *next* fresh game — locked while the active game has guesses in progress.
  function handleToggleDifficulty() {
    if (hasStarted) return;
    const next: Difficulty = difficulty === 'hard' ? 'standard' : 'hard';
    setDifficulty(next);
    // Preserve the existing livesMode setting — this toggle only changes difficulty.
    saveSettings({ ...getSettings(), difficulty: next });
    // The guard above guarantees zero guesses have been made yet for the game currently on
    // screen, so there's nothing real to resume token-economy-wise — but `tokenEconomy` itself
    // still needs resetting here, not just left alone: Dossier's mount effect reports its
    // token-economy snapshot even at 0 guesses (see its onTokenStateChange comment), so
    // `tokenEconomy` is already populated with the OLD difficulty's fresh-game default (e.g.
    // Standard's free `climateAir`) by the time a player can even reach this toggle. Without
    // this reset, that stale seed would flow back into Dossier as `initialUnlockedCategories`
    // when the difficulty change remounts it, leaving Climate & Air incorrectly pre-unlocked
    // after switching to Hard Mode — the exact bug the resumeGeneration/key mechanism elsewhere
    // in this file exists to prevent, just reached through a different door (confirmed live: a
    // fresh game, toggled to Hard Mode, showed Climate & Air already unlocked before this fix).
    resumeTokenEconomy(null);
  }

  // Same lock as difficulty: a game keeps the rules it started with.
  function handleToggleLives() {
    if (hasStarted) return;
    const livesMode = livesRemaining === undefined;
    saveSettings({ ...getSettings(), livesMode });
    setLivesRemaining(livesMode ? LIVES_MODE_START_COUNT : undefined);
  }

  function handleChangeRules(next: Rules) {
    if (hasStarted || next === rules) return;
    saveSettings({ ...getSettings(), rules: next });
    setRules(next);
    resumeTokenEconomy(null);
  }

  /** Saved at once, even before the first guess, so that a reload does not give the points back. */
  function handleOpenClue(clue: PaidClue) {
    if (status !== 'playing' || openClues.includes(clue)) return;
    const nextClues = [...openClues, clue];
    setOpenClues(nextClues);
    saveStateForMode({
      mode,
      dailyNumber: isDayAgnosticMode(mode) ? 0 : mode === 'archive' ? archiveDayNumber ?? dailyNumber : dailyNumber,
      targetCityId: targetCity.id,
      guesses,
      status,
      maxGuesses: MAX_GUESSES,
      difficulty,
      livesRemaining,
      rules,
      unlockedClueCategories: nextClues,
    });
    track('clue_category_selected', { category: clue, guessNumber: guesses.length, wasBanked: false });
  }

  function handleChangeLocale(nextLocale: Locale) {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      localStorage.setItem('cityle_locale', nextLocale);
    } catch {
      // The selected language still applies for this session.
    }
  }

  /** The single-slot/keyed save function for whichever mode is currently active — used by both
   * handleSelectCity and handleTokenStateChange below so they persist to the same place. */
  function saveStateForMode(gameState: GameState): void {
    if (mode === 'daily') saveDailyState(gameState);
    else if (mode === 'unlimited') saveUnlimitedState(gameState);
    else if (mode === 'challenge') saveChallengeState(gameState);
    else if (mode === 'photo') savePhotoState(gameState);
    else saveArchiveState(gameState);
  }

  /** The read-side counterpart to saveStateForMode above — used only to recover an
   * already-recorded `completedAt` in handleTokenStateChange (see its comment). */
  function getSavedStateForMode(activeDailyNumber: number): GameState | null {
    if (mode === 'daily') return getSavedDailyState(dailyNumber);
    if (mode === 'unlimited') return getSavedUnlimitedState();
    if (mode === 'challenge') return getSavedChallengeState();
    if (mode === 'photo') return getSavedPhotoState();
    return getArchiveState(activeDailyNumber);
  }

  /**
   * Fired by Dossier whenever its token economy changes (a token spent, or a new one minted) —
   * see Dossier's onTokenStateChange prop. Mirrors the new state into `tokenEconomy` (so the next
   * render passes it back down as Dossier's resume seed, and so handleSelectCity's own save below
   * includes it) AND persists immediately here, rather than waiting for the next guess: a token
   * spend can happen with no further guess afterward (spend a token, then reload before guessing
   * again), so it can't simply piggyback on handleSelectCity's save the way it might seem to.
   */
  function handleTokenStateChange(state: { unlockedCategories: Set<ClueCategory>; bankedTokenCount: number }) {
    setTokenEconomy(state);

    // Dossier reports its token-economy snapshot even at mount (0 guesses) — see its
    // onTokenStateChange comment — but nothing genuinely spendable exists yet at that point
    // (mintedThroughGuess starts at 0, so no token can have been spent), and `unlockedCategories`
    // can only be whatever initialUnlocked(difficulty, isPhotoMode) already deterministically
    // produces. Skipping the save here isn't just an optimization: `difficulty`/`livesRemaining`
    // are themselves still corrected asynchronously (via the mount effect's own deferred
    // localStorage read, to avoid a hydration mismatch — see their useState comments), so a save
    // that fires from this callback before that correction lands would capture the wrong,
    // not-yet-corrected value into gameState.difficulty below — and because a resumed game's own
    // recorded difficulty deliberately takes precedence over the live settings default (see the
    // mount effect's resume branches), that one premature save would then wrongly win over the
    // player's real saved preference on every future load of this same game, not just this one.
    // Confirmed live: without this guard, loading fresh with Hard Mode already saved in settings
    // still showed Standard, because Dossier's initial callback beat the correction to disk.
    if (guesses.length === 0) return;

    const activeDailyNumber = mode === 'archive' ? archiveDayNumber ?? dailyNumber : dailyNumber;
    // Reuse whatever completedAt a finished game already recorded, rather than re-stamping a
    // fresh one: a player can still spend a leftover token after the game's already been won or
    // lost (nothing here disables the tab bar once status !== 'playing'), and this save call
    // fires for that too — stamping a NEW completedAt on every such spend would make a game look
    // like it finished later than it really did (e.g. skewing saveArchiveState's
    // oldest-completed-first eviction order).
    const existing = getSavedStateForMode(activeDailyNumber);
    const gameState: GameState = {
      mode,
      dailyNumber: isDayAgnosticMode(mode) ? 0 : activeDailyNumber,
      targetCityId: targetCity.id,
      guesses,
      status,
      maxGuesses: MAX_GUESSES,
      difficulty,
      livesRemaining,
      rules,
      unlockedClueCategories: Array.from(state.unlockedCategories),
      bankedTokenCount: state.bankedTokenCount,
      ...(existing?.completedAt
        ? { completedAt: existing.completedAt }
        : status !== 'playing'
          ? { completedAt: new Date().toISOString() }
          : {}),
    };
    saveStateForMode(gameState);
  }

  function handleSelectCity(city: City) {
    if (status !== 'playing' || guesses.length >= MAX_GUESSES) return;

    const result = evaluateGuess(city, targetCity, guesses.length + 1);
    const updatedGuesses = [...guesses, result];

    // Lives mode: livesRemaining is only ever defined for a run that started with Lives mode on
    // (see the fresh-game initializers above) — a guess below the threshold of its rules costs a
    // life whenever that's the case. A correct guess scores 100, so it never costs one.
    const isWeakGuess =
      rules === 'climate'
        ? climateMatch(city, targetCity) < LIVES_MODE_MATCH_THRESHOLD
        : shouldLoseLife(result.closenessPct);
    const nextLivesRemaining =
      livesRemaining !== undefined && isWeakGuess
        ? livesRemaining - 1
        : livesRemaining;

    // Hitting 0 lives ends the game as an immediate loss, regardless of how many of the normal
    // MAX_GUESSES guesses remain — feeds the exact same loss branch a normal 6-guess loss
    // already uses below, so no parallel game-over path is needed.
    const nextStatus: GameStatus = result.isCorrect
      ? 'won'
      : nextLivesRemaining !== undefined && nextLivesRemaining <= 0
        ? 'lost'
        : updatedGuesses.length === MAX_GUESSES
          ? 'lost'
          : 'playing';

    setGuesses(updatedGuesses);
    setStatus(nextStatus);
    setLivesRemaining(nextLivesRemaining);

    const activeDailyNumber = mode === 'archive' ? archiveDayNumber ?? dailyNumber : dailyNumber;

    const gameState: GameState = {
      mode,
      // Challenge and Photo have no daily cadence, same as unlimited — 0 is a deliberate
      // sentinel, not a real day number.
      dailyNumber: isDayAgnosticMode(mode) ? 0 : activeDailyNumber,
      targetCityId: targetCity.id,
      guesses: updatedGuesses,
      status: nextStatus,
      maxGuesses: MAX_GUESSES,
      difficulty,
      livesRemaining: nextLivesRemaining,
      rules,
      // Carries forward whatever token economy Dossier last reported (via tokenEconomy/
      // handleTokenStateChange above) — this guess's own save doesn't know about any token this
      // guess itself is about to mint (that arrives moments later, in the post-render effect
      // that calls handleTokenStateChange), but omitting these fields entirely here would
      // overwrite — not merge with — whatever was already persisted, silently erasing any
      // categories unlocked before this guess. handleTokenStateChange's own save (which follows
      // immediately once the new token is minted) reconciles the rest.
      ...(rules === 'climate' ? { unlockedClueCategories: openClues } : {}),
      ...(tokenEconomy && rules === 'classic'
        ? {
            unlockedClueCategories: Array.from(tokenEconomy.unlockedCategories),
            bankedTokenCount: tokenEconomy.bankedTokenCount,
          }
        : {}),
      ...(nextStatus !== 'playing' ? { completedAt: new Date().toISOString() } : {}),
    };

    saveStateForMode(gameState);

    if (nextStatus !== 'playing') {
      setIsVictoryModalOpen(true);

      // Fires once per finished game across all 4 modes (daily/unlimited/archive/challenge) —
      // livesMode is read straight from settings regardless of whether it's wired into the
      // guess-loss-ends-game logic yet, per Workstream D's analytics spec.
      track('game_completed', {
        mode,
        difficulty,
        livesMode: getSettings().livesMode,
        won: result.isCorrect,
        guessCount: updatedGuesses.length,
      });

      let latestStats = stats;
      // Product rule, easy to conflate with the achievements rule just below: streak/stats
      // recording is daily-only, "today for real" — archive replays AND challenge completions
      // (Workstream J) both deliberately never call recordDailyResult/recordUnlimitedResult,
      // whereas achievements count every mode, including archive and challenge (see below).
      if (mode === 'daily') {
        // Capture the streak BEFORE recordDailyResult resets it on a loss —
        // VictoryModal's streak-aware loss subline needs the pre-reset value.
        // The puzzle's own date, not the clock's: a game can finish after midnight UTC.
        const puzzleDate = isoDateOf(dailyNumber);
        setStreakBeforeLoss(!result.isCorrect ? getLiveStreak(stats, puzzleDate) : 0);
        latestStats = recordDailyResult(result.isCorrect, updatedGuesses.length, puzzleDate);
        archiveFinishedDaily(gameState);
        setStats(latestStats);
      } else if (mode === 'unlimited') {
        latestStats = recordUnlimitedResult(result.isCorrect, updatedGuesses.length);
        setStats(latestStats);
      }

      // Achievements evaluate for every completed game across all four modes (daily, unlimited,
      // archive, AND challenge) — they measure lifetime exploration, unlike the streak/stats
      // rule above which is today-only.
      const { next: nextAchievements, newlyUnlocked } = evaluateAchievements(achievements, {
        won: result.isCorrect,
        guessCount: updatedGuesses.length,
        targetCity,
        difficulty,
        stats: latestStats,
      });
      setAchievements(nextAchievements);
      saveAchievementsState(nextAchievements);
      setNewlyUnlockedBadges(newlyUnlocked);
    } else {
      setNewlyUnlockedBadges([]);
    }
  }

  const guessedIds = useMemo(() => guesses.map((guess) => guess.city.id), [guesses]);
  const activeDailyNumber = mode === 'archive' ? archiveDayNumber ?? dailyNumber : dailyNumber;
  const isPhotoMode = mode === 'photo';
  const unlockedClueCount =
    tokenEconomy?.unlockedCategories.size ?? (difficulty === 'hard' || isPhotoMode ? 0 : 1);
  const shownStats = useMemo(
    () => ({ ...stats, currentStreak: getLiveStreak(stats, isoDateOf(dailyNumber)) }),
    [stats, dailyNumber]
  );

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
      <Header
        mode={mode}
        dailyNumber={dailyNumber}
        archiveDayNumber={archiveDayNumber}
        onToggleMode={handleToggleMode}
        onOpenStats={() => setIsStatsModalOpen(true)}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        onOpenArchive={() => setIsArchiveModalOpen(true)}
        onNewUnlimitedGame={startNewUnlimitedGame}
        onNewPhotoGame={startNewPhotoGame}
        stats={shownStats}
        difficulty={difficulty}
        onToggleDifficulty={handleToggleDifficulty}
        difficultyLocked={hasStarted}
        livesMode={livesRemaining !== undefined}
        onToggleLives={handleToggleLives}
        livesLocked={hasStarted}
        rules={rules}
        locale={locale}
        onChangeLocale={handleChangeLocale}
        t={t}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-3 py-4 sm:px-5 sm:py-6">
        <MissionBriefing rules={rules} isPhotoMode={isPhotoMode} t={t} />

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-5">
          <aside className="order-1 flex flex-col gap-3 md:order-2 md:col-span-5 md:sticky md:top-20">
            <section aria-labelledby="guess-heading" className="nothing-widget p-3 sm:p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 id="guess-heading" className="stamp text-[0.7rem] text-[#FFB238]">
                  {t.submitGuess} · {t.guessesLeft.replace('{n}', String(MAX_GUESSES - guesses.length))}
                </h2>
                {rules === 'climate' && status === 'playing' && (
                  <strong className="text-sm text-[#eef1f3]">{t.pointsCount.replace('{n}', String(points))}</strong>
                )}
                {status === 'playing' && livesRemaining !== undefined && (
                  <span
                    role="img"
                    aria-label={t.livesLeft.replace('{n}', String(livesRemaining))}
                    title={t.livesLeft.replace('{n}', String(livesRemaining))}
                    className="inline-flex items-center gap-0.5 text-[#FF6B6B]"
                  >
                    {Array.from({ length: LIVES_MODE_START_COUNT }, (_, i) => (
                      <Heart key={i} className={`h-3.5 w-3.5 ${i < livesRemaining ? 'fill-current' : 'opacity-35'}`} />
                    ))}
                  </span>
                )}
                {status !== 'playing' && (
                  <button onClick={() => setIsVictoryModalOpen(true)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D67E] hover:text-[#F4F6F8]">
                    <Trophy className="h-3.5 w-3.5" /> {t.viewResults}
                  </button>
                )}
              </div>
              {rules === 'climate' && (
                <div className="mb-3 flex flex-col gap-1.5">
                  {isPhotoMode ? (
                    <CityPhoto city={targetCity} spoilerSafe t={t} />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-x-3">
                        <h3 className="text-sm font-semibold text-[#eef1f3]">
                          {status === 'playing' ? t.mysteryYear : cityName(targetCity, locale)}
                        </h3>
                        <StripesLegend t={t} />
                      </div>
                      <ClimateStripes
                        temps={targetCity.monthly_temps_c}
                        rain={targetCity.monthly_precip_mm}
                        label={status === 'playing' ? t.mysteryYear : cityName(targetCity, locale)}
                        locale={locale}
                        t={t}
                      />
                    </>
                  )}
                </div>
              )}
              <SearchInput
                cities={cities}
                onSelectCity={handleSelectCity}
                disabled={status !== 'playing'}
                alreadyGuessedIds={guessedIds}
                t={t}
              />
              <RulesPicker rules={rules} isLocked={hasStarted} onChange={handleChangeRules} t={t} />
            </section>

            {rules === 'climate' ? (
              <ClimateGuesses guesses={guesses} targetCity={targetCity} maxGuesses={MAX_GUESSES} locale={locale} t={t} />
            ) : (
              <ComparisonMatrix guesses={guesses} maxGuesses={MAX_GUESSES} t={t} />
            )}

            {guesses.length > 0 && (
              <details className="nothing-widget group p-3">
                <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-[#c5ced7]">
                  <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4 text-[#3FD17C]" /> {t.guessMap}</span>
                  <span className="text-[#3FD17C] group-open:rotate-45">+</span>
                </summary>
                <div className="mt-3">
                  <RobinsonMap guesses={guesses} targetCity={targetCity} isGameOver={status !== 'playing'} rules={rules} t={t} />
                </div>
              </details>
            )}
          </aside>

          <section className="order-2 flex flex-col gap-2 md:order-1 md:col-span-7" aria-labelledby="dossier-heading">
            <div className="flex items-center justify-between px-1">
              <h2 id="dossier-heading" className="stamp text-[0.7rem] font-bold text-[#3FD17C]">
                {rules === 'climate' ? t.clueShopTitle : t.urbanDossier}
              </h2>
              {rules === 'classic' && (
                <span className="text-xs text-[#8f9dac]">{t.cluesFraction} {unlockedClueCount}/6</span>
              )}
            </div>
            {rules === 'climate' ? (
              <ClueShop
                key={`${targetCity.id}:${resumeGeneration}`}
                city={targetCity}
                openClues={openClues}
                onOpenClue={handleOpenClue}
                isHard={isHard}
                isPhotoMode={isPhotoMode}
                isRevealed={status !== 'playing'}
                guessCount={guesses.length}
                locale={locale}
                t={t}
              />
            ) : (
            <Dossier
              city={targetCity}
              guessCount={guesses.length}
              isRevealed={status !== 'playing'}
              difficulty={difficulty}
              isPhotoMode={isPhotoMode}
              t={t}
              locale={locale}
              initialUnlockedCategories={tokenEconomy?.unlockedCategories}
              initialBankedTokenCount={tokenEconomy?.bankedTokenCount}
              resumeGeneration={resumeGeneration}
              onTokenStateChange={handleTokenStateChange}
            />
            )}
          </section>
        </div>
      </main>

      <footer className="mt-6 border-t border-white/10 bg-[#0A0C10] py-5 text-xs text-[#8f9dac]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
          <span>{t.footerTagline}</span>
          <button onClick={() => setIsHelpModalOpen(true)} className="inline-flex items-center gap-1.5 text-[#c5ced7] underline underline-offset-4 hover:text-white">
            <Database className="h-3.5 w-3.5" /> {t.methodologySources}
          </button>
        </div>
      </footer>

      <VictoryModal
        isOpen={isVictoryModalOpen}
        onClose={() => setIsVictoryModalOpen(false)}
        targetCity={targetCity}
        guesses={guesses}
        won={status === 'won'}
        mode={mode}
        dailyNumber={activeDailyNumber}
        onPlayNextUnlimited={mode === 'photo' ? startNewPhotoGame : startNewUnlimitedGame}
        newlyUnlockedBadges={newlyUnlockedBadges}
        streakBeforeLoss={streakBeforeLoss}
        rules={rules}
        points={points}
        locale={locale}
        t={t}
      />
      <StatsModal isOpen={isStatsModalOpen} onClose={() => setIsStatsModalOpen(false)} stats={shownStats} achievements={achievements} mode={mode} t={t} />
      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
        onOpenWelcome={() => setIsWelcomeModalOpen(true)}
        t={t}
      />
      {/* Keyed, so that its starting month follows the corrected daily number. */}
      <ArchiveModal
        key={dailyNumber}
        isOpen={isArchiveModalOpen}
        onClose={() => setIsArchiveModalOpen(false)}
        cities={cities}
        currentDailyNumber={dailyNumber}
        onSelectDay={handleSelectArchiveDay}
        locale={locale}
        t={t}
      />
      <WelcomeModal isOpen={isWelcomeModalOpen} onClose={() => setIsWelcomeModalOpen(false)} t={t} />
    </div>
  );
}
