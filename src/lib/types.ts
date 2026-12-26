export type Continent =
  | 'Europe'
  | 'Asia'
  | 'Africa'
  | 'North America'
  | 'South America'
  | 'Oceania';

/** `[value, year]`, or missing where there is no figure from 2010 or later. */
type Figure = [value: number, year: number];

export interface CountryFigures {
  medianAge?: Figure;
  /** At purchasing power parity, in 2021 dollars. */
  gdpPerPerson?: Figure;
  /** Tonnes of CO2 from fossil fuels and industry. */
  co2PerPerson?: Figure;
  gini?: Figure;
}

export type RiskLevel = 'None (Inland)' | 'Low' | 'Moderate' | 'High' | 'Severe' | 'Extremely High';

export interface KoppenClass {
  code: string;       // e.g. "Csa", "Cfb", "BWh", "Dfa", "Aw", "Af", "ET"
  name: string;       // e.g. "Hot-summer Mediterranean", "Oceanic", "Hot Desert"
  group: string;      // "A: Tropical", "B: Arid", "C: Temperate", "D: Continental", "E: Polar"
  description?: string;
}

/** Where a city's climate values come from. */
export interface ClimateSource {
  /** Official station normals, means of archived station readings, or a modelled grid. */
  kind: 'normals' | 'archive' | 'grid';
  years: string;
  /** The station often names the city, so show it only once the city is known. */
  station?: string;
  km?: number;
  /** The grid's gap between daily high and mean, added to the station's mean. */
  adjusted?: boolean;
}

export interface ClimateAnalogue {
  cityName: string;
  country: string;
  countryCode: string;
  similarityPct: number; // e.g. 96%
  note?: string;
}

export interface MorphologyProfile {
  type: 'radial-concentric' | 'linear-river' | 'coastal-bay' | 'island-archipelago' | 'grid-sprawl' | 'valley-basin' | 'delta-estuary';
  primaryWater: 'ocean-coast' | 'major-river' | 'bay-harbor' | 'lake' | 'delta-channels' | 'inland-dry';
  waterOrientation?: 'north' | 'south' | 'east' | 'west' | 'bisecting' | 'surrounding';
  ringsCount?: number;
  sprawlScaleKm: number; // e.g. 30, 45, 60 km
  seed: number;
}

export interface City {
  id: string;
  name: string;
  country: string;
  countryCode: string; // ISO 2-letter
  continent: Continent;
  lat: number;
  lng: number;
  elevation_m: number;

  // 1. Climate & Shifts
  koppen_current: KoppenClass;
  koppen_2050: KoppenClass;
  temp_mean_annual_c: number;
  temp_2050_anomaly_c: number; // e.g. +2.4
  precip_annual_mm: number;
  precip_2050_shift_pct: number; // e.g. -12 or +8
  monthly_temps_c: number[]; // 12 months [Jan..Dec]
  monthly_precip_mm: number[]; // 12 months [Jan..Dec]
  monthly_temps_2050_c?: number[]; // Projected 12 months in 2050
  monthly_precip_2050_mm?: number[]; // Projected 12 months in 2050

  /** Lowest and highest of the five climate models. */
  temp_2050_anomaly_range_c?: [number, number];
  /** Median warming if emissions fall fast (SSP1-2.6). The other 2050 fields follow SSP3-7.0. */
  temp_2050_anomaly_low_emissions_c?: number;
  precip_2050_shift_range_pct?: [number, number];
  /** Mean daily high of the hottest month. */
  hottest_month_high_c?: number;
  hottest_month_high_2050_c?: number;
  hottest_month_high_2050_range_c?: [number, number];
  climate_sources?: { temp: ClimateSource; rain: ClimateSource; high: ClimateSource };

  // 2. Climate Analogues (Current Twin & 2050 Future Analogue)
  analogue_current?: ClimateAnalogue;
  analogue_2050?: ClimateAnalogue;

  // 3. Air Quality & Pollution
  pm25_annual_ugm3: number;
  peak_smog_season: string; // e.g. "Winter thermal inversion", "Summer ozone peak", "Spring dust"

  // 4. Socio-Economics & Demographics
  population_metro: number;
  /** Which count `population_metro` is; see `src/scripts/people/build_people.py`. */
  population_count: 'agglomeration' | 'dense-city' | 'national';
  /** Of the UN's dense city. Missing where the UN has no usable record. */
  density_urban_pop_km2?: number;
  /** Figures of the whole country: no one publishes them for every city. */
  country_figures: CountryFigures;

  // 5. Form & Mobility
  transit_active_share_pct: number; // % non-private car commuting
  tree_canopy_pct: number;

  // 6. Risks & Vulnerabilities
  uhi_index_c: number; // Urban Heat Island excess temp (+°C)
  coastal_flood_risk: RiskLevel;
  water_stress_2050: 'Low' | 'Medium' | 'High' | 'Extremely High';

  // Educational Context
  urban_fact: string;
  /** `urban_fact` with the city, country and demonyms hidden; the only version shown during play. */
  urban_fact_clue: string;
  educational_debrief: string;

  // Free bonus flavor text (Phase 7, Workstream KK) — a short riddle
  // pointing at the city without naming it, never gated behind a token.
  // Optional until every city's batch lands; buildCuratedCities.ts asserts
  // full coverage once Workstream KK's integration step completes.
  cryptic_clue?: string;

  // Visual Photography & License Attribution (Wikimedia Commons / Public Domain)
  image_url?: string;
  image_author?: string;
  image_license?: string;
  image_caption?: string;

  // Urban Morphology / Sprawl footprint descriptor
  morphology: MorphologyProfile;
}

export type StatStatus = 'exact' | 'close' | 'higher' | 'lower' | 'different';

export interface MetricComparison {
  value: number | string;
  targetValue: number | string;
  status: StatStatus;
  label: string;
  deltaText?: string;
}

export interface GuessResult {
  city: City;
  guessNumber: number;
  isCorrect: boolean;
  distanceKm: number;
  bearingDeg: number;
  bearingCompass: string; // e.g. "NE", "SSW"
  bearingArrow: string;   // e.g. "↗️", "⬇️"
  closenessPct: number;   // 0 to 100%

  countryMatch: boolean;
  continentMatch: boolean;

  populationComp: MetricComparison;
  pm25Comp: MetricComparison;
  tempComp: MetricComparison;
  koppenComp: {
    guessed: string;
    target: string;
    // 'same-subtype' sits between 'exact' and 'same-group': the guessed and
    // target Köppen codes share both their first (group) and second
    // (moisture-pattern) letters and differ only in the third (heat/precip
    // intensity) letter — e.g. 'Cfa' vs 'Cfb'. 'same-group' now means only
    // the first letter matches (e.g. 'Csa' vs 'Cfa'). See evaluateGuess in
    // gameLogic.ts for the comparison logic.
    status: 'exact' | 'same-subtype' | 'same-group' | 'different';
  };
  transitComp: MetricComparison;
  elevationComp: MetricComparison;
}

export type GameStatus = 'playing' | 'won' | 'lost';
export type GameMode = 'daily' | 'unlimited' | 'archive' | 'challenge' | 'photo';

export type Difficulty = 'standard' | 'hard';

/** 'climate': match the city's climate, clues cost points. 'classic': exact distance and direction, clue tokens. */
export type Rules = 'climate' | 'classic';

export interface GameState {
  mode: GameMode;
  dailyNumber: number;
  targetCityId: string;
  guesses: GuessResult[];
  status: GameStatus;
  maxGuesses: number;
  completedAt?: string;
  // Defaults to 'standard' when absent on old saves — fully backward compatible.
  difficulty?: Difficulty;
  /** Absent on games started before the climate rules existed: those are classic games. */
  rules?: Rules;
  // Lives mode (an orthogonal extension of Hard Mode, see GameSettings.livesMode
  // in storage.ts): remaining lives for the current game, starting at
  // LIVES_MODE_START_COUNT (gameLogic.ts) and decremented whenever
  // shouldLoseLife() returns true for a guess. Absent when Lives mode is off,
  // or on any old saved state — fully backward compatible. Wiring the actual
  // decrement-and-end-game-at-zero behavior into page.tsx is a later
  // integration step, not implemented alongside this field.
  livesRemaining?: number;

  // "Choose Your Clue" token economy (Dossier.tsx): which clue categories the
  // player has already unlocked by spending an Intel Token. Persisted so a
  // real page reload (browser close/reopen, an accidental refresh, a
  // suspended tab getting reactivated — all common real player behavior)
  // doesn't silently re-lock categories the player already paid for.
  // `guesses` above already survives a reload; this field (plus
  // bankedTokenCount below) is the matching piece of per-game state that
  // used to live only in Dossier.tsx's local component state and vanish on
  // remount. Serializes Dossier's internal `Set<ClueCategory>` as a plain
  // string array for JSON transport; GameApp.tsx reconstructs it back into a
  // Set (filtering out any unrecognized values defensively) when resuming.
  // Absent on any old saved state — resumes exactly like today: Dossier
  // falls back to its own initialUnlocked(difficulty, isPhotoMode) default
  // (only the free baseline category unlocked, or none in Hard/Photo mode).
  unlockedClueCategories?: string[];
  // How many Intel Tokens are currently banked — minted but not yet spent,
  // i.e. Dossier's `availableTokens.length`. Deliberately just a count, not
  // the full `availableTokens: number[]` array Dossier keeps internally
  // (which also records *which* guess minted each token, solely to power
  // the clue_category_selected analytics event's `wasBanked` field). That
  // per-token mint-guess provenance isn't needed to correctly reconstruct
  // the UI on resume — what's spendable depends only on how many tokens are
  // banked and which categories are already unlocked (unlockedClueCategories
  // above) — so persisting anything more than a count would be state the
  // resumed UI never actually reads. Absent on old saves, treated as 0.
  //
  // `activeCategory` (which tab is currently focused) is deliberately NOT
  // persisted here at all: it's pure view state with no gameplay
  // consequence, and re-deriving a reasonable default on resume (the first
  // already-unlocked category, or the free baseline) is simpler and safer
  // than persisting+restoring a third field for what is, at worst, a
  // one-tab-click inconvenience if the guess is wrong.
  bankedTokenCount?: number;
}

// Marathon mode (Workstream S/T): a shared daily sequence of `targetCityIds`
// (from getMarathonCities/getMarathonNumber in marathonLogic.ts) that every
// player faces in the same order, one city at a time. Distinct from
// GameState above because a single marathon spans multiple targets/guess
// histories rather than one target's guesses — `roundResults` accumulates
// one entry per completed city as the player advances through
// `currentIndex`. Never recorded via recordDailyResult/recordUnlimitedResult
// (mirrors Archive/Challenge's existing exclusion from those stats), but
// each round's win still flows into evaluateAchievements like every other
// mode.
/** The unfinished round of a marathon or playlist, saved so that a reload resumes it. */
export interface RoundProgress {
  targetCityId: string;
  guesses: GuessResult[];
  unlockedClueCategories?: string[];
  bankedTokenCount?: number;
}

export interface MarathonState {
  marathonNumber: number;
  targetCityIds: string[];
  currentIndex: number;
  roundResults: {
    targetCityId: string;
    guesses: GuessResult[];
    guessesUsed: number;
    won: boolean;
  }[];
  status: 'playing' | 'complete';
  inProgress?: RoundProgress;
}

// Curated Playlists (Phase 5, Workstream AA): same round-by-round shape as
// MarathonState above (a sequence of targetCityIds worked through one at a
// time via MarathonRound, accumulating one roundResults entry per completed
// city), but keyed by `playlistId` instead of `marathonNumber` since a
// playlist run isn't day-locked or shared across players — it's freely
// repeatable anytime, like Unlimited mode. Storage is single-slot
// (getSavedPlaylistState/savePlaylistState in storage.ts): only the
// most-recently-played playlist's in-progress run is kept, so switching to a
// different playlist simply abandons/overwrites any prior one.
export interface PlaylistState {
  playlistId: string;
  targetCityIds: string[];
  currentIndex: number;
  roundResults: {
    targetCityId: string;
    guesses: GuessResult[];
    guessesUsed: number;
    won: boolean;
  }[];
  status: 'playing' | 'complete';
  inProgress?: RoundProgress;
}

// Unlimited mode has no daily cadence, so instead of a streak it tracks a
// "current unbeaten run" — consecutive wins since the last loss.
export interface UnlimitedStats {
  played: number;
  won: number;
  guessDistribution: Record<number, number>; // 1: count, 2: count, etc.
  currentRun: number;
  bestRun: number;
  bestGuessCount?: number;
}

export interface GameStats {
  schemaVersion: number;
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<number, number>; // 1: count, 2: count, etc.
  lastPlayedDate?: string;
  unlimited: UnlimitedStats;
}
