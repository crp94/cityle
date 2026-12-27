export type Locale = 'en' | 'es' | 'it';

export interface Translations {
  locale: Locale;
  siteTitle: string;
  playCityle: string;
  challengeShareText: string;
  notesLanguageNote: string;
  notFoundTitle: string;
  notFoundText: string;
  yearUnit: string;
  ageUnit: string;
  photoClueAlt: string;
  thisCity: string;
  headerTagline: string;
  gameModeLabel: string;
  statisticsLabel: string;
  marathonLoading: string;
  atlasTitle: string;
  atlasHeading: string;
  atlasIntro: string;
  atlasCityA: string;
  atlasCityB: string;
  atlasSearchFirst: string;
  atlasSearchSecond: string;
  atlasSelect: string;
  atlasChange: string;
  atlasComparing: string;
  atlasCompareOthers: string;
  appName: string;
  tagline: string;
  subTagline: string;
  daily: string;
  unlimited: string;
  nextRandom: string;
  streak: string;
  urbanDossier: string;
  guesses: string;
  submitGuess: string;
  searchPlaceholder: string;
  gameFinished: string;
  viewResults: string;
  guessHistory: string;
  distanceAndFeedback: string;
  targetFound: string;
  waitingForGuess: string;
  tooLow: string;
  tooHigh: string;
  sameCountry: string;
  region: string;
  metroPop: string;
  pm25Aqi: string;
  koppenClass: string;
  sameGroup: string;
  different: string;
  whyTheseStats: string;
  cityIdentified: string;
  mysteryRevealed: string;
  solvedInGuesses: string;
  completedAttempts: string;
  planningFact: string;
  shareGrid: string;
  shareResultCard: string;
  challengeAFriend: string;
  getPostcard: string;
  copied: string;
  playNextRandom: string;
  nextDailyIn: string;
  statsTitle: string;
  played: string;
  winRate: string;
  currentStreak: string;
  maxStreak: string;
  guessDistribution: string;
  helpTitle: string;
  howToPlay: string;
  menuLabel: string;
  languageLabel: string;
  challengeModeLabel: string;
  objectiveText: string;
  clueUnlocks: string;
  clueStart: string;
  searchNoMatch: string;
  livesLeft: string;
  nextRoundCta: string;
  finishRunCta: string;
  roundAnswerLabel: string;
  higherThanPool: string;
  helpFreeClue: string;
  helpTokenClue: string;
  helpLastClue: string;
  helpTokenIntro: string;
  mapUnavailable: string;
  clueG1: string;
  clueG2: string;
  clueG3: string;
  clueG4: string;
  clueG5: string;
  tilesAndDirection: string;
  exactTileDesc: string;
  sameGroupTileDesc: string;
  distanceTileDesc: string;
  glossaryTitle: string;
  glossaryKoppen: string;
  glossaryPm25: string;
  glossaryUhi: string;
  glossaryTransit: string;
  dataSourcesTitle: string;
  sourceKoppen: string;
  sourceEstimates: string;
  sourceAir: string;
  sourceClimateToday: string;
  sourceProjections: string;
  sourceAnalogues: string;
  panel1Title: string;
  panel2Title: string;
  panel3Title: string;
  panel4Title: string;
  mapTitle: string;
  panel6Title: string;
  visualClueTitle: string;
  briefingTitle: string;
  briefingObjective: string;
  briefingStep1: string;
  briefingStep2: string;
  briefingStep3: string;
  briefingDismiss: string;
  briefingToggle: string;
  currentKoppenLabel: string;
  meanTempLabel: string;
  annualRainLabel: string;
  elevationLabel: string;
  pm25Label: string;
  smogSeasonLabel: string;
  densityLabel: string;
  gdpLabel: string;
  giniLabel: string;
  medianAgeLabel: string;
  modalShareLabel: string;
  canopyLabel: string;
  uhiLabel: string;
  koppen2050Label: string;
  tempAnomalyLabel: string;
  rainShiftLabel: string;
  coastalRiskLabel: string;
  waterStressLabel: string;
  hottestMonthLabel: string;
  rangeLabel: string;
  todayValueLabel: string;
  lowEmissionsNote: string;
  lowEmissionsWarmerNote: string;
  rulesLabel: string;
  rulesClimate: string;
  rulesClassic: string;
  rulesClimateHint: string;
  rulesClassicHint: string;
  rulesLockedHint: string;
  hardModeClimateHint: string;
  mysteryYear: string;
  stripesCold: string;
  stripesHot: string;
  stripesRainLegend: string;
  pointsCount: string;
  pointsLabel: string;
  clueShopTitle: string;
  clueShopHint: string;
  clueShopOver: string;
  clueClimateNumbers: string;
  clueBuiltUpMap: string;
  cluePlace: string;
  cluePhotoModePlace: string;
  climateMatchTitle: string;
  arrowsHint: string;
  warmerLabel: string;
  colderLabel: string;
  similarTempLabel: string;
  wetterLabel: string;
  drierLabel: string;
  similarRainLabel: string;
  biggerLabel: string;
  smallerLabel: string;
  similarSizeLabel: string;
  bandUnder: string;
  bandBetween: string;
  bandOver: string;
  climateEmptyState: string;
  todayAnd2050: string;
  todayLabel: string;
  annualRainShort: string;
  twin2050: string;
  welcomeStripes: string;
  welcomePoints: string;
  welcomeClassic: string;
  missionSubtitleClimate: string;
  missionSubtitlePhoto: string;
  briefingReadClimate: string;
  briefingGuessClimate: string;
  briefingUnlockClimate: string;
  monthWords: string;
  rainWords: string;
  pm25Source: string;
  wholeCountry: string;
  noRecentFigure: string;
  estimateNoSource: string;
  populationSourceAgglomeration: string;
  populationSourceDense: string;
  populationSourceNational: string;
  countrySources: string;
  sourcePeople: string;
  sourceCountries: string;
  climateMatchLabel: string;
  climateSourceNormals: string;
  climateSourceArchive: string;
  climateSourceGrid: string;
  temperatureLabel: string;
  rainfallLabel: string;
  estimatesNote: string;
  carbonLabel: string;
  cddLabel: string;
  currentClimateTwin: string;
  futureClimateAnalogue: string;
  unlockPromptDemo: string;
  unlockPromptMobility: string;
  unlockPromptMap: string;
  mapLockedTitle: string;
  mapLockedDesc: string;
  mapUnlocked: string;
  scaleKm: string;
  urbanFabric: string;
  water: string;
  annualCycle: string;
  tempLine: string;
  rainBars: string;
  congrats: string;
  debrief: string;
  dataSources: string;
  moreGames: string;
  climatleLink: string;

  // Everyday Access & Morphology
  everydayAccessTitle: string;
  everydayAccessDesc: string;
  builtFormContext: string;
  formContextRadial: string;
  formContextLinear: string;
  formContextCoastal: string;
  formContextIsland: string;
  formContextGrid: string;
  formContextValley: string;
  formContextDelta: string;
  socialInfrastructureTitle: string;
  socialInfrastructureDesc: string;
  accessUnscoredNote: string;
  collectiveLeversTitle: string;
  collectiveLeversDesc: string;

  // Mission Briefing
  missionBriefingTitle: string;
  missionBriefingSubtitle: string;
  briefingRead: string;
  briefingReadDesc: string;
  briefingGuess: string;
  briefingGuessDesc: string;
  briefingUnlock: string;
  briefingUnlockDesc: string;
  missionBriefingFootnote: string;

  // Map & Controls
  fifteenMinWalkBadge: string;
  urbanMapLocked: string;
  urbanMapLockedDesc: string;
  readyBadge: string;
  unlocksOnGuessN: string;
  zoomIn: string;
  zoomOut: string;
  resetView: string;

  // Victory Modal & Debrief
  theSharedCity: string;
  sharedCityDesc: string;
  gameplayDisclaimer: string;
  statClimate: string;
  statMeanTemp: string;
  statMetro: string;
  statElevation: string;
  educationalDebrief: string;
  cityPhoto: string;
  photoCreditLabel: string;

  // Help Modal & Editorial Guide
  howToReadCity: string;
  readCityPoint1Title: string;
  readCityPoint1Desc: string;
  readCityPoint2Title: string;
  readCityPoint2Desc: string;
  readCityPoint3Title: string;
  readCityPoint3Desc: string;
  readCityPoint4Title: string;
  readCityPoint4Desc: string;
  readCityPoint5Title: string;
  readCityPoint5Desc: string;
  dataStatusTitle: string;
  dataStatusP1: string;
  dataStatusP2: string;
  dataStatusP3: string;
  referencesAndAttribution: string;
  osmCartoAttribution: string;
  whoTransportGuidance: string;

  // Dossier & Page Layout
  cluesUnlockedBanner: string;
  makeAnotherGuess: string;
  futureEstimatesDisclaimer: string;
  footerTagline: string;
  madeByLabel: string;
  moreGamesLabel: string;
  methodologySources: string;
  guessMap: string;
  cluesFraction: string;
  bothModesPoolDesc: string;
  guessesLeft: string;

  // Robinson Map
  mapPlottedCount: string;

  // Sparkline
  baselineLabel: string;
  estimate2050Label: string;
  overlayLabel: string;
  touchHoverHint: string;
  presentLabel: string;
  future2050ArrowLabel: string;

  // Köppen Modal
  koppenCurrentClassHeader: string;
  koppenProjected2050Header: string;
  koppenCodeBreakdownHeader: string;
  koppenLetter1Label: string;
  koppenLetter2Label: string;
  koppenLetter3Label: string;
  closeExplanationLabel: string;
  closeLabel: string;

  // Comparison Matrix
  otherRegion: string;
  populationLabel: string;
  matchLabel: string;
  higherLabel: string;
  lowerLabel: string;
  comparisonEmptyState: string;

  // Stats Modal — Unlimited & Badges tabs (Workstream 4.1 / 4.5)
  badgesTabLabel: string;
  currentRunLabel: string;
  bestRunLabel: string;
  bestGuessLabel: string;
  wonLabel: string;
  badgeFirstFlightName: string;
  badgeFirstFlightDesc: string;
  badgeContinentalHopName: string;
  badgeContinentalHopDesc: string;
  badgeClimateCartographerName: string;
  badgeClimateCartographerDesc: string;
  badgeFirstGuessAceName: string;
  badgeFirstGuessAceDesc: string;
  badgeStreakKeeperName: string;
  badgeStreakKeeperDesc: string;
  badgeMarathonerName: string;
  badgeMarathonerDesc: string;
  badgeDeepDiverName: string;
  badgeDeepDiverDesc: string;
  badgeHardModeCartographerName: string;
  badgeHardModeCartographerDesc: string;
  badgeStreakLegendName: string;
  badgeStreakLegendDesc: string;
  badgeCenturyClubName: string;
  badgeCenturyClubDesc: string;
  badgeUndefeatedName: string;
  badgeUndefeatedDesc: string;
  badgeSharpshooterName: string;
  badgeSharpshooterDesc: string;
  badgeNeverSayDieName: string;
  badgeNeverSayDieDesc: string;
  badgeUnlockedOn: string;
  badgeLockedLabel: string;
  newBadgeUnlocked: string;

  // Daily Archive modal (Workstream 4.2)
  archiveTitle: string;
  archiveCycleLabel: string;
  closeArchive: string;
  previousMonth: string;
  nextMonth: string;
  archiveDayLabel: string;
  archiveTodayLabel: string;
  archiveStatusWon: string;
  archiveStatusLost: string;
  archiveStatusInProgress: string;
  archiveStatusUnplayed: string;

  // Share failure fallback (Workstream 4.3)
  shareErrorTitle: string;
  shareErrorHint: string;
  retry: string;

  // Header wiring (Wave 2): Archive button + Hard Mode toggle
  openArchiveLabel: string;
  // Header wiring (Phase 3, Workstream I): Atlas mode nav entry
  openAtlasLabel: string;
  // Header wiring (Phase 4, Workstream Y): Explore menu consolidating
  // Atlas/Almanac/Marathon behind a single trigger icon.
  exploreMenuLabel: string;
  openAlmanacLabel: string;
  openMarathonLabel: string;
  // Header wiring (Phase 5, Workstream AA): Explore menu's 4th link.
  openPlaylistsLabel: string;
  // Header wiring (Phase 7, Workstream OO): Explore menu's 5th-7th links.
  openTimeMachineLabel: string;
  openQuickfireLabel: string;
  openNotesLabel: string;
  // Explore menu group captions (Reference / Play / Read clusters) — small
  // "stamp"-style micro-labels above each divider, not full sentences.
  exploreGroupReferenceLabel: string;
  exploreGroupPlayLabel: string;
  exploreGroupReadLabel: string;
  difficultyStandard: string;
  difficultyHard: string;
  difficultyToggleHint: string;
  difficultyLockedHint: string;
  hardModeSectionLockedDesc: string;
  // Header wiring: Lives Mode toggle (separate control from Hard Mode, backed by
  // GameSettings.livesMode in storage.ts) — same on/off + locked-hint shape as
  // the difficulty* keys above.
  livesModeOn: string;
  livesModeOff: string;
  livesModeToggleHint: string;
  livesModeLockedHint: string;
  // HelpModal: brief pointer to the header's Explore menu for additional game modes.
  moreWaysToPlayNote: string;

  // Win/loss reaction ladder (Workstream B, Phase 2) — keyed off guess count
  // (1-6) on a win, plus a distinct loss state and a streak-aware loss
  // variant. Rendered as the new large display headline in VictoryModal.
  winHeadline1: string;
  winSubline1: string;
  winHeadline2: string;
  winSubline2: string;
  winHeadline3: string;
  winSubline3: string;
  winHeadline4: string;
  winSubline4: string;
  winHeadline5: string;
  winSubline5: string;
  winHeadline6: string;
  winSubline6: string;
  lossHeadline: string;
  lossSubline: string;
  lossStreakSubline: string;

  // Comparison Matrix — near-miss micro-reaction (Workstream B, Phase 2)
  soCloseFlag: string;
  // Köppen 4th comparison tier (Workstream A adds 'same-subtype' to
  // koppenComp.status; this is its display label in ComparisonMatrix.tsx).
  sameSubtype: string;

  // "Choose Your Clue" token economy (Workstream A.2, Phase 2) — new keys
  // only, added alongside the existing Dossier/clue strings above rather
  // than replacing them (the fixed-threshold copy stays in place for any
  // other caller, unused by the new Dossier.tsx).
  clueTabClimateAir: string;
  clueTabPeopleEconomy: string;
  clueTabMobilityForm: string;
  clueTabOutlook2050: string;
  clueTabPlaceMap: string;
  clueTabBonusInsight: string;
  clueTabsAriaLabel: string;
  chooseYourClueBanner: string;
  spendTokenCta: string;
  bankedTokensStatus: string;
  lockedTabTooltipNextToken: string;
  lockedTabTooltipSpendNow: string;
  bonusInsightLockedTooltip: string;
  bonusInsightDisclaimer: string;

  // Phase 4 — Almanac (Workstream U): browsable grid of all curated cities,
  // client-side filters, and search. Deliberately spoiler-safe — only the
  // photo/name/country/Köppen headline stat ever renders on a card.
  almanacTitle: string;
  almanacSubtitle: string;
  almanacFilterContinentLabel: string;
  almanacFilterKoppenLabel: string;
  almanacFilterPopulationLabel: string;
  almanacTierMegacity: string;
  almanacTierLarge: string;
  almanacTierMid: string;
  almanacTierSmallMid: string;
  almanacSearchPlaceholder: string;
  almanacCompareCta: string;
  almanacClearFilters: string;
  almanacResultsCount: string;
  almanacEmptyState: string;
  almanacLoadMore: string;

  // Phase 4 — Photo mode (Workstream V): header pill label (mirrors
  // `daily`/`unlimited` above — a later, separate workstream wires the
  // actual header pill using this key) plus one short pinned-photo caption.
  photo: string;
  photoModePinnedHint: string;

  // Phase 4 — Marathon mode (Workstream T): /marathon, a shared daily
  // 5-city sequence built from MarathonRound. Keys prefixed `marathon` to
  // stay collision-safe while i18n.ts is being edited concurrently by other
  // Phase 4 workstreams.
  marathonEyebrow: string;
  marathonPageTitle: string;
  marathonIntro: string;
  marathonRoundProgress: string;
  marathonSummaryEyebrow: string;
  marathonSummaryTitle: string;
  marathonSummarySubtitle: string;
  marathonTotalScoreLabel: string;
  marathonTableCity: string;
  marathonTableGuesses: string;
  marathonTableResult: string;
  marathonResultWon: string;
  marathonResultLost: string;
  marathonShareCta: string;
  marathonComeBackTomorrow: string;
  marathonBackToCityle: string;

  // Cross-mode "Related" strip (Workstream QQ): a small, secondary link row
  // added to the completion/summary screens of Quickfire, Marathon,
  // Playlists, and Curator's Notes, pointing at sibling modes. One shared
  // label across all of them so the feature reads as one deliberate
  // app-wide addition rather than four ad hoc ones; the link text itself
  // reuses each destination mode's own existing page-title key
  // (marathonPageTitle, playlistsPageTitle, quickfireTitle, notesPageTitle,
  // timeMachinePageTitle) except Atlas, which has no such key of its own.
  relatedModesLabel: string;
  atlasModeName: string;

  // Phase 5 — Onboarding (Workstream BB): first-run Welcome modal, shown
  // automatically once (storage.ts's hasSeenWelcome/markWelcomeSeen) and
  // replayable afterward via a link in HelpModal.
  welcomeTitle: string;
  welcomeIntro: string;
  welcomeGuessFeedback: string;
  welcomeClueMechanic: string;
  welcomeDismissCta: string;
  replayWelcomeGuide: string;

  // Phase 5 — Playlists (Workstream AA): /playlists picker +
  // /playlists/[playlistId] play-through, reusing MarathonRound as the
  // per-round leaf (see src/lib/playlists.ts). Not day-locked — freely
  // repeatable anytime, like Unlimited mode, not compared across players
  // like the daily Marathon. Playlist name/blurb strings themselves live in
  // playlists.ts (data, not UI chrome) and are intentionally not
  // per-locale, matching how city urban_fact/educational_debrief already
  // aren't translated either.
  playlistsPageTitle: string;
  playlistsPageIntro: string;
  playlistCityCount: string;
  playlistPlayCta: string;
  playlistPageEyebrow: string;
  playlistNotFoundTitle: string;
  playlistNotFoundMessage: string;
  playlistSummaryEyebrow: string;
  playlistSummarySubtitle: string;
  playlistShareCta: string;
  playlistComeBackAnytime: string;

  // Phase 7 — Climate Time Machine (Workstream II): /time-machine, a
  // freely-repeatable practice mode. Feeds a synthetic "2050" City object
  // (see buildSyntheticFutureTarget in timeMachineLogic.ts) straight into
  // the existing evaluateGuess/ComparisonMatrix pipeline, unchanged — no day
  // lock, no saved state, a fresh random target on every visit or replay.
  // Reuses several existing keys as-is for the reveal state (cityIdentified,
  // mysteryRevealed, solvedInGuesses, completedAttempts, the winHeadline/
  // winSubline ladder, lossHeadline/lossSubline) and for two of the three
  // profile stats (koppen2050Label, rainShiftLabel) — only genuinely new
  // copy is declared here.
  timeMachineEyebrow: string;
  timeMachinePageTitle: string;
  timeMachineIntro: string;
  timeMachineHookTitle: string;
  timeMachineHookSubtitle: string;
  timeMachineProjectedTempLabel: string;
  timeMachineRevealIntro: string;
  timeMachinePlayAgain: string;
  timeMachineLoading: string;
  timeMachineRelatedLabel: string;
  timeMachineRelatedQuickfire: string;
  timeMachineRelatedNotes: string;

  // Phase 7 — Cryptic clue (Workstream LL): free bonus flavor text label,
  // rendered near the Dossier's pinned header whenever city.cryptic_clue is
  // present (Workstream KK's riddle-authoring batches). No token cost, no
  // interaction with the "Choose Your Clue" economy above.
  crypticClueLabel: string;

  // Phase 7 — Sixty-Second Cityle / Quickfire (Workstream MM): a 60-second
  // timed "which city is highest/lowest on this stat" session. Freely
  // repeatable, session-based, not day-locked.
  quickfireEyebrow: string;
  quickfireTitle: string;
  quickfireIntro: string;
  quickfireBestScoreLabel: string;
  quickfireStartCta: string;
  quickfireTimeLeftLabel: string;
  quickfireScoreLabel: string;
  quickfireQuestionHighest: string;
  quickfireQuestionLowest: string;
  quickfireFieldPopulation: string;
  quickfireFieldPm25: string;
  quickfireFieldElevation: string;
  quickfireFieldTemp: string;
  quickfireFieldTreeCanopy: string;
  quickfireFieldTransit: string;
  quickfireFieldEquatorDistance: string;
  quickfireCorrectAnnounce: string;
  quickfireIncorrectAnnounce: string;
  quickfireFinishedEyebrow: string;
  quickfireFinishedTitle: string;
  quickfireFinalScoreLabel: string;
  quickfireNewBestBadge: string;
  quickfirePlayAgainCta: string;

  // Phase 7 — Curator's Notes (Workstream NN): /notes lists short,
  // first-person essays with the day's featured one pinned at the top. The
  // essays themselves live in curatorNotes.ts as English-only authored
  // content (matching how city urban_fact/educational_debrief are already
  // English-only, not translated) — these are just the page-chrome labels
  // wrapped around them, which do get the normal es/it treatment.
  notesPageEyebrow: string;
  notesPageTitle: string;
  notesPageIntro: string;
  notesFeaturedBadge: string;
  notesMoreHeading: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    locale: 'en',
    siteTitle: 'Cityle — Guess the city from its climate',
    playCityle: 'Play Cityle',
    challengeShareText: 'Think you can find this city faster than me?',
    notesLanguageNote: '',
    notFoundTitle: 'Page not found',
    notFoundText: 'There is no page at this address. The link may be mistyped or out of date.',
    yearUnit: 'yr',
    ageUnit: 'yr',
    photoClueAlt: "Photo clue. The city stays hidden until the game ends.",
    thisCity: "this city",
    headerTagline: "urban climate deduction",
    gameModeLabel: "Game mode",
    statisticsLabel: "Statistics",
    marathonLoading: "Loading today’s marathon…",
    atlasTitle: "Cityle Atlas",
    atlasHeading: "Compare any two cities",
    atlasIntro: "Pick two cities to see their climate, population, transport and 2050 outlook side by side.",
    atlasCityA: "City A",
    atlasCityB: "City B",
    atlasSearchFirst: "Search for the first city...",
    atlasSearchSecond: "Search for the second city...",
    atlasSelect: "select",
    atlasChange: "Change",
    atlasComparing: "Comparing {a} and {b}…",
    atlasCompareOthers: "Compare different cities",
    appName: 'CITYLE',
    tagline: 'URBAN & CLIMATE',
    subTagline: 'CURATED URBAN-CLIMATE DEDUCTION',
    daily: 'DAILY',
    unlimited: 'UNLIMITED',
    nextRandom: 'Next Random City',
    streak: 'STREAK',
    urbanDossier: 'Urban Dossier',
    guesses: 'Guesses',
    submitGuess: 'SUBMIT GUESS',
    searchPlaceholder: 'Search a city (e.g. Madrid, Tokyo, Nairobi, Vancouver...)',
    gameFinished: 'Game finished — see your results below',
    viewResults: 'View Results',
    guessHistory: 'GUESS HISTORY',
    distanceAndFeedback: 'DISTANCE & STAT FEEDBACK',
    targetFound: 'TARGET FOUND',
    waitingForGuess: 'Waiting for guess...',
    tooLow: '(Too low)',
    tooHigh: '(Too high)',
    sameCountry: 'Same Country',
    region: 'REGION',
    metroPop: 'METRO POP',
    pm25Aqi: 'PM2.5 AQI',
    koppenClass: 'KÖPPEN CLASS',
    sameGroup: 'Same Group',
    different: 'Different',
    whyTheseStats: 'WHY DOES THIS CITY HAVE THESE STATS?',
    cityIdentified: 'CITY LOCKED IN.',
    mysteryRevealed: "OUT OF GUESSES. HERE'S THE CITY.",
    solvedInGuesses: 'Solved in {n}/6 guesses',
    completedAttempts: 'Not found after {n} guesses',
    planningFact: 'Planning Fact',
    shareGrid: 'SHARE SCORE GRID',
    shareResultCard: 'SHARE RESULT',
    challengeAFriend: 'CHALLENGE A FRIEND',
    getPostcard: 'GET POSTCARD',
    copied: 'COPIED TO CLIPBOARD!',
    playNextRandom: 'PLAY NEXT RANDOM CITY',
    nextDailyIn: 'Next Daily Cityle releases in 24 hours',
    statsTitle: 'PLAYER STATISTICS',
    played: 'PLAYED',
    winRate: 'WIN RATE',
    currentStreak: 'STREAK',
    maxStreak: 'MAX',
    guessDistribution: 'GUESS DISTRIBUTION',
    helpTitle: 'HOW TO PLAY & DATA SOURCES',
    howToPlay: 'How to Play',
    menuLabel: 'Menu',
    languageLabel: 'Language',
    challengeModeLabel: 'Challenge',
    objectiveText: 'Identify the mystery global city in 6 attempts using its climate trajectories, air quality telemetry, economics, demographics, and urban form.',
    clueUnlocks: 'PROGRESSIVE CLUE UNLOCKS',
    searchNoMatch: "No cities match “{query}”.",
    livesLeft: "Lives left: {n}",
    nextRoundCta: "Next city",
    finishRunCta: "See final score",
    roundAnswerLabel: "The city was",
    higherThanPool: "Higher than {n}% of cities",
    helpFreeClue: "Free from the start",
    helpTokenClue: "1 token",
    helpLastClue: "Last guess only",
    helpTokenIntro: "Each guess earns one token. Spend it on any clue you like, or save it.",
    mapUnavailable: 'The map could not load. Check your connection and reopen this clue.',
    clueStart: 'Climate & Air Baseline (Köppen, Temp, Rain, PM2.5, Elevation, Climatogram)',
    clueG1: 'People & Inequality (Population, Density, Gini, Age)',
    clueG2: 'Mobility, Care & Shared Infrastructure',
    clueG3: '2050 Climate Projections & Future Analogue',
    clueG4: 'Label-Free Street Map & Urban Footprint',
    clueG5: 'Bonus Insight (Income, Flood Risk, Climate Twins)',
    tilesAndDirection: 'FEEDBACK TILES & DIRECTION',
    exactTileDesc: 'Value is within ±10-15% of the mystery city.',
    sameGroupTileDesc: 'Same continent or Köppen climate group (e.g. Temperate C).',
    distanceTileDesc: 'Great-circle distance and compass direction to the target city.',
    glossaryTitle: 'INDICATORS GLOSSARY',
    glossaryKoppen: 'Köppen Climate Classes: A: Tropical, B: Arid, C: Temperate (Mediterranean Csa, Oceanic Cfb), D: Continental.',
    glossaryPm25: 'PM2.5 Air Quality: Fine particulate matter (<2.5µm). WHO annual guideline limit is 5 µg/m³.',
    glossaryUhi: 'UHI (Urban Heat Island): Excess temperature in the city core vs surrounding countryside due to asphalt/concrete.',
    glossaryTransit: 'Non-Car Modal Share: % of daily commuter trips made by public transit, walking, or cycling.',
    dataSourcesTitle: 'SCIENTIFIC CITATIONS & DATA SOURCES',
    sourceKoppen: 'Climate classes: computed from the monthly values shown, with the Köppen-Geiger rules in Beck et al. (2018), doi:10.1038/sdata.2018.214.',
    sourceAir: 'Air quality: mean PM2.5 for 2021–2023 within 10 km of the city, from the satellite-based maps SatPM2.5 V6.GL.02.04 (Shen et al. 2024, doi:10.1021/acsestair.3c00054, CC BY 4.0). It is a model estimate; dusty places are the least certain.',
    sourceEstimates: 'Mobility, tree cover, heat island, water and flood risk: estimates typed in by hand. We cannot yet point to a source for each value.',
    sourceClimateToday: 'Climate today: WMO Climatological Standard Normals 1991–2020 (NOAA NCEI, doi:10.25921/800j-vn07); where a city has none, station means from NOAA GHCN-Monthly v4; in a few cities, the CHELSA V2.1 grid.',
    sourceProjections: '2050 climate: the change from 1981–2010 to 2041–2070 in five climate models (CMIP6, high-emissions scenario SSP3-7.0), from CHELSA V2.1 (Karger et al., doi:10.16904/envidat.228), added to today’s values after taking off the warming they already contain.',
    sourceAnalogues: 'Climate twin: the city in the game, at least 1,500 km away, with the most similar temperature and rain month by month.',
    panel1Title: '1. Climate Baseline & Air Quality',
    panel2Title: '2. People, Inequality & Shared Resources',
    panel3Title: '3. Mobility, Care & Shared Infrastructure',
    panel4Title: '4. Climate in 2050',
    mapTitle: 'ROBINSON PROJECTION GUESS RADAR',
    panel6Title: 'URBAN PLANNING & GEOGRAPHY CLUE',
    visualClueTitle: 'LABEL-FREE URBAN MAP',
    briefingTitle: 'MISSION BRIEFING // HOW TO PLAY',
    briefingObjective: 'Identify the mystery global city in 6 guesses using curated urban and climate clues.',
    briefingStep1: 'Analyze the base climate (Köppen class, Walter-Lieth 12-month temp/rain curves), elevation, and WHO air quality telemetry.',
    briefingStep2: 'Type and submit any global city in the search box to receive great-circle distance (km), 16-wind compass bearing (🧭 ↗️ NE), and higher/lower feedback.',
    briefingStep3: 'Every guess unlocks deeper layers: demographics, mobility, directional 2050 estimates, a label-free street map, and a final planning clue.',
    briefingDismiss: 'DISMISS BRIEFING',
    briefingToggle: 'Show Briefing',
    currentKoppenLabel: 'Current Köppen',
    meanTempLabel: 'Mean Annual Temp',
    annualRainLabel: 'Annual Rainfall',
    elevationLabel: 'Elevation',
    pm25Label: 'Annual PM2.5',
    smogSeasonLabel: 'Peak Smog Season',
    densityLabel: 'Urban Density',
    gdpLabel: 'GDP per Person',
    giniLabel: 'Inequality (Gini)',
    medianAgeLabel: 'Median Age',
    modalShareLabel: 'Non-Car Modal Share',
    canopyLabel: 'Tree Canopy Cover',
    uhiLabel: 'Heat Island (UHI)',
    koppen2050Label: '2050 Projected Köppen',
    tempAnomalyLabel: 'Warming by 2050',
    rainShiftLabel: '2050 Rainfall Shift',
    coastalRiskLabel: 'Coastal Flood Risk',
    waterStressLabel: '2050 Water Stress',
    hottestMonthLabel: 'Hottest month, daily high',
    rangeLabel: '{low} to {high}',
    todayValueLabel: 'today {n}',
    lowEmissionsNote: 'If emissions fall fast (SSP1-2.6), the middle value is +{n} °C.',
    lowEmissionsWarmerNote: 'It is higher here because that scenario also clears the haze that now blocks some sunlight.',
    rulesLabel: 'Rules',
    rulesClimate: 'Climate',
    rulesClassic: 'Classic',
    rulesClimateHint: 'Match the city’s climate. Clues cost points.',
    rulesClassicHint: 'Exact distance and direction. Each guess earns a clue.',
    rulesLockedHint: 'The rules are fixed once the game has started.',
    hardModeClimateHint: 'Hard Mode: clues cost double',
    mysteryYear: 'The mystery city’s year',
    stripesCold: 'cold',
    stripesHot: 'hot',
    stripesRainLegend: 'bars: rain',
    pointsCount: '{n} points',
    pointsLabel: 'Points',
    clueShopTitle: 'Clues',
    clueShopHint: 'A clue takes points off your score. So does a wrong guess (−10).',
    clueShopOver: 'The game is over: every clue is open.',
    clueClimateNumbers: 'Climate in numbers',
    clueBuiltUpMap: 'Built-up map',
    cluePlace: 'Photo and fact',
    cluePhotoModePlace: 'City fact',
    climateMatchTitle: 'Climate match',
    arrowsHint: 'The arrows describe the mystery city.',
    warmerLabel: 'Warmer',
    colderLabel: 'Colder',
    similarTempLabel: 'Similar temperature',
    wetterLabel: 'Wetter',
    drierLabel: 'Drier',
    similarRainLabel: 'Similar rain',
    biggerLabel: 'Bigger',
    smallerLabel: 'Smaller',
    similarSizeLabel: 'Similar size',
    bandUnder: 'Under {b} km away',
    bandBetween: '{a}–{b} km away',
    bandOver: 'Over {a} km away',
    climateEmptyState: 'Look at the stripes, then guess a city with a similar year.',
    todayAnd2050: 'This city today and in 2050',
    todayLabel: 'Today',
    annualRainShort: 'rain a year',
    twin2050: 'Among the cities in the game, its 2050 climate is most like today’s in {city}.',
    welcomeStripes: 'The stripes show its year: colour is temperature, bars are rain. Each guess tells you how alike the two climates are, and whether the mystery city is warmer, wetter or bigger.',
    welcomePoints: 'You start with 100 points. Each wrong guess takes off 10, and each clue you open costs some too.',
    welcomeClassic: 'Prefer exact distances and directions? Choose the Classic rules under the search box before your first guess.',
    missionSubtitlePhoto: 'Start from the photo, and match its climate.',
    missionSubtitleClimate: 'Read its year in the stripes, and match its climate.',
    briefingReadClimate: 'Colour is temperature, bars are rain, January first.',
    briefingGuessClimate: 'See how alike the climates are, and if the mystery city is warmer, wetter or bigger.',
    briefingUnlockClimate: 'Open a clue when you need it. Each one costs points.',
    monthWords: 'freezing,cold,mild,warm,hot',
    rainWords: 'dry,some rain,wet',
    climateMatchLabel: '{n}% match',
    climateSourceNormals: 'Measured at a weather station, {years} (official normals)',
    climateSourceArchive: 'Measured at a weather station, {years} (NOAA archive)',
    climateSourceGrid: 'Modelled, {years} (CHELSA): no suitable station nearby',
    temperatureLabel: 'Temperature',
    rainfallLabel: 'Rain',
    pm25Source: 'modelled from satellites and monitors, 2021–2023 (SatPM2.5)',
    wholeCountry: 'whole country, {year}',
    noRecentFigure: 'no recent figure',
    estimateNoSource: 'estimate, without a source yet',
    populationSourceAgglomeration: 'United Nations, 2025, the metro area as the country draws it',
    populationSourceDense: 'United Nations, 2025, the joined-up dense area',
    populationSourceNational: 'national statistics office, 2024 or 2025',
    countrySources: 'Country figures: UN, World Bank and Global Carbon Budget.',
    sourcePeople: 'City size: United Nations World Urbanization Prospects, for 2025. We take the larger of two counts: the metro area as each country draws it (2018 edition, a projection) and the joined-up dense area, by one rule for every country (2025 edition). Density is that of the dense area. CC BY 3.0 IGO. Three small low-rise cities use their national statistics office instead (Australian Bureau of Statistics, US Census Bureau).',
    sourceCountries: 'Income, inequality, age and carbon are figures for the whole country, not the city, with their year: UN World Population Prospects 2024, World Bank and Global Carbon Budget, through Our World in Data (CC BY 4.0). Income is in 2021 dollars at local prices (PPP).',
    estimatesNote: 'Estimates, without a source for each value yet.',
    carbonLabel: 'CO₂ per Person',
    cddLabel: 'Cooling Demand (CDD)',
    currentClimateTwin: 'Current Climate Twin',
    futureClimateAnalogue: '2050 Climate Analogue',
    unlockPromptDemo: 'Submit 1 guess to unlock demographics & economic output',
    unlockPromptMobility: 'Submit 2 guesses to unlock modal split, carbon footprint & green infrastructure',
    unlockPromptMap: 'Unlocks on Guess 4',
    mapLockedTitle: 'Robinson Radar Locked',
    mapLockedDesc: 'Visualizes the spatial positions and trajectory of all player guesses on the world Robinson projection.',
    mapUnlocked: 'UNLOCKED',
    scaleKm: '5 km',
    urbanFabric: 'Urban Fabric',
    water: 'Water',
    annualCycle: '12-Month Annual Cycle',
    tempLine: 'Temp (°C)',
    rainBars: 'Rain (mm)',
    congrats: '🎉 CONGRATULATIONS!',
    debrief: 'DEBRIEF',
    dataSources: 'Data Sources & Citations',
    moreGames: 'Games & Projects',
    climatleLink: 'Climatle',

    // Everyday Access
    everydayAccessTitle: 'Everyday access · proximity and care',
    everydayAccessDesc: 'Everyone should be able to reach daily necessities without being forced to own a car or surrender hours to travel. The 1.2 km circle is a spatial lens—not a city score or a restriction on movement.',
    builtFormContext: 'Built-form context',
    formContextRadial: 'Central access can be strong while outer districts face longer cross-city trips.',
    formContextLinear: 'Bridges and linear corridors can make nearby destinations slower to reach than they appear.',
    formContextCoastal: 'Water, coastlines and fragmented corridors can make straight-line distance misleading.',
    formContextIsland: 'Water crossings make network travel time more meaningful than a simple radius.',
    formContextGrid: 'Connected blocks can support walking locally, but separated land uses can lengthen daily trips.',
    formContextValley: 'Topography and concentrated corridors can produce sharply different access between neighbourhoods.',
    formContextDelta: 'Waterways, bridges and flood-prone land can interrupt otherwise short local journeys.',
    socialInfrastructureTitle: 'Essential social infrastructure',
    socialInfrastructureDesc: 'Affordable food · public health · schools and childcare · libraries · parks · transit · care and civic services',
    accessUnscoredNote: "We're not scoring this city's walkability. A number can't say if nearby care is affordable, safe, or open when needed — or who disability access and inequality shut out.",
    collectiveLeversTitle: 'Collective levers',
    collectiveLeversDesc: 'Frequent public transit · social and affordable housing near services · publicly funded care, health and education · safe streets · shade and public space · democratic neighbourhood planning',

    // Mission Briefing
    missionBriefingTitle: 'Six guesses. One city on Earth. Find it.',
    missionBriefingSubtitle: 'Every miss cracks it open — how climate, public money and urban form shape daily life there.',
    briefingRead: 'Read.',
    briefingReadDesc: 'Start with the present-day climate profile.',
    briefingGuess: 'Guess.',
    briefingGuessDesc: 'Distance, direction, region and comparison hints guide you.',
    briefingUnlock: 'Unlock.',
    briefingUnlockDesc: 'People, urban form, 2050 estimates, a no-label map, then one final fact.',
    missionBriefingFootnote: 'Averages lie by omission. Ask who actually reaches housing, care, work, shade and safety near this city—and whose time, health and labour cover the shortfall.',

    // Map & Controls
    fifteenMinWalkBadge: '≈ 15 min walk · 1.2 km radius',
    urbanMapLocked: 'Urban Sprawl Map Locked',
    urbanMapLockedDesc: 'Reveals the high-contrast built-up morphology, road grid, and coastline footprint of the mystery city without labels.',
    readyBadge: 'Ready',
    unlocksOnGuessN: 'Unlocks on Guess {n}',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    resetView: 'Reset view',

    // Victory Modal & Debrief
    theSharedCity: 'The shared city',
    sharedCityDesc: 'Urban outcomes reflect public budgets, land rules, ownership and collective power — not individual choices alone. Improvement should expand access without pricing people out.',
    gameplayDisclaimer: 'Climate values have a source; the other numbers are estimates. See How to play.',
    statClimate: 'Climate',
    statMeanTemp: 'Mean temp',
    statMetro: 'Metro',
    statElevation: 'Elevation',
    educationalDebrief: 'Educational debrief',
    cityPhoto: 'City photo',
    photoCreditLabel: 'Photo:',

    // Help Modal
    howToReadCity: 'How to read a city',
    readCityPoint1Title: 'Start with distribution.',
    readCityPoint1Desc: 'Big gaps in exposure, time, wealth and access — hidden behind one average.',
    readCityPoint2Title: 'Treat essentials as shared infrastructure.',
    readCityPoint2Desc: 'Housing, care, health, education, water, mobility, shade, public space.',
    readCityPoint3Title: 'Look beyond personal choice.',
    readCityPoint3Desc: 'Travel and spending, shaped by wages, hours, rents, service location, street safety, public investment.',
    readCityPoint4Title: 'Ask who decides.',
    readCityPoint4Desc: 'Land ownership, budgets, labour conditions, democratic participation — whose needs planning serves.',
    readCityPoint5Title: 'Avoid green displacement.',
    readCityPoint5Desc: 'Climate upgrades that help residents without pricing them out.',
    dataStatusTitle: 'Data status',
    dataStatusP1: 'Temperature and rain are measured at weather stations in almost every city. 2050 values are projections from climate models, shown with their range.',
    dataStatusP2: 'The numbers on people, economy, air, mobility and risk are estimates, without a source for each value yet.',
    dataStatusP3: 'Cityle is a game: please don’t use it for research, policy, health, investment or planning.',
    referencesAndAttribution: 'References and map attribution',
    osmCartoAttribution: 'The street map uses OpenFreeMap tiles (© OpenMapTiles, data from OpenStreetMap). It is a label-free street map, not satellite imagery.',
    whoTransportGuidance: 'WHO urban transport guidance',

    // Dossier & Page Layout
    cluesUnlockedBanner: 'Curated city profiles with directional modelled indicators. Not a research or planning dataset.',
    makeAnotherGuess: 'Make another guess to unlock the next clue group.',
    futureEstimatesDisclaimer: 'Projections for 2041–2070 if emissions stay high (SSP3-7.0): the middle of five climate models, with the lowest and highest below.',
    footerTagline: 'CITYLE · a curated urban-climate deduction game',
    madeByLabel: 'Made by',
    moreGamesLabel: 'More daily games',
    methodologySources: 'Methodology & sources',
    guessMap: 'Guess map',
    cluesFraction: 'Clues',
    bothModesPoolDesc: 'Both modes use the same curated pool of {count} cities.',
    guessesLeft: '{n} LEFT',

    // Robinson Map
    mapPlottedCount: '{n} PLOTTED',

    // Sparkline
    baselineLabel: 'Baseline',
    estimate2050Label: '2050 estimate',
    overlayLabel: 'Overlay',
    touchHoverHint: 'Touch or hover any month',
    presentLabel: 'Present:',
    future2050ArrowLabel: '→ 2050:',

    // Köppen Modal
    koppenCurrentClassHeader: 'CURRENT KÖPPEN-GEIGER CLASS',
    koppenProjected2050Header: 'PROJECTED 2050 KÖPPEN-GEIGER',
    koppenCodeBreakdownHeader: '3-LETTER CLIMATE CODE BREAKDOWN',
    koppenLetter1Label: '1st Letter:',
    koppenLetter2Label: '2nd Letter:',
    koppenLetter3Label: '3rd Letter:',
    closeExplanationLabel: 'Close Explanation',
    closeLabel: 'Close',

    // Comparison Matrix
    otherRegion: 'Other Region',
    populationLabel: 'Population',
    matchLabel: 'Match',
    higherLabel: 'Higher',
    lowerLabel: 'Lower',
    comparisonEmptyState: 'Make a guess. Distance, direction and comparison hints land right here.',

    // Stats Modal — Unlimited & Badges tabs
    badgesTabLabel: 'BADGES',
    currentRunLabel: 'CURRENT RUN',
    bestRunLabel: 'BEST RUN',
    bestGuessLabel: 'BEST GUESS',
    wonLabel: 'WON',
    badgeFirstFlightName: 'First Flight',
    badgeFirstFlightDesc: 'Win your first Cityle round, in any mode.',
    badgeContinentalHopName: 'Continental Hop',
    badgeContinentalHopDesc: 'Win at least once with a target city on each of the 6 continents.',
    badgeClimateCartographerName: 'Climate Cartographer',
    badgeClimateCartographerDesc: 'Win at least once in each of the pool’s 4 Köppen climate groups (A–D).',
    badgeFirstGuessAceName: 'First-Guess Ace',
    badgeFirstGuessAceDesc: 'Identify the mystery city correctly on your very first guess.',
    badgeStreakKeeperName: 'Streak Keeper',
    badgeStreakKeeperDesc: 'Reach a 7-day winning streak in Daily mode.',
    badgeMarathonerName: 'Marathoner',
    badgeMarathonerDesc: 'Play 50 combined games across Daily and Unlimited.',
    badgeDeepDiverName: 'Deep Diver',
    badgeDeepDiverDesc: 'Pull off a win on your final, sixth guess.',
    badgeHardModeCartographerName: 'Hard Mode Cartographer',
    badgeHardModeCartographerDesc: 'Win a round played on Hard difficulty.',
    badgeStreakLegendName: 'Streak Legend',
    badgeStreakLegendDesc: 'Reach a 30-day winning streak in Daily mode.',
    badgeCenturyClubName: 'Century Club',
    badgeCenturyClubDesc: 'Play 100 combined games across Daily and Unlimited.',
    badgeUndefeatedName: 'Undefeated',
    badgeUndefeatedDesc: 'Reach a 20-game winning run in Unlimited mode without a loss.',
    badgeSharpshooterName: 'Sharpshooter',
    badgeSharpshooterDesc: 'Win with a single guess 10 times, combined across Daily and Unlimited.',
    badgeNeverSayDieName: 'Never Say Die',
    badgeNeverSayDieDesc: 'Pull off a win on your final, sixth guess 10 times, combined across Daily and Unlimited.',
    badgeUnlockedOn: 'Unlocked {date}',
    badgeLockedLabel: 'Locked',
    newBadgeUnlocked: 'New badge unlocked!',

    // Daily Archive modal
    archiveTitle: 'DAILY ARCHIVE',
    archiveCycleLabel: 'Cycle {cycle} · Puzzles {start}–{end}',
    closeArchive: 'Close archive',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    archiveDayLabel: 'Puzzle #{n}',
    archiveTodayLabel: 'Today',
    archiveStatusWon: 'Won',
    archiveStatusLost: 'Lost',
    archiveStatusInProgress: 'In progress',
    archiveStatusUnplayed: 'Unplayed',

    // Share failure fallback
    shareErrorTitle: "Couldn't share automatically",
    shareErrorHint: 'Copy the text below by hand, or give it another try.',
    retry: 'Retry',

    // Header wiring: Archive button + Hard Mode toggle
    openArchiveLabel: 'Open Daily Archive',
    openAtlasLabel: 'Open Atlas mode',
    exploreMenuLabel: 'Explore',
    openAlmanacLabel: 'Open City Almanac',
    openMarathonLabel: 'Open Marathon of the Day',
    openPlaylistsLabel: 'Open Curated Playlists',
    openTimeMachineLabel: 'Open Climate Time Machine',
    openQuickfireLabel: 'Open Sixty-Second Cityle',
    openNotesLabel: "Open Curator's Notes",
    exploreGroupReferenceLabel: 'Reference',
    exploreGroupPlayLabel: 'Play',
    exploreGroupReadLabel: 'Read',
    difficultyStandard: 'Standard',
    difficultyHard: 'Hard',
    difficultyToggleHint: 'Hard Mode: no free clues — every category, including Climate & Air, costs a token, spent in order',
    difficultyLockedHint: 'Difficulty locks once you start guessing',
    hardModeSectionLockedDesc: 'Hard Mode delays even the baseline climate and air quality clues by one guess.',
    livesModeOn: 'Lives On',
    livesModeOff: 'Lives Off',
    livesModeToggleHint: 'Lives Mode: start with 3 lives, lose one on a weak guess',
    livesModeLockedHint: 'Lives Mode locks once you start guessing',
    moreWaysToPlayNote: 'Looking for more ways to play? Check the Explore menu in the header for more modes.',

    // Win/loss reaction ladder
    winHeadline1: 'UNREAL.',
    winSubline1: 'One guess, one city, zero hesitation. Screenshot this.',
    winHeadline2: 'SHARP.',
    winSubline2: 'Two guesses to pin a city on the whole map.',
    winHeadline3: 'SOLID READ.',
    winSubline3: 'You triangulated that like you meant it.',
    winHeadline4: 'GOT THERE.',
    winSubline4: 'Took some circling. The pin still dropped.',
    winHeadline5: 'DOWN TO THE WIRE.',
    winSubline5: 'One guess left and you found it anyway.',
    winHeadline6: 'PHEW.',
    winSubline6: 'Last guess. Heart rate: elevated. City: identified.',
    lossHeadline: 'NO DICE.',
    lossSubline: 'No luck this time. Here’s the city: go see what you missed.',
    lossStreakSubline: "That's a {n}-day streak gone. New one starts the second you hit play.",

    // Comparison Matrix near-miss
    soCloseFlag: 'SO CLOSE',
    sameSubtype: 'Similar',

    // "Choose Your Clue" token economy
    clueTabClimateAir: 'Climate & Air',
    clueTabPeopleEconomy: 'People & Economy',
    clueTabMobilityForm: 'Mobility & Form',
    clueTabOutlook2050: '2050 Outlook',
    clueTabPlaceMap: 'Place & Map',
    clueTabBonusInsight: 'Bonus Insight',
    clueTabsAriaLabel: 'Choose a clue category',
    chooseYourClueBanner: 'Each guess earns an Intel Token — spend it now, or bank it for later.',
    spendTokenCta: 'Spend token',
    bankedTokensStatus: '{n} banked — spend anytime',
    lockedTabTooltipNextToken: 'Unlocks with your next token',
    lockedTabTooltipSpendNow: 'Spend a token to unlock',
    bonusInsightLockedTooltip: 'Unlocks on your final guess, or with a leftover token',
    bonusInsightDisclaimer: 'Bonus data for players who like to dig deeper — not required to win, just extra context.',

    // Phase 4 — Almanac (Workstream U)
    almanacTitle: 'City Almanac',
    almanacSubtitle: 'Browse the whole curated pool — photo, flag, and Köppen class only. No spoilers, no stats.',
    almanacFilterContinentLabel: 'Continent',
    almanacFilterKoppenLabel: 'Köppen group',
    almanacFilterPopulationLabel: 'Population',
    almanacTierMegacity: 'Megacity (10M+)',
    almanacTierLarge: 'Large (3–10M)',
    almanacTierMid: 'Mid (1–3M)',
    almanacTierSmallMid: 'Small-mid (under 1M)',
    almanacSearchPlaceholder: 'Search by city or country...',
    almanacCompareCta: 'Compare',
    almanacClearFilters: 'Clear filters',
    almanacResultsCount: '{n} of {total} cities',
    almanacEmptyState: 'No cities match these filters. Try clearing one.',
    almanacLoadMore: 'Load more cities',

    // Phase 4 — Photo mode (Workstream V)
    photo: 'PHOTO',
    photoModePinnedHint: 'Your only free clue — everything else costs a token.',

    // Phase 4 — Marathon mode (Workstream T)
    marathonEyebrow: 'MARATHON #{n}',
    marathonPageTitle: 'Marathon of the Day',
    marathonIntro:
      'Five curated cities, one guess sequence, the same order for every player today. Solve as many as you can — your total score is directly comparable to anyone else who runs it.',
    marathonRoundProgress: 'City {current} of {total}',
    marathonSummaryEyebrow: 'MARATHON COMPLETE',
    marathonSummaryTitle: 'Run Complete',
    marathonSummarySubtitle: "Here's how today's five-city run went.",
    marathonTotalScoreLabel: 'Total Score',
    marathonTableCity: 'City',
    marathonTableGuesses: 'Guesses',
    marathonTableResult: 'Result',
    marathonResultWon: 'Solved',
    marathonResultLost: 'Unsolved',
    marathonShareCta: 'Share Marathon Result',
    marathonComeBackTomorrow: "Tomorrow's Marathon is a fresh five-city sequence.",
    marathonBackToCityle: '← Back to Cityle',

    // Cross-mode "Related" strip (Workstream QQ)
    relatedModesLabel: 'Try next:',
    atlasModeName: 'Atlas',

    // Phase 5 — Onboarding (Workstream BB)
    welcomeTitle: 'WELCOME TO CITYLE',
    welcomeIntro: 'Somewhere on Earth, a real city is waiting to be identified. You have six guesses to find it.',
    welcomeGuessFeedback: 'Each guess reveals distance, direction, and whether the population and climate roughly match.',
    welcomeClueMechanic: 'Every guess also earns an Intel Token — spend it to unlock one category of clues about the city, or bank it for later.',
    welcomeDismissCta: "Let's Play",
    replayWelcomeGuide: 'New here? Replay the welcome guide',

    // Phase 5 — Playlists (Workstream AA)
    playlistsPageTitle: 'Curated Playlists',
    playlistsPageIntro:
      'Themed runs through the city pool — same guess-and-clue mechanics as Marathon, built around one climate or urban angle at a time. Play any playlist, in any order, whenever you like.',
    playlistCityCount: '{n} cities',
    playlistPlayCta: 'Play',
    playlistPageEyebrow: 'CURATED PLAYLIST',
    playlistNotFoundTitle: "This playlist doesn't exist.",
    playlistNotFoundMessage:
      "It may have been mistyped or removed. Head back to see every playlist that's actually live.",
    playlistSummaryEyebrow: 'PLAYLIST COMPLETE',
    playlistSummarySubtitle: "Here's how your run through {name} went.",
    playlistShareCta: 'Share Playlist Result',
    playlistComeBackAnytime: "Playlists aren't day-locked — play this one again anytime.",

    // Phase 7 — Climate Time Machine (Workstream II)
    timeMachineEyebrow: 'CLIMATE TIME MACHINE',
    timeMachinePageTitle: 'Climate Time Machine',
    timeMachineIntro: 'Every city already has a projected 2050 climate — we fast-forward one at random.',
    timeMachineHookTitle: 'In 2050, somewhere on Earth, the climate will feel like this.',
    timeMachineHookSubtitle: 'Which city is this forecast for?',
    timeMachineProjectedTempLabel: '2050 Projected Temp',
    timeMachineRevealIntro: 'This is the projected climate of:',
    timeMachinePlayAgain: 'Play Again',
    timeMachineLoading: 'Fast-forwarding a random city to 2050…',
    timeMachineRelatedLabel: 'Try next:',
    timeMachineRelatedQuickfire: 'Quickfire',
    timeMachineRelatedNotes: "Curator's Notes",

    crypticClueLabel: 'Cryptic Clue',

    // Phase 7 — Quickfire (Workstream MM)
    quickfireEyebrow: 'QUICKFIRE',
    quickfireTitle: 'Sixty-Second Cityle',
    quickfireIntro: 'Four cities, one stat, sixty seconds on the clock. Tap the city that wins each round.',
    quickfireBestScoreLabel: 'Best score',
    quickfireStartCta: 'Start',
    quickfireTimeLeftLabel: 'Time left',
    quickfireScoreLabel: 'Score',
    quickfireQuestionHighest: 'Which of these cities has the highest {field}?',
    quickfireQuestionLowest: 'Which of these cities has the lowest {field}?',
    quickfireFieldPopulation: 'metro population',
    quickfireFieldPm25: 'annual PM2.5 pollution',
    quickfireFieldElevation: 'elevation',
    quickfireFieldTemp: 'average annual temperature',
    quickfireFieldTreeCanopy: 'tree canopy cover',
    quickfireFieldTransit: 'transit & active-travel commuting share',
    quickfireFieldEquatorDistance: 'distance from the equator',
    quickfireCorrectAnnounce: 'Correct!',
    quickfireIncorrectAnnounce: 'Incorrect — it was {city}.',
    quickfireFinishedEyebrow: "TIME'S UP",
    quickfireFinishedTitle: 'Session Complete',
    quickfireFinalScoreLabel: 'Final score',
    quickfireNewBestBadge: 'New best!',
    quickfirePlayAgainCta: 'Play Again',

    notesPageEyebrow: "CURATOR'S NOTES",
    notesPageTitle: "Curator's Notes",
    notesPageIntro:
      "Short, first-person essays on why specific cities earned a spot in this pool, what the data can't tell you, and a few opinions I'm not hiding.",
    notesFeaturedBadge: "Today's featured note",
    notesMoreHeading: 'More notes',
  },
  es: {
    locale: 'es',
    siteTitle: 'Cityle — Adivina la ciudad por su clima',
    playCityle: 'Jugar a Cityle',
    challengeShareText: '¿Crees que puedes encontrar esta ciudad antes que yo?',
    notesLanguageNote: 'Los ensayos están en inglés.',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'No hay ninguna página en esta dirección. Puede que el enlace esté mal escrito o ya no exista.',
    yearUnit: 'año',
    ageUnit: 'años',
    photoClueAlt: "Foto pista. La ciudad queda oculta hasta el final de la partida.",
    thisCity: "esta ciudad",
    headerTagline: "deducción de clima urbano",
    gameModeLabel: "Modo de juego",
    statisticsLabel: "Estadísticas",
    marathonLoading: "Cargando el maratón de hoy…",
    atlasTitle: "Atlas de Cityle",
    atlasHeading: "Compara dos ciudades",
    atlasIntro: "Elige dos ciudades para ver juntos su clima, su población, su transporte y su futuro en 2050.",
    atlasCityA: "Ciudad A",
    atlasCityB: "Ciudad B",
    atlasSearchFirst: "Busca la primera ciudad...",
    atlasSearchSecond: "Busca la segunda ciudad...",
    atlasSelect: "elegir",
    atlasChange: "Cambiar",
    atlasComparing: "Comparando {a} y {b}…",
    atlasCompareOthers: "Comparar otras ciudades",
    appName: 'CITYLE',
    tagline: 'URBANO Y CLIMA',
    subTagline: 'DEDUCCIÓN URBANA Y CLIMÁTICA CURADA',
    daily: 'DIARIO',
    unlimited: 'ILIMITADO',
    nextRandom: 'Siguiente Ciudad',
    streak: 'RACHA',
    urbanDossier: 'Dossier Urbano',
    guesses: 'Intentos',
    submitGuess: 'ENVIAR INTENTO',
    searchPlaceholder: 'Buscar una ciudad (ej. Madrid, Tokio, Nairobi, Vancouver...)',
    gameFinished: 'Juego terminado — mira tus resultados abajo',
    viewResults: 'Ver Resultados',
    guessHistory: 'HISTORIAL DE INTENTOS',
    distanceAndFeedback: 'DISTANCIA Y COMPARATIVA',
    targetFound: '¡CIUDAD ENCONTRADA!',
    waitingForGuess: 'Esperando intento...',
    tooLow: '(Más alto)',
    tooHigh: '(Más bajo)',
    sameCountry: 'Mismo País',
    region: 'REGIÓN',
    metroPop: 'POB. METRO',
    pm25Aqi: 'PM2.5 AQI',
    koppenClass: 'CLASE KÖPPEN',
    sameGroup: 'Mismo Grupo',
    different: 'Diferente',
    whyTheseStats: '¿POR QUÉ TIENE ESTA CIUDAD ESTAS ESTADÍSTICAS?',
    cityIdentified: 'CIUDAD LOCALIZADA.',
    mysteryRevealed: 'SIN INTENTOS. AQUÍ TIENES LA CIUDAD.',
    solvedInGuesses: 'Resuelto en {n}/6 intentos',
    completedAttempts: 'No encontrada tras {n} intentos',
    planningFact: 'Dato Urbanístico',
    shareGrid: 'COMPARTIR RESULTADOS',
    shareResultCard: 'COMPARTIR RESULTADO',
    challengeAFriend: 'RETAR A UN AMIGO',
    getPostcard: 'OBTENER POSTAL',
    copied: '¡COPIADO AL PORTAPAPELES!',
    playNextRandom: 'JUGAR OTRA CIUDAD ALEATORIA',
    nextDailyIn: 'El próximo Cityle diario sale en 24 horas',
    statsTitle: 'ESTADÍSTICAS DEL JUGADOR',
    played: 'JUGADAS',
    winRate: '% VICTORIAS',
    currentStreak: 'RACHA',
    maxStreak: 'MÁXIMA',
    guessDistribution: 'DISTRIBUCIÓN DE INTENTOS',
    helpTitle: 'CÓMO JUGAR Y FUENTES DE DATOS',
    howToPlay: 'Cómo Jugar',
    menuLabel: 'Menú',
    languageLabel: 'Idioma',
    challengeModeLabel: 'Desafío',
    objectiveText: 'Adivina la ciudad global misteriosa en 6 intentos usando sus trayectorias climáticas, calidad del aire, economía, demografía y forma urbana.',
    clueUnlocks: 'DESBLOQUEO PROGRESIVO DE PISTAS',
    searchNoMatch: "Ninguna ciudad coincide con «{query}».",
    livesLeft: "Vidas restantes: {n}",
    nextRoundCta: "Siguiente ciudad",
    finishRunCta: "Ver puntuación final",
    roundAnswerLabel: "La ciudad era",
    higherThanPool: "Más alto que el {n}% de ciudades",
    helpFreeClue: "Gratis desde el principio",
    helpTokenClue: "1 token",
    helpLastClue: "Solo en el último intento",
    helpTokenIntro: "Cada intento te da un token. Gástalo en la pista que quieras o guárdalo.",
    mapUnavailable: 'No se pudo cargar el mapa. Comprueba tu conexión y vuelve a abrir esta pista.',
    clueStart: 'Base Climática y Aire (Köppen, Temp, Lluvia, PM2.5, Elevación, Climograma)',
    clueG1: 'Personas y Desigualdad (Población, Densidad, Gini, Edad)',
    clueG2: 'Movilidad, Cuidados e Infraestructura Compartida',
    clueG3: 'Proyecciones 2050 y Ciudad Análoga 2050',
    clueG4: 'Mapa Urbano sin Etiquetas',
    clueG5: 'Dato extra (renta, riesgo de inundación, ciudades gemelas en clima)',
    tilesAndDirection: 'CASILLAS Y DIRECCIÓN',
    exactTileDesc: 'El valor está dentro del ±10-15% de la ciudad misteriosa.',
    sameGroupTileDesc: 'Mismo continente o grupo climático Köppen (ej. Templado C).',
    distanceTileDesc: 'Distancia ortodrómica y rumbo de brújula hacia la ciudad objetivo.',
    glossaryTitle: 'GLOSARIO DE INDICADORES',
    glossaryKoppen: 'Clasificación Köppen: A: Tropical, B: Árido, C: Templado (Mediterráneo Csa, Oceánico Cfb), D: Continental.',
    glossaryPm25: 'Calidad del Aire PM2.5: Partículas finas (<2.5µm). Límite guía OMS anual: 5 µg/m³.',
    glossaryUhi: 'Isla de Calor Urbana (UHI): Exceso de temperatura en el centro urbano respecto al entorno rural.',
    glossaryTransit: 'Cuota No Motorizada: % de desplazamientos diarios en transporte público, a pie o en bicicleta.',
    dataSourcesTitle: 'CITAS CIENTÍFICAS Y FUENTES DE DATOS',
    sourceKoppen: 'Clases climáticas: calculadas a partir de los valores mensuales mostrados, con las reglas Köppen-Geiger de Beck et al. (2018), doi:10.1038/sdata.2018.214.',
    sourceAir: 'Calidad del aire: media de PM2.5 de 2021–2023 a menos de 10 km de la ciudad, de los mapas por satélite SatPM2.5 V6.GL.02.04 (Shen et al. 2024, doi:10.1021/acsestair.3c00054, CC BY 4.0). Es una estimación de un modelo; los lugares con mucho polvo son los menos seguros.',
    sourceEstimates: 'Movilidad, arbolado, isla de calor, agua y riesgo de inundación: estimaciones introducidas a mano. Todavía no podemos citar una fuente para cada valor.',
    sourceClimateToday: 'Clima actual: normales climatológicas 1991–2020 de la OMM (NOAA NCEI, doi:10.25921/800j-vn07); donde no hay, medias de estaciones de NOAA GHCN-Monthly v4; en unas pocas ciudades, la malla CHELSA V2.1.',
    sourceProjections: 'Clima en 2050: el cambio entre 1981–2010 y 2041–2070 en cinco modelos climáticos (CMIP6, escenario de altas emisiones SSP3-7.0), de CHELSA V2.1 (Karger et al., doi:10.16904/envidat.228), sumado a los valores actuales tras descontar el calentamiento que ya contienen.',
    sourceAnalogues: 'Gemela climática: la ciudad del juego, a 1.500 km o más, con la temperatura y la lluvia más parecidas mes a mes.',
    panel1Title: '1. Clima Base y Calidad del Aire',
    panel2Title: '2. Personas, Desigualdad y Recursos Compartidos',
    panel3Title: '3. Movilidad, Cuidados e Infraestructura Compartida',
    panel4Title: '4. El clima en 2050',
    mapTitle: 'RADAR DE INTENTOS EN PROYECCIÓN ROBINSON',
    panel6Title: 'PISTA DE URBANISMO Y GEOGRAFÍA',
    visualClueTitle: 'MAPA URBANO SIN ETIQUETAS',
    briefingTitle: 'INSTRUCCIONES DE MISIÓN // CÓMO JUGAR',
    briefingObjective: 'Adivina la ciudad global misteriosa en 6 intentos usando pistas urbanas y climáticas curadas.',
    briefingStep1: 'Analiza el clima base (clase Köppen, climograma Walter-Lieth de 12 meses), elevación y calidad del aire de la OMS.',
    briefingStep2: 'Busca y envía cualquier ciudad global para recibir la distancia en kilómetros, la dirección de la brújula (🧭 ↗️ NE) y pistas de mayor/menor.',
    briefingStep3: 'Cada intento desbloquea demografía, movilidad, estimaciones orientativas para 2050, un mapa urbano sin etiquetas y una pista final.',
    briefingDismiss: 'ENTENDIDO // CERRAR',
    briefingToggle: 'Ver Instrucciones',
    currentKoppenLabel: 'Köppen Actual',
    meanTempLabel: 'Temp. Media Anual',
    annualRainLabel: 'Precipitación Anual',
    elevationLabel: 'Elevación',
    pm25Label: 'PM2.5 Anual',
    smogSeasonLabel: 'Pico de Contaminación',
    densityLabel: 'Densidad Urbana',
    gdpLabel: 'PIB por Persona',
    giniLabel: 'Desigualdad (Gini)',
    medianAgeLabel: 'Edad Mediana',
    modalShareLabel: 'Cuota No Motorizada',
    canopyLabel: 'Cobertura Arbórea',
    uhiLabel: 'Isla de Calor (UHI)',
    koppen2050Label: 'Köppen Proyectado 2050',
    tempAnomalyLabel: 'Calentamiento a 2050',
    rainShiftLabel: 'Variación Lluvia 2050',
    coastalRiskLabel: 'Riesgo Inundación Costera',
    waterStressLabel: 'Estrés Hídrico 2050',
    hottestMonthLabel: 'Mes más cálido, máxima diaria',
    rangeLabel: 'de {low} a {high}',
    todayValueLabel: 'hoy {n}',
    lowEmissionsNote: 'Si las emisiones bajan rápido (SSP1-2.6), el valor central es +{n} °C.',
    lowEmissionsWarmerNote: 'Aquí es más alto porque ese escenario también limpia la bruma contaminante que hoy frena parte del sol.',
    rulesLabel: 'Reglas',
    rulesClimate: 'Clima',
    rulesClassic: 'Clásicas',
    rulesClimateHint: 'Acierta por el clima. Las pistas cuestan puntos.',
    rulesClassicHint: 'Distancia y dirección exactas. Cada intento da una pista.',
    rulesLockedHint: 'Las reglas no cambian una vez empezada la partida.',
    hardModeClimateHint: 'Modo Difícil: las pistas cuestan el doble',
    mysteryYear: 'El año de la ciudad misteriosa',
    stripesCold: 'frío',
    stripesHot: 'calor',
    stripesRainLegend: 'barras: lluvia',
    pointsCount: '{n} puntos',
    pointsLabel: 'Puntos',
    clueShopTitle: 'Pistas',
    clueShopHint: 'Cada pista resta puntos. Cada fallo también (−10).',
    clueShopOver: 'Fin de la partida: todas las pistas están abiertas.',
    clueClimateNumbers: 'El clima en cifras',
    clueBuiltUpMap: 'Mapa urbano',
    cluePlace: 'Foto y dato',
    cluePhotoModePlace: 'Dato de la ciudad',
    climateMatchTitle: 'Parecido climático',
    arrowsHint: 'Las flechas describen la ciudad misteriosa.',
    warmerLabel: 'Más cálida',
    colderLabel: 'Más fría',
    similarTempLabel: 'Temperatura parecida',
    wetterLabel: 'Más lluviosa',
    drierLabel: 'Más seca',
    similarRainLabel: 'Lluvia parecida',
    biggerLabel: 'Más grande',
    smallerLabel: 'Más pequeña',
    similarSizeLabel: 'Tamaño parecido',
    bandUnder: 'A menos de {b} km',
    bandBetween: 'A {a}–{b} km',
    bandOver: 'A más de {a} km',
    climateEmptyState: 'Mira las franjas y prueba con una ciudad de año parecido.',
    todayAnd2050: 'La ciudad hoy y en 2050',
    todayLabel: 'Hoy',
    annualRainShort: 'de lluvia al año',
    twin2050: 'De las ciudades del juego, su clima de 2050 se parece sobre todo al de {city} hoy.',
    welcomeStripes: 'Las franjas muestran su año: el color es la temperatura y las barras, la lluvia. Cada intento te dice cuánto se parecen los dos climas y si la ciudad misteriosa es más cálida, lluviosa o grande.',
    welcomePoints: 'Empiezas con 100 puntos. Cada fallo resta 10, y cada pista que abras también cuesta.',
    welcomeClassic: '¿Prefieres distancias y direcciones exactas? Elige las reglas clásicas bajo el buscador antes del primer intento.',
    missionSubtitlePhoto: 'Empieza por la foto y acierta su clima.',
    missionSubtitleClimate: 'Lee su año en las franjas y acierta su clima.',
    briefingReadClimate: 'El color es la temperatura y las barras, la lluvia, desde enero.',
    briefingGuessClimate: 'Mira cuánto se parecen los climas y si la ciudad es más cálida, lluviosa o grande.',
    briefingUnlockClimate: 'Abre una pista cuando la necesites. Cada una cuesta puntos.',
    monthWords: 'helado,frío,templado,cálido,caluroso',
    rainWords: 'seco,algo de lluvia,lluvioso',
    climateMatchLabel: '{n} % de parecido',
    climateSourceNormals: 'Medido en una estación meteorológica, {years} (normales oficiales)',
    climateSourceArchive: 'Medido en una estación meteorológica, {years} (archivo de NOAA)',
    climateSourceGrid: 'Modelizado, {years} (CHELSA): sin una estación adecuada cerca',
    temperatureLabel: 'Temperatura',
    rainfallLabel: 'Lluvia',
    pm25Source: 'modelizado con satélites y estaciones, 2021–2023 (SatPM2.5)',
    wholeCountry: 'todo el país, {year}',
    noRecentFigure: 'sin dato reciente',
    estimateNoSource: 'estimación, todavía sin fuente',
    populationSourceAgglomeration: 'Naciones Unidas, 2025, el área metropolitana tal como la delimita el país',
    populationSourceDense: 'Naciones Unidas, 2025, la zona densa y continua',
    populationSourceNational: 'instituto nacional de estadística, 2024 o 2025',
    countrySources: 'Datos del país: ONU, Banco Mundial y Global Carbon Budget.',
    sourcePeople: 'Tamaño de la ciudad: World Urbanization Prospects de Naciones Unidas, para 2025. Usamos el mayor de dos recuentos: el área metropolitana tal como la delimita cada país (edición de 2018, una proyección) y la zona densa y continua, con una misma regla para todos los países (edición de 2025). La densidad es la de la zona densa. CC BY 3.0 IGO. Tres ciudades pequeñas y poco densas usan el dato de su instituto nacional de estadística (Australian Bureau of Statistics, US Census Bureau).',
    sourceCountries: 'La renta, la desigualdad, la edad y el carbono son datos de todo el país, no de la ciudad, con su año: World Population Prospects 2024 de la ONU, Banco Mundial y Global Carbon Budget, a través de Our World in Data (CC BY 4.0). La renta está en dólares de 2021 a precios locales (PPA).',
    estimatesNote: 'Estimaciones, todavía sin una fuente para cada valor.',
    carbonLabel: 'CO₂ por Persona',
    cddLabel: 'Demanda Refrigeración (CDD)',
    currentClimateTwin: 'Gemela Climática Actual',
    futureClimateAnalogue: 'Ciudad Análoga en 2050',
    unlockPromptDemo: 'Envía 1 intento para desbloquear demografía y economía',
    unlockPromptMobility: 'Envía 2 intentos para desbloquear movilidad, huella de carbono e infraestructura verde',
    unlockPromptMap: 'Se desbloquea en el Intento 4',
    mapLockedTitle: 'Radar Robinson Bloqueado',
    mapLockedDesc: 'Visualiza las posiciones espaciales de todos los intentos del jugador.',
    mapUnlocked: 'DESBLOQUEADO',
    scaleKm: '5 km',
    urbanFabric: 'Tejido Urbano',
    water: 'Agua',
    annualCycle: 'Ciclo Anual de 12 Meses',
    tempLine: 'Temp (°C)',
    rainBars: 'Lluvia (mm)',
    congrats: '¡ENHORABUENA!',
    debrief: 'ANÁLISIS',
    dataSources: 'Fuentes de Datos y Citas',
    moreGames: 'Juegos y Proyectos',
    climatleLink: 'Climatle',

    // Everyday Access
    everydayAccessTitle: 'Acceso cotidiano · proximidad y cuidados',
    everydayAccessDesc: 'Toda persona debería poder satisfacer sus necesidades cotidianas sin verse obligada a depender del coche ni perder horas en desplazamientos. El círculo de 1,2 km es una lente espacial, no una puntuación ni una restricción.',
    builtFormContext: 'Contexto morfológico',
    formContextRadial: 'El acceso central suele ser elevado mientras la periferia asume trayectos largos y radiales.',
    formContextLinear: 'Los puentes y corredores lineales pueden hacer que destinos cercanos requieran rodeos considerables.',
    formContextCoastal: 'La costa y la fragmentación geográfica hacen que la distancia en línea recta sea engañosa.',
    formContextIsland: 'Los pasos marítimos hacen que los tiempos reales de red sean más relevantes que un simple radio.',
    formContextGrid: 'Una cuadrícula conectada favorece la caminabilidad local, pero la zonificación dispersa puede alargar viajes.',
    formContextValley: 'La topografía y los corredores encajonados producen accesos muy desiguales entre barrios.',
    formContextDelta: 'Canales fluviales, puentes y áreas inundables pueden interrumpir trayectos de proximidad.',
    socialInfrastructureTitle: 'Infraestructura social esencial',
    socialInfrastructureDesc: 'Alimentación asequible · salud pública · escuelas e infantil · bibliotecas · parques · transporte público · cuidados y servicios cívicos',
    accessUnscoredNote: 'Esta ciudad no tiene nota de caminabilidad: un número no dice si el cuidado cercano es asequible, seguro o abre a tiempo, ni a quién excluye la falta de accesibilidad universal y la desigualdad.',
    collectiveLeversTitle: 'Palancas colectivas',
    collectiveLeversDesc: 'Transporte público frecuente · vivienda social y asequible junto a servicios · sanidad, cuidados y educación públicas · calles seguras · sombra y espacio público · planificación democrática de barrio',

    // Mission Briefing
    missionBriefingTitle: 'Seis intentos para dar con una ciudad del planeta.',
    missionBriefingSubtitle: 'Cada fallo abre otra capa—cómo el clima, el dinero público y la forma urbana moldean la vida diaria allí.',
    briefingRead: 'Lee.',
    briefingReadDesc: 'Comienza con el perfil climático actual.',
    briefingGuess: 'Intenta.',
    briefingGuessDesc: 'Oriéntate con la distancia, el rumbo y las comparaciones relativas.',
    briefingUnlock: 'Desbloquea.',
    briefingUnlockDesc: 'Población, forma urbana, proyecciones 2050, un mapa mudo y una pista final.',
    missionBriefingFootnote: 'Las medias mienten por omisión. Pregúntate quién llega de verdad a la vivienda, los cuidados, el trabajo, la sombra y la seguridad de esta ciudad—y de quién es el tiempo, la salud y el trabajo que cubren la diferencia.',

    // Map & Controls
    fifteenMinWalkBadge: '≈ 15 min a pie · radio de 1,2 km',
    urbanMapLocked: 'Mapa Urbano Bloqueado',
    urbanMapLockedDesc: 'Muestra la morfología urbana, la trama viaria y la línea de costa de la ciudad misteriosa sin etiquetas.',
    readyBadge: 'Listo',
    unlocksOnGuessN: 'Se desbloquea en el Intento {n}',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    resetView: 'Restablecer vista',

    // Victory Modal & Debrief
    theSharedCity: 'La ciudad compartida',
    sharedCityDesc: 'Los resultados urbanos son fruto de presupuestos públicos, régimen del suelo y poder colectivo—no solo de decisiones individuales. La mejora debe ensanchar el acceso sin expulsar a la población.',
    gameplayDisclaimer: 'Los datos de clima tienen fuente; las demás cifras son estimaciones. Mira Cómo jugar.',
    statClimate: 'Clima',
    statMeanTemp: 'Temp. media',
    statMetro: 'Población',
    statElevation: 'Elevación',
    educationalDebrief: 'Resumen educativo',
    cityPhoto: 'Foto de la ciudad',
    photoCreditLabel: 'Foto:',

    // Help Modal
    howToReadCity: 'Cómo leer una ciudad',
    readCityPoint1Title: 'Comienza por la distribución.',
    readCityPoint1Desc: 'Grandes diferencias en exposición, tiempo, renta y acceso — ocultas tras un solo promedio.',
    readCityPoint2Title: 'Trata lo esencial como infraestructura compartida.',
    readCityPoint2Desc: 'Vivienda, cuidados, salud, educación, agua, movilidad, sombra, espacio público.',
    readCityPoint3Title: 'Mira más allá de la elección individual.',
    readCityPoint3Desc: 'Consumo y movilidad, condicionados por salarios, jornadas, alquileres, ubicación de servicios, diseño viario.',
    readCityPoint4Title: 'Pregúntate quién decide.',
    readCityPoint4Desc: 'Propiedad del suelo, presupuestos, condiciones laborales, participación democrática — a quién sirve el urbanismo.',
    readCityPoint5Title: 'Evita el desplazamiento verde.',
    readCityPoint5Desc: 'Mejoras climáticas que benefician a quien ya vive ahí, sin encarecer sus casas.',
    dataStatusTitle: 'Estado de los datos',
    dataStatusP1: 'La temperatura y la lluvia se miden en estaciones meteorológicas en casi todas las ciudades. Los valores de 2050 son proyecciones de modelos climáticos y se muestran con su rango.',
    dataStatusP2: 'Las cifras de población, economía, aire, movilidad y riesgo son estimaciones, todavía sin una fuente para cada valor.',
    dataStatusP3: 'Cityle es un juego: no lo uses para investigación, políticas públicas, salud, inversión ni planificación.',
    referencesAndAttribution: 'Referencias y atribución cartográfica',
    osmCartoAttribution: 'El mapa de calles usa teselas de OpenFreeMap (© OpenMapTiles, datos de OpenStreetMap). Es un mapa viario mudo, no fotografía satelital.',
    whoTransportGuidance: 'Guía de transporte urbano saludable de la OMS',

    // Dossier & Page Layout
    cluesUnlockedBanner: 'Perfiles urbanos curados con indicadores modelados orientativos. No es un dataset para investigación o planificación.',
    makeAnotherGuess: 'Haz otro intento para desbloquear el siguiente grupo de pistas.',
    futureEstimatesDisclaimer: 'Proyecciones para 2041–2070 si las emisiones siguen altas (SSP3-7.0): el valor central de cinco modelos climáticos, con el más bajo y el más alto debajo.',
    footerTagline: 'CITYLE · juego de deducción urbana y climática curado',
    madeByLabel: 'Hecho por',
    moreGamesLabel: 'Más juegos diarios',
    methodologySources: 'Metodología y fuentes',
    guessMap: 'Mapa de intentos',
    cluesFraction: 'Pistas',
    bothModesPoolDesc: 'Ambos modos utilizan el mismo conjunto curado de {count} ciudades.',
    guessesLeft: 'QUEDAN {n}',

    // Robinson Map
    mapPlottedCount: '{n} TRAZADAS',

    // Sparkline
    baselineLabel: 'Referencia',
    estimate2050Label: 'Estimación 2050',
    overlayLabel: 'Superposición',
    touchHoverHint: 'Toca o pasa el cursor sobre un mes',
    presentLabel: 'Actual:',
    future2050ArrowLabel: '→ 2050:',

    // Köppen Modal
    koppenCurrentClassHeader: 'CLASE KÖPPEN-GEIGER ACTUAL',
    koppenProjected2050Header: 'KÖPPEN-GEIGER PROYECTADO 2050',
    koppenCodeBreakdownHeader: 'DESGLOSE DEL CÓDIGO CLIMÁTICO DE 3 LETRAS',
    koppenLetter1Label: '1ª Letra:',
    koppenLetter2Label: '2ª Letra:',
    koppenLetter3Label: '3ª Letra:',
    closeExplanationLabel: 'Cerrar Explicación',
    closeLabel: 'Cerrar',

    // Comparison Matrix
    otherRegion: 'Otra Región',
    populationLabel: 'Población',
    matchLabel: 'Coincide',
    higherLabel: 'Más alto',
    lowerLabel: 'Más bajo',
    comparisonEmptyState: 'Haz un intento. La distancia, dirección y comparativas aparecen aquí mismo.',

    // Stats Modal — pestañas Ilimitado e Insignias
    badgesTabLabel: 'INSIGNIAS',
    currentRunLabel: 'RACHA ACTUAL',
    bestRunLabel: 'MEJOR RACHA',
    bestGuessLabel: 'MEJOR INTENTO',
    wonLabel: 'GANADAS',
    badgeFirstFlightName: 'Primer Vuelo',
    badgeFirstFlightDesc: 'Gana tu primera partida de Cityle, en cualquier modo.',
    badgeContinentalHopName: 'Salto Continental',
    badgeContinentalHopDesc: 'Gana al menos una vez con una ciudad objetivo en cada uno de los 6 continentes.',
    badgeClimateCartographerName: 'Cartógrafo Climático',
    badgeClimateCartographerDesc: 'Gana al menos una vez en cada uno de los 4 grupos climáticos Köppen del juego (A-D).',
    badgeFirstGuessAceName: 'As al Primer Intento',
    badgeFirstGuessAceDesc: 'Acierta la ciudad misteriosa a la primera.',
    badgeStreakKeeperName: 'Guardián de la Racha',
    badgeStreakKeeperDesc: 'Consigue una racha de 7 días ganados seguidos en el modo Diario.',
    badgeMarathonerName: 'Maratoniano',
    badgeMarathonerDesc: 'Juega 50 partidas combinadas entre Diario e Ilimitado.',
    badgeDeepDiverName: 'Buceador Profundo',
    badgeDeepDiverDesc: 'Gana justo en tu sexto y último intento.',
    badgeHardModeCartographerName: 'Cartógrafo Modo Difícil',
    badgeHardModeCartographerDesc: 'Gana una partida jugada en dificultad difícil.',
    badgeStreakLegendName: 'Leyenda de la Racha',
    badgeStreakLegendDesc: 'Consigue una racha de 30 días ganados seguidos en el modo Diario.',
    badgeCenturyClubName: 'Club del Centenar',
    badgeCenturyClubDesc: 'Juega 100 partidas combinadas entre Diario e Ilimitado.',
    badgeUndefeatedName: 'Invicto',
    badgeUndefeatedDesc: 'Consigue una racha de 20 victorias seguidas en el modo Ilimitado sin perder.',
    badgeSharpshooterName: 'Tirador Certero',
    badgeSharpshooterDesc: 'Gana a la primera 10 veces, combinando el modo Diario e Ilimitado.',
    badgeNeverSayDieName: 'Nunca te Rindas',
    badgeNeverSayDieDesc: 'Gana justo en tu sexto y último intento 10 veces, combinando el modo Diario e Ilimitado.',
    badgeUnlockedOn: 'Desbloqueada el {date}',
    badgeLockedLabel: 'Bloqueada',
    newBadgeUnlocked: '¡Nueva insignia desbloqueada!',

    // Modal de Archivo Diario
    archiveTitle: 'ARCHIVO DIARIO',
    archiveCycleLabel: 'Ciclo {cycle} · Retos {start}–{end}',
    closeArchive: 'Cerrar archivo',
    previousMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    archiveDayLabel: 'Reto #{n}',
    archiveTodayLabel: 'Hoy',
    archiveStatusWon: 'Ganado',
    archiveStatusLost: 'Perdido',
    archiveStatusInProgress: 'En curso',
    archiveStatusUnplayed: 'Sin jugar',

    // Aviso de fallo al compartir
    shareErrorTitle: 'No se pudo compartir automáticamente',
    shareErrorHint: 'Copia el texto de abajo a mano, o inténtalo de nuevo.',
    retry: 'Reintentar',

    // Cabecera: botón de Archivo + interruptor de Modo Difícil
    openArchiveLabel: 'Abrir archivo diario',
    openAtlasLabel: 'Abrir modo Atlas',
    exploreMenuLabel: 'Explorar',
    openAlmanacLabel: 'Abrir Almanaque de Ciudades',
    openMarathonLabel: 'Abrir Maratón del Día',
    openPlaylistsLabel: 'Abrir Listas Seleccionadas',
    openTimeMachineLabel: 'Abrir Máquina del Tiempo Climática',
    openQuickfireLabel: 'Abrir Cityle en 60 Segundos',
    openNotesLabel: 'Abrir Notas del Curador',
    exploreGroupReferenceLabel: 'Referencia',
    exploreGroupPlayLabel: 'Jugar',
    exploreGroupReadLabel: 'Leer',
    difficultyStandard: 'Estándar',
    difficultyHard: 'Difícil',
    difficultyToggleHint: 'Modo Difícil: sin pistas gratis — cada categoría, incluida Clima y Aire, cuesta un token, gastado en orden',
    difficultyLockedHint: 'La dificultad se bloquea al empezar a jugar',
    hardModeSectionLockedDesc: 'El Modo Difícil retrasa incluso las pistas básicas de clima y calidad del aire un intento.',
    livesModeOn: 'Vidas Activadas',
    livesModeOff: 'Vidas Desactivadas',
    livesModeToggleHint: 'Modo Vidas: empiezas con 3 vidas y pierdes una con una respuesta floja',
    livesModeLockedHint: 'El Modo Vidas se bloquea al empezar a jugar',
    moreWaysToPlayNote: '¿Buscas más formas de jugar? Consulta el menú Explorar en la cabecera para ver más modos.',

    // Escalera de reacciones de victoria/derrota
    winHeadline1: 'IRREAL.',
    winSubline1: 'Un intento, una ciudad, cero dudas. Captura de pantalla ya.',
    winHeadline2: 'AFILADO.',
    winSubline2: 'Dos intentos para clavar una ciudad en el mapa entero.',
    winHeadline3: 'LECTURA SÓLIDA.',
    winSubline3: 'Triangulaste eso como si lo llevaras claro.',
    winHeadline4: 'AHÍ ESTÁ.',
    winSubline4: 'Diste vueltas, pero el pin cayó igual.',
    winHeadline5: 'AL LÍMITE.',
    winSubline5: 'Un intento de margen y aun así la encontraste.',
    winHeadline6: 'UF.',
    winSubline6: 'Último intento. Pulso a mil. Ciudad identificada.',
    lossHeadline: 'NADA.',
    lossSubline: 'Esta vez no ha habido suerte. Aquí tienes la ciudad: mira lo que te has perdido.',
    lossStreakSubline: 'Se te fue una racha de {n} días. La próxima empieza en cuanto le des a jugar.',

    // Comparativa: casi acierto
    soCloseFlag: 'CASI',
    sameSubtype: 'Similar',

    // Economía de tokens de "Elige tu Pista"
    clueTabClimateAir: 'Clima y Aire',
    clueTabPeopleEconomy: 'Personas y Economía',
    clueTabMobilityForm: 'Movilidad y Forma',
    clueTabOutlook2050: 'Perspectiva 2050',
    clueTabPlaceMap: 'Lugar y Mapa',
    clueTabBonusInsight: 'Dato Extra',
    clueTabsAriaLabel: 'Elige una categoría de pista',
    chooseYourClueBanner: 'Cada intento genera un Token de Inteligencia — gástalo ahora o guárdalo para después.',
    spendTokenCta: 'Gastar token',
    bankedTokensStatus: '{n} en reserva — gástalos cuando quieras',
    lockedTabTooltipNextToken: 'Se desbloquea con tu próximo token',
    lockedTabTooltipSpendNow: 'Gasta un token para desbloquear',
    bonusInsightLockedTooltip: 'Se desbloquea en tu último intento, o con un token sobrante',
    bonusInsightDisclaimer: 'Datos extra para quienes quieren profundizar — no hacen falta para ganar, solo dan más contexto.',

    // Fase 4 — Almanaque (Workstream U)
    almanacTitle: 'Almanaque de Ciudades',
    almanacSubtitle: 'Explora todo el catálogo curado — foto, bandera y clase Köppen, nada más. Sin pistas de más.',
    almanacFilterContinentLabel: 'Continente',
    almanacFilterKoppenLabel: 'Grupo Köppen',
    almanacFilterPopulationLabel: 'Población',
    almanacTierMegacity: 'Megaciudad (10M+)',
    almanacTierLarge: 'Grande (3-10M)',
    almanacTierMid: 'Media (1-3M)',
    almanacTierSmallMid: 'Media-pequeña (menos de 1M)',
    almanacSearchPlaceholder: 'Busca por ciudad o país...',
    almanacCompareCta: 'Comparar',
    almanacClearFilters: 'Quitar filtros',
    almanacResultsCount: '{n} de {total} ciudades',
    almanacEmptyState: 'Ningún resultado con estos filtros. Prueba a quitar alguno.',
    almanacLoadMore: 'Cargar más ciudades',

    // Fase 4 — Modo Foto (Workstream V)
    photo: 'FOTO',
    photoModePinnedHint: 'Tu única pista gratis — el resto cuesta un token.',

    // Fase 4 — Modo Maratón (Workstream T)
    marathonEyebrow: 'MARATÓN #{n}',
    marathonPageTitle: 'Maratón del Día',
    marathonIntro:
      'Cinco ciudades curadas, una secuencia de intentos, el mismo orden para todos hoy. Resuelve las que puedas — tu puntuación total es directamente comparable con la de cualquier otro jugador.',
    marathonRoundProgress: 'Ciudad {current} de {total}',
    marathonSummaryEyebrow: 'MARATÓN COMPLETADO',
    marathonSummaryTitle: 'Recorrido Completado',
    marathonSummarySubtitle: 'Así te fue en el recorrido de cinco ciudades de hoy.',
    marathonTotalScoreLabel: 'Puntuación Total',
    marathonTableCity: 'Ciudad',
    marathonTableGuesses: 'Intentos',
    marathonTableResult: 'Resultado',
    marathonResultWon: 'Resuelta',
    marathonResultLost: 'Sin resolver',
    marathonShareCta: 'Compartir Resultado del Maratón',
    marathonComeBackTomorrow: 'Mañana llega una secuencia de cinco ciudades totalmente nueva.',
    marathonBackToCityle: '← Volver a Cityle',

    // Franja "Relacionado" entre modos (Workstream QQ)
    relatedModesLabel: 'Prueba después:',
    atlasModeName: 'Atlas',

    // Fase 5 — Onboarding (Workstream BB)
    welcomeTitle: 'BIENVENIDO A CITYLE',
    welcomeIntro: 'En algún lugar del mundo te espera una ciudad real. Tienes seis intentos para identificarla.',
    welcomeGuessFeedback: 'Cada intento te da distancia, dirección, y si la población y el clima se parecen a los de la ciudad misteriosa.',
    welcomeClueMechanic: 'Además, cada intento genera un Token de Inteligencia — gástalo para desbloquear una categoría de datos sobre la ciudad, o guárdalo para más adelante.',
    welcomeDismissCta: 'A Jugar',
    replayWelcomeGuide: '¿Nuevo por aquí? Repasa la guía de bienvenida',

    // Fase 5 — Listas seleccionadas (Workstream AA)
    playlistsPageTitle: 'Listas Seleccionadas',
    playlistsPageIntro:
      'Recorridos temáticos por el catálogo de ciudades — la misma mecánica de intentos y pistas que el Maratón, centrada cada vez en un ángulo climático o urbano distinto. Juega cualquier lista, en cualquier orden, cuando quieras.',
    playlistCityCount: '{n} ciudades',
    playlistPlayCta: 'Jugar',
    playlistPageEyebrow: 'LISTA SELECCIONADA',
    playlistNotFoundTitle: 'Esta lista no existe.',
    playlistNotFoundMessage:
      'Puede que el enlace esté mal escrito o que se haya eliminado. Vuelve para ver todas las listas disponibles.',
    playlistSummaryEyebrow: 'LISTA COMPLETADA',
    playlistSummarySubtitle: 'Así te fue en tu recorrido por {name}.',
    playlistShareCta: 'Compartir Resultado de la Lista',
    playlistComeBackAnytime: 'Las listas no están ligadas a un día — juega esta de nuevo cuando quieras.',

    // Fase 7 — Máquina del Tiempo Climática (Workstream II)
    timeMachineEyebrow: 'MÁQUINA DEL TIEMPO CLIMÁTICA',
    timeMachinePageTitle: 'Máquina del Tiempo Climática',
    timeMachineIntro: 'Cada ciudad ya tiene un clima proyectado para 2050 — adelantamos una al azar.',
    timeMachineHookTitle: 'En 2050, en algún lugar del mundo, el clima se sentirá así.',
    timeMachineHookSubtitle: '¿De qué ciudad es esta proyección?',
    timeMachineProjectedTempLabel: 'Temp. Proyectada 2050',
    timeMachineRevealIntro: 'Este es el clima proyectado de:',
    timeMachinePlayAgain: 'Jugar de Nuevo',
    timeMachineLoading: 'Adelantando una ciudad al azar hasta 2050…',
    timeMachineRelatedLabel: 'Prueba después:',
    timeMachineRelatedQuickfire: 'Partida Rápida',
    timeMachineRelatedNotes: 'Notas del Curador',

    crypticClueLabel: 'Pista Críptica',

    // Fase 7 — Quickfire (Workstream MM)
    quickfireEyebrow: 'PARTIDA RÁPIDA',
    quickfireTitle: 'Cityle en 60 Segundos',
    quickfireIntro: 'Cuatro ciudades, un dato, sesenta segundos en el reloj. Toca la ciudad ganadora de cada ronda.',
    quickfireBestScoreLabel: 'Mejor puntuación',
    quickfireStartCta: 'Empezar',
    quickfireTimeLeftLabel: 'Tiempo restante',
    quickfireScoreLabel: 'Puntuación',
    quickfireQuestionHighest: '¿Cuál de estas ciudades tiene el valor más alto en {field}?',
    quickfireQuestionLowest: '¿Cuál de estas ciudades tiene el valor más bajo en {field}?',
    quickfireFieldPopulation: 'población metropolitana',
    quickfireFieldPm25: 'contaminación anual por PM2.5',
    quickfireFieldElevation: 'elevación',
    quickfireFieldTemp: 'temperatura media anual',
    quickfireFieldTreeCanopy: 'cobertura de copa arbórea',
    quickfireFieldTransit: 'porcentaje de desplazamientos en transporte público o activo',
    quickfireFieldEquatorDistance: 'distancia al ecuador',
    quickfireCorrectAnnounce: '¡Correcto!',
    quickfireIncorrectAnnounce: 'Incorrecto — era {city}.',
    quickfireFinishedEyebrow: 'SE ACABÓ EL TIEMPO',
    quickfireFinishedTitle: 'Partida Terminada',
    quickfireFinalScoreLabel: 'Puntuación final',
    quickfireNewBestBadge: '¡Nuevo récord!',
    quickfirePlayAgainCta: 'Jugar de Nuevo',

    notesPageEyebrow: 'NOTAS DEL CURADOR',
    notesPageTitle: 'Notas del Curador',
    notesPageIntro:
      'Ensayos breves en primera persona sobre por qué ciertas ciudades entraron en este catálogo, lo que los datos no pueden contarte, y algunas opiniones que no escondo.',
    notesFeaturedBadge: 'Nota destacada de hoy',
    notesMoreHeading: 'Más notas',
  },
  it: {
    locale: 'it',
    siteTitle: 'Cityle — Indovina la città dal suo clima',
    playCityle: 'Gioca a Cityle',
    challengeShareText: 'Pensi di trovare questa città prima di me?',
    notesLanguageNote: 'I saggi sono in inglese.',
    notFoundTitle: 'Pagina non trovata',
    notFoundText: 'Non c’è nessuna pagina a questo indirizzo. Il link potrebbe essere sbagliato o non più valido.',
    yearUnit: 'anno',
    ageUnit: 'anni',
    photoClueAlt: "Foto indizio. La città resta nascosta fino alla fine della partita.",
    thisCity: "questa città",
    headerTagline: "deduzione di clima urbano",
    gameModeLabel: "Modalità di gioco",
    statisticsLabel: "Statistiche",
    marathonLoading: "Caricamento della maratona di oggi…",
    atlasTitle: "Atlante di Cityle",
    atlasHeading: "Confronta due città",
    atlasIntro: "Scegli due città per vedere fianco a fianco clima, popolazione, trasporti e prospettive al 2050.",
    atlasCityA: "Città A",
    atlasCityB: "Città B",
    atlasSearchFirst: "Cerca la prima città...",
    atlasSearchSecond: "Cerca la seconda città...",
    atlasSelect: "scegli",
    atlasChange: "Cambia",
    atlasComparing: "Confronto tra {a} e {b}…",
    atlasCompareOthers: "Confronta altre città",
    appName: 'CITYLE',
    tagline: 'URBANO E CLIMA',
    subTagline: 'DEDUZIONE URBANA E CLIMATICA CURATA',
    daily: 'GIORNALIERO',
    unlimited: 'ILLIMITATO',
    nextRandom: 'Prossima Città',
    streak: 'SERIE',
    urbanDossier: 'Dossier Urbano',
    guesses: 'Tentativi',
    submitGuess: 'INVIA TENTATIVO',
    searchPlaceholder: 'Cerca una città (es. Madrid, Tokyo, Nairobi, Vancouver...)',
    gameFinished: 'Partita finita — vedi i risultati qui sotto',
    viewResults: 'Vedi Risultati',
    guessHistory: 'CRONOLOGIA TENTATIVI',
    distanceAndFeedback: 'DISTANZA E FEEDBACK METRICHE',
    targetFound: 'CITTÀ TROVATA!',
    waitingForGuess: 'In attesa di tentativo...',
    tooLow: '(Troppo basso)',
    tooHigh: '(Troppo alto)',
    sameCountry: 'Stesso Paese',
    region: 'REGIONE',
    metroPop: 'POP. METRO',
    pm25Aqi: 'PM2.5 AQI',
    koppenClass: 'CLASSE KÖPPEN',
    sameGroup: 'Stesso Gruppo',
    different: 'Diverso',
    whyTheseStats: 'PERCHÉ QUESTA CITTÀ HA QUESTI DATI?',
    cityIdentified: 'CITTÀ INDIVIDUATA.',
    mysteryRevealed: 'TENTATIVI FINITI. ECCO LA CITTÀ.',
    solvedInGuesses: 'Risolto in {n}/6 tentativi',
    completedAttempts: 'Non trovata dopo {n} tentativi',
    planningFact: 'Dato Urbanistico',
    shareGrid: 'CONDIVIDI RISULTATO',
    shareResultCard: 'CONDIVIDI SCHEDA RISULTATO',
    challengeAFriend: 'SFIDA UN AMICO',
    getPostcard: 'OTTIENI CARTOLINA',
    copied: 'COPIATO NEGLI APPUNTI!',
    playNextRandom: 'GIOCA UN\'ALTRA CITTÀ CASUALE',
    nextDailyIn: 'Il prossimo Cityle giornaliero esce tra 24 ore',
    statsTitle: 'STATISTICHE GIOCATORE',
    played: 'GIOCATE',
    winRate: '% VITTORIE',
    currentStreak: 'SERIE',
    maxStreak: 'MASSIMA',
    guessDistribution: 'DISTRIBUZIONE TENTATIVI',
    helpTitle: 'COME GIOCARE E FONTI DEI DATI',
    howToPlay: 'Come Giocare',
    menuLabel: 'Menu',
    languageLabel: 'Lingua',
    challengeModeLabel: 'Sfida',
    objectiveText: 'Indovina la città misteriosa in 6 tentativi utilizzando traiettorie climatiche, qualità dell\'aria, economia, demografia e forma urbana.',
    clueUnlocks: 'SBLOCCO PROGRESSIVO DEGLI INDIZI',
    searchNoMatch: "Nessuna città corrisponde a «{query}».",
    livesLeft: "Vite rimaste: {n}",
    nextRoundCta: "Prossima città",
    finishRunCta: "Vedi punteggio finale",
    roundAnswerLabel: "La città era",
    higherThanPool: "Più alto del {n}% delle città",
    helpFreeClue: "Gratis dall'inizio",
    helpTokenClue: "1 token",
    helpLastClue: "Solo all'ultimo tentativo",
    helpTokenIntro: "Ogni tentativo ti dà un token. Spendilo per l'indizio che vuoi o conservalo.",
    mapUnavailable: 'Impossibile caricare la mappa. Controlla la connessione e riapri questo indizio.',
    clueStart: 'Base Climatica e Aria (Köppen, Temp, Pioggia, PM2.5, Elevazione, Climogramma)',
    clueG1: 'Persone e Disuguaglianza (Popolazione, Densità, Gini, Età)',
    clueG2: 'Mobilità, Cura e Infrastrutture Condivise',
    clueG3: 'Proiezioni 2050 e Città Analoga 2050',
    clueG4: 'Mappa Urbana Senza Etichette',
    clueG5: 'Approfondimento extra (reddito, rischio alluvioni, città gemelle nel clima)',
    tilesAndDirection: 'CASELLE E DIREZIONE',
    exactTileDesc: 'Il valore rientra nel ±10-15% della città misteriosa.',
    sameGroupTileDesc: 'Stesso continente o gruppo climatico Köppen (es. Temperato C).',
    distanceTileDesc: 'Distanza ortodromica e direzione della bussola verso la città obiettivo.',
    glossaryTitle: 'GLOSSARIO INDICATORI',
    glossaryKoppen: 'Classificazione Köppen: A: Tropicale, B: Arido, C: Temperato (Mediterraneo Csa, Oceanico Cfb), D: Continentale.',
    glossaryPm25: 'Qualità dell\'Aria PM2.5: Polveri sottili (<2.5µm). Limite guida annuale OMS: 5 µg/m³.',
    glossaryUhi: 'Isola di Calore Urbana (UHI): Differenza termica tra centro urbano compatto e aree rurali.',
    glossaryTransit: 'Quota Non Automobilistica: % di spostamenti quotidiani con mezzi pubblici, a piedi o in bici.',
    dataSourcesTitle: 'CITAZIONI SCIENTIFICHE E FONTI DEI DATI',
    sourceKoppen: 'Classi climatiche: calcolate dai valori mensili mostrati, con le regole Köppen-Geiger di Beck et al. (2018), doi:10.1038/sdata.2018.214.',
    sourceAir: 'Qualità dell’aria: media di PM2.5 del 2021–2023 entro 10 km dalla città, dalle mappe satellitari SatPM2.5 V6.GL.02.04 (Shen et al. 2024, doi:10.1021/acsestair.3c00054, CC BY 4.0). È una stima di un modello; i luoghi con molta polvere sono i meno certi.',
    sourceEstimates: 'Mobilità, alberi, isola di calore, acqua e rischio di alluvione: stime inserite a mano. Non possiamo ancora indicare una fonte per ogni valore.',
    sourceClimateToday: 'Clima attuale: normali climatologiche OMM 1991–2020 (NOAA NCEI, doi:10.25921/800j-vn07); dove mancano, medie di stazioni da NOAA GHCN-Monthly v4; in poche città, la griglia CHELSA V2.1.',
    sourceProjections: 'Clima nel 2050: la variazione tra 1981–2010 e 2041–2070 in cinque modelli climatici (CMIP6, scenario ad alte emissioni SSP3-7.0), da CHELSA V2.1 (Karger et al., doi:10.16904/envidat.228), sommata ai valori attuali dopo aver tolto il riscaldamento che già contengono.',
    sourceAnalogues: 'Gemella climatica: la città del gioco, ad almeno 1.500 km, con temperatura e pioggia più simili mese per mese.',
    panel1Title: '1. Clima di Base e Qualità dell\'Aria',
    panel2Title: '2. Persone, Disuguaglianza e Risorse Condivise',
    panel3Title: '3. Mobilità, Cura e Infrastrutture Condivise',
    panel4Title: '4. Il clima nel 2050',
    mapTitle: 'RADAR TENTATIVI IN PROIEZIONE ROBINSON',
    panel6Title: 'INDIZIO URBANISTICO E GEOGRAFICO',
    visualClueTitle: 'MAPPA URBANA SENZA ETICHETTE',
    briefingTitle: 'BRIEFING DI MISSIONE // COME GIOCARE',
    briefingObjective: 'Indovina la città misteriosa in 6 tentativi usando indizi urbani e climatici curati.',
    briefingStep1: 'Esamina il clima di base (classe Köppen, climogramma Walter-Lieth di 12 mesi), elevazione e qualità dell\'aria OMS.',
    briefingStep2: 'Digita e invia qualsiasi città per ricevere la distanza in chilometri, la direzione della bussola (🧭 ↗️ NE) e indicazioni di valore superiore/inferiore.',
    briefingStep3: 'Ogni tentativo sblocca demografia, mobilità, stime indicative per il 2050, una mappa urbana senza etichette e un indizio finale.',
    briefingDismiss: 'RICEVUTO // CHIUDI',
    briefingToggle: 'Mostra Istruzioni',
    currentKoppenLabel: 'Köppen Attuale',
    meanTempLabel: 'Temp. Media Annuale',
    annualRainLabel: 'Precipitazioni Annuali',
    elevationLabel: 'Elevazione',
    pm25Label: 'PM2.5 Annuale',
    smogSeasonLabel: 'Picco Smog',
    densityLabel: 'Densità Urbana',
    gdpLabel: 'PIL per Persona',
    giniLabel: 'Disuguaglianza (Gini)',
    medianAgeLabel: 'Età Mediana',
    modalShareLabel: 'Quota Mobilità Sostenibile',
    canopyLabel: 'Copertura Arborea',
    uhiLabel: 'Isola di Calore (UHI)',
    koppen2050Label: 'Köppen Proiettato 2050',
    tempAnomalyLabel: 'Riscaldamento al 2050',
    rainShiftLabel: 'Variazione Piogge 2050',
    coastalRiskLabel: 'Rischio Alluvione Costiera',
    waterStressLabel: 'Stress Idrico 2050',
    hottestMonthLabel: 'Mese più caldo, massima diaria',
    rangeLabel: 'da {low} a {high}',
    todayValueLabel: 'oggi {n}',
    lowEmissionsNote: 'Se le emissioni calano in fretta (SSP1-2.6), il valore centrale è +{n} °C.',
    lowEmissionsWarmerNote: 'Qui è più alto perché quello scenario elimina anche la foschia inquinante che oggi blocca parte del sole.',
    rulesLabel: 'Regole',
    rulesClimate: 'Clima',
    rulesClassic: 'Classiche',
    rulesClimateHint: 'Indovina dal clima. Gli indizi costano punti.',
    rulesClassicHint: 'Distanza e direzione esatte. Ogni tentativo dà un indizio.',
    rulesLockedHint: 'Le regole non cambiano a partita iniziata.',
    hardModeClimateHint: 'Modalità Difficile: gli indizi costano il doppio',
    mysteryYear: 'L’anno della città misteriosa',
    stripesCold: 'freddo',
    stripesHot: 'caldo',
    stripesRainLegend: 'barre: pioggia',
    pointsCount: '{n} punti',
    pointsLabel: 'Punti',
    clueShopTitle: 'Indizi',
    clueShopHint: 'Ogni indizio toglie punti. Anche ogni errore (−10).',
    clueShopOver: 'Partita finita: tutti gli indizi sono aperti.',
    clueClimateNumbers: 'Il clima in cifre',
    clueBuiltUpMap: 'Mappa urbana',
    cluePlace: 'Foto e curiosità',
    cluePhotoModePlace: 'Curiosità',
    climateMatchTitle: 'Somiglianza climatica',
    arrowsHint: 'Le frecce descrivono la città misteriosa.',
    warmerLabel: 'Più calda',
    colderLabel: 'Più fredda',
    similarTempLabel: 'Temperatura simile',
    wetterLabel: 'Più piovosa',
    drierLabel: 'Più secca',
    similarRainLabel: 'Pioggia simile',
    biggerLabel: 'Più grande',
    smallerLabel: 'Più piccola',
    similarSizeLabel: 'Dimensioni simili',
    bandUnder: 'A meno di {b} km',
    bandBetween: 'A {a}–{b} km',
    bandOver: 'A più di {a} km',
    climateEmptyState: 'Guarda le strisce e prova con una città dall’anno simile.',
    todayAnd2050: 'La città oggi e nel 2050',
    todayLabel: 'Oggi',
    annualRainShort: 'di pioggia all’anno',
    twin2050: 'Tra le città del gioco, il suo clima del 2050 somiglia soprattutto a quello di {city} oggi.',
    welcomeStripes: 'Le strisce mostrano il suo anno: il colore è la temperatura, le barre la pioggia. Ogni tentativo ti dice quanto si somigliano i due climi e se la città misteriosa è più calda, piovosa o grande.',
    welcomePoints: 'Parti da 100 punti. Ogni errore ne toglie 10, e anche ogni indizio che apri ha un costo.',
    welcomeClassic: 'Preferisci distanze e direzioni esatte? Scegli le regole classiche sotto la ricerca prima del primo tentativo.',
    missionSubtitlePhoto: 'Parti dalla foto e trova il suo clima.',
    missionSubtitleClimate: 'Leggi il suo anno nelle strisce e trova il suo clima.',
    briefingReadClimate: 'Il colore è la temperatura, le barre la pioggia, da gennaio.',
    briefingGuessClimate: 'Guarda quanto si somigliano i climi e se la città è più calda, piovosa o grande.',
    briefingUnlockClimate: 'Apri un indizio quando ti serve. Ognuno costa punti.',
    monthWords: 'gelido,freddo,mite,caldo,torrido',
    rainWords: 'secco,un po’ di pioggia,piovoso',
    climateMatchLabel: '{n}% di somiglianza',
    climateSourceNormals: 'Misurato in una stazione meteorologica, {years} (normali ufficiali)',
    climateSourceArchive: 'Misurato in una stazione meteorologica, {years} (archivio NOAA)',
    climateSourceGrid: 'Modellato, {years} (CHELSA): nessuna stazione adatta vicina',
    temperatureLabel: 'Temperatura',
    rainfallLabel: 'Pioggia',
    pm25Source: 'modellato da satelliti e centraline, 2021–2023 (SatPM2.5)',
    wholeCountry: 'tutto il paese, {year}',
    noRecentFigure: 'nessun dato recente',
    estimateNoSource: 'stima, ancora senza una fonte',
    populationSourceAgglomeration: 'Nazioni Unite, 2025, l’area metropolitana come la delimita il paese',
    populationSourceDense: 'Nazioni Unite, 2025, la zona densa e continua',
    populationSourceNational: 'istituto nazionale di statistica, 2024 o 2025',
    countrySources: 'Dati del paese: ONU, Banca Mondiale e Global Carbon Budget.',
    sourcePeople: 'Dimensione della città: World Urbanization Prospects delle Nazioni Unite, per il 2025. Usiamo il maggiore di due conteggi: l’area metropolitana come la delimita ogni paese (edizione 2018, una proiezione) e la zona densa e continua, con una sola regola per tutti i paesi (edizione 2025). La densità è quella della zona densa. CC BY 3.0 IGO. Tre città piccole e poco dense usano il dato del loro istituto nazionale di statistica (Australian Bureau of Statistics, US Census Bureau).',
    sourceCountries: 'Reddito, disuguaglianza, età e carbonio sono dati di tutto il paese, non della città, con il loro anno: World Population Prospects 2024 dell’ONU, Banca Mondiale e Global Carbon Budget, tramite Our World in Data (CC BY 4.0). Il reddito è in dollari del 2021 a prezzi locali (PPA).',
    estimatesNote: 'Stime, ancora senza una fonte per ogni valore.',
    carbonLabel: 'CO₂ per Persona',
    cddLabel: 'Domanda Raffrescamento (CDD)',
    currentClimateTwin: 'Gemella Climatica Attuale',
    futureClimateAnalogue: 'Città Analoga nel 2050',
    unlockPromptDemo: 'Invia 1 tentativo per sbloccare demografia ed economia',
    unlockPromptMobility: 'Invia 2 tentativi per sbloccare mobilità, impronta di carbonio e verde urbano',
    unlockPromptMap: 'Si sblocca al Tentativo 4',
    mapLockedTitle: 'Radar Robinson Bloccato',
    mapLockedDesc: 'Visualizza le posizioni spaziali dei tentativi del giocatore sulla proiezione Robinson.',
    mapUnlocked: 'SBLOCCATO',
    scaleKm: '5 km',
    urbanFabric: 'Tessuto Urbano',
    water: 'Acqua',
    annualCycle: 'Ciclo Annuale di 12 Mesi',
    tempLine: 'Temp (°C)',
    rainBars: 'Pioggia (mm)',
    congrats: 'CONGRATULAZIONI!',
    debrief: 'ANALISI',
    dataSources: 'Fonti dei Dati e Citazioni',
    moreGames: 'Giochi e Progetti',
    climatleLink: 'Climatle',

    // Everyday Access
    everydayAccessTitle: 'Accesso quotidiano · prossimità e cura',
    everydayAccessDesc: 'Tutti dovrebbero poter accedere alle necessità quotidiane senza essere costretti a possedere un\'auto o sprecare ore nei tragitti. Il cerchio di 1,2 km è una lente spaziale, non un voto né una restrizione di movimento.',
    builtFormContext: 'Contesto morfologico',
    formContextRadial: 'L\'accesso centrale può essere elevato, mentre i quartieri esterni affrontano tragitti lunghi e radiali.',
    formContextLinear: 'Ponti e corridoi lineari possono rendere le destinazioni vicine più lente da raggiungere del previsto.',
    formContextCoastal: 'La costa e la frammentazione geografica rendono la distanza in linea d\'aria fuorviante.',
    formContextIsland: 'I collegamenti via acqua rendono i tempi di rete effettivi più significativi di un semplice raggio.',
    formContextGrid: 'Una griglia connessa favorisce la camminabilità locale, ma la separazione delle funzioni può allungare i viaggi.',
    formContextValley: 'La topografia e i corridoi montani possono generare accessibilità nettamente disuguali tra quartieri.',
    formContextDelta: 'Canali fluviali, ponti e terreni alluvionali possono interrompere tragitti di prossimità altrimenti brevi.',
    socialInfrastructureTitle: 'Infrastruttura sociale essenziale',
    socialInfrastructureDesc: 'Cibo accessibile · sanità pubblica · scuole e asili · biblioteche · parchi · trasporto pubblico · cura e servizi civici',
    accessUnscoredNote: "Questa città non ha un punteggio di camminabilità: un numero non dice se i servizi vicini sono accessibili, sicuri o aperti quando serve, né chi esclude la mancanza di accessibilità per disabili e la disuguaglianza.",
    collectiveLeversTitle: 'Leve collettive',
    collectiveLeversDesc: 'Trasporto pubblico frequente · edilizia residenziale sociale vicina ai servizi · sanità, cura e istruzione pubbliche · strade sicure · ombra e spazio pubblico · pianificazione democratica di quartiere',

    // Mission Briefing
    missionBriefingTitle: 'Sei tentativi per scovare una città del pianeta.',
    missionBriefingSubtitle: 'Ogni errore apre un altro strato—come clima, fondi pubblici e forma urbana plasmano la vita quotidiana lì.',
    briefingRead: 'Leggi.',
    briefingReadDesc: 'Inizia dal profilo climatico attuale.',
    briefingGuess: 'Indovina.',
    briefingGuessDesc: 'Orientati con distanza, direzione, regione e indizi comparativi.',
    briefingUnlock: 'Sblocca.',
    briefingUnlockDesc: 'Popolazione, forma urbana, stime 2050, una mappa muta e un indizio finale.',
    missionBriefingFootnote: 'Le medie mentono per omissione. Chiediti chi raggiunge davvero casa, cura, lavoro, ombra e sicurezza in questa città—e di chi sono il tempo, la salute e il lavoro che coprono il divario.',

    // Map & Controls
    fifteenMinWalkBadge: '≈ 15 min a piedi · raggio di 1,2 km',
    urbanMapLocked: 'Mappa Urbana Bloccata',
    urbanMapLockedDesc: 'Mostra la morfologia urbana, la rete stradale e la linea di costa della città misteriosa senza etichette.',
    readyBadge: 'Pronto',
    unlocksOnGuessN: 'Si sblocca al Tentativo {n}',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    resetView: 'Reimposta vista',

    // Victory Modal & Debrief
    theSharedCity: 'La città condivisa',
    sharedCityDesc: 'I risultati urbani riflettono bilanci pubblici, regole sul suolo e potere collettivo—non solo scelte individuali. Il miglioramento deve ampliare l\'accesso senza espellere le persone.',
    gameplayDisclaimer: 'I dati climatici hanno una fonte; gli altri numeri sono stime. Vedi Come giocare.',
    statClimate: 'Clima',
    statMeanTemp: 'Temp. media',
    statMetro: 'Popolazione',
    statElevation: 'Elevazione',
    educationalDebrief: 'Sintesi educativa',
    cityPhoto: 'Foto della città',
    photoCreditLabel: 'Foto:',

    // Help Modal
    howToReadCity: 'Come leggere una città',
    readCityPoint1Title: 'Inizia dalla distribuzione.',
    readCityPoint1Desc: 'Grandi differenze di esposizione, tempo, ricchezza e accesso — nascoste dietro una sola media.',
    readCityPoint2Title: 'Tratta i beni essenziali come infrastrutture condivise.',
    readCityPoint2Desc: 'Casa, cura, salute, istruzione, acqua, mobilità, ombra, spazio pubblico.',
    readCityPoint3Title: 'Guarda oltre la scelta individuale.',
    readCityPoint3Desc: 'Viaggi e consumi, condizionati da salari, orari di lavoro, affitti, posizione dei servizi, sicurezza stradale.',
    readCityPoint4Title: 'Chiediti chi decide.',
    readCityPoint4Desc: "Proprietà fondiaria, bilanci, condizioni di lavoro, partecipazione democratica — a chi serve l'urbanistica.",
    readCityPoint5Title: 'Evita lo spiazzamento verde.',
    readCityPoint5Desc: 'Miglioramenti climatici a beneficio di chi già vive lì, senza rendere le case inaccessibili.',
    dataStatusTitle: 'Stato dei dati',
    dataStatusP1: 'Temperatura e pioggia sono misurate da stazioni meteorologiche in quasi tutte le città. I valori del 2050 sono proiezioni di modelli climatici, mostrate con il loro intervallo.',
    dataStatusP2: 'I numeri su popolazione, economia, aria, mobilità e rischio sono stime, ancora senza una fonte per ogni valore.',
    dataStatusP3: 'Cityle è un gioco: non usarlo per ricerca, politiche pubbliche, salute, investimenti o pianificazione.',
    referencesAndAttribution: 'Riferimenti e attribuzione cartografica',
    osmCartoAttribution: 'La mappa stradale usa tasselli OpenFreeMap (© OpenMapTiles, dati OpenStreetMap). È una mappa stradale senza etichette, non una foto satellitare.',
    whoTransportGuidance: 'Linee guida OMS sui trasporti urbani salutari',

    // Dossier & Page Layout
    cluesUnlockedBanner: 'Profili urbani curati con indicatori modellati indicativi. Non è un dataset per ricerca o pianificazione.',
    makeAnotherGuess: 'Fai un altro tentativo per sbloccare il prossimo gruppo di indizi.',
    futureEstimatesDisclaimer: 'Proiezioni per il 2041–2070 se le emissioni restano alte (SSP3-7.0): il valore centrale di cinque modelli climatici, con il più basso e il più alto sotto.',
    footerTagline: 'CITYLE · gioco di deduzione urbana e climatica curato',
    madeByLabel: 'Creato da',
    moreGamesLabel: 'Altri giochi quotidiani',
    methodologySources: 'Metodologia e fonti',
    guessMap: 'Mappa tentativi',
    cluesFraction: 'Indizi',
    bothModesPoolDesc: 'Entrambe le modalità usano lo stesso insieme curato di {count} città.',
    guessesLeft: 'RIMASTI {n}',

    // Robinson Map
    mapPlottedCount: '{n} TRACCIATE',

    // Sparkline
    baselineLabel: 'Base',
    estimate2050Label: 'Stima 2050',
    overlayLabel: 'Sovrapposizione',
    touchHoverHint: 'Tocca o passa il mouse su un mese',
    presentLabel: 'Attuale:',
    future2050ArrowLabel: '→ 2050:',

    // Köppen Modal
    koppenCurrentClassHeader: 'CLASSE KÖPPEN-GEIGER ATTUALE',
    koppenProjected2050Header: 'KÖPPEN-GEIGER PROIETTATO 2050',
    koppenCodeBreakdownHeader: 'SCOMPOSIZIONE DEL CODICE CLIMATICO A 3 LETTERE',
    koppenLetter1Label: '1ª Lettera:',
    koppenLetter2Label: '2ª Lettera:',
    koppenLetter3Label: '3ª Lettera:',
    closeExplanationLabel: 'Chiudi Spiegazione',
    closeLabel: 'Chiudi',

    // Comparison Matrix
    otherRegion: 'Altra Regione',
    populationLabel: 'Popolazione',
    matchLabel: 'Corrisponde',
    higherLabel: 'Più alto',
    lowerLabel: 'Più basso',
    comparisonEmptyState: 'Fai un tentativo. Distanza, direzione e confronti compaiono qui.',

    // Stats Modal — schede Illimitato e Distintivi
    badgesTabLabel: 'DISTINTIVI',
    currentRunLabel: 'SERIE ATTUALE',
    bestRunLabel: 'MIGLIOR SERIE',
    bestGuessLabel: 'MIGLIOR TENTATIVO',
    wonLabel: 'VINTE',
    badgeFirstFlightName: 'Primo Volo',
    badgeFirstFlightDesc: 'Vinci la tua prima partita a Cityle, in qualsiasi modalità.',
    badgeContinentalHopName: 'Salto Continentale',
    badgeContinentalHopDesc: 'Vinci almeno una volta con una città bersaglio in ognuno dei 6 continenti.',
    badgeClimateCartographerName: 'Cartografo del Clima',
    badgeClimateCartographerDesc: 'Vinci almeno una volta in ciascuno dei 4 gruppi climatici Köppen del gioco (A-D).',
    badgeFirstGuessAceName: 'Asso al Primo Colpo',
    badgeFirstGuessAceDesc: 'Indovina la città misteriosa al primissimo tentativo.',
    badgeStreakKeeperName: 'Custode della Serie',
    badgeStreakKeeperDesc: 'Raggiungi una serie di 7 giorni di vittorie consecutive in modalità Giornaliera.',
    badgeMarathonerName: 'Maratoneta',
    badgeMarathonerDesc: 'Gioca 50 partite combinate tra Giornaliero e Illimitato.',
    badgeDeepDiverName: 'Immersione Profonda',
    badgeDeepDiverDesc: 'Vinci proprio al tuo sesto e ultimo tentativo.',
    badgeHardModeCartographerName: 'Cartografo Modalità Difficile',
    badgeHardModeCartographerDesc: 'Vinci una partita giocata in difficoltà difficile.',
    badgeStreakLegendName: 'Leggenda della Serie',
    badgeStreakLegendDesc: 'Raggiungi una serie di 30 giorni di vittorie consecutive in modalità Giornaliera.',
    badgeCenturyClubName: 'Club del Centinaio',
    badgeCenturyClubDesc: 'Gioca 100 partite combinate tra Giornaliero e Illimitato.',
    badgeUndefeatedName: 'Imbattuto',
    badgeUndefeatedDesc: 'Raggiungi una serie di 20 vittorie consecutive in modalità Illimitato senza sconfitte.',
    badgeSharpshooterName: 'Tiratore Scelto',
    badgeSharpshooterDesc: 'Vinci al primo tentativo 10 volte, combinando modalità Giornaliera e Illimitato.',
    badgeNeverSayDieName: 'Mai Arrendersi',
    badgeNeverSayDieDesc: 'Vinci proprio al tuo sesto e ultimo tentativo 10 volte, combinando modalità Giornaliera e Illimitato.',
    badgeUnlockedOn: 'Sbloccato il {date}',
    badgeLockedLabel: 'Bloccato',
    newBadgeUnlocked: 'Nuovo distintivo sbloccato!',

    // Modale Archivio Giornaliero
    archiveTitle: 'ARCHIVIO GIORNALIERO',
    archiveCycleLabel: 'Ciclo {cycle} · Enigmi {start}–{end}',
    closeArchive: 'Chiudi archivio',
    previousMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
    archiveDayLabel: 'Enigma #{n}',
    archiveTodayLabel: 'Oggi',
    archiveStatusWon: 'Vinto',
    archiveStatusLost: 'Perso',
    archiveStatusInProgress: 'In corso',
    archiveStatusUnplayed: 'Non giocato',

    // Fallback per errore di condivisione
    shareErrorTitle: 'Condivisione automatica non riuscita',
    shareErrorHint: 'Copia il testo qui sotto a mano, oppure riprova.',
    retry: 'Riprova',

    // Intestazione: pulsante Archivio + interruttore Modalità Difficile
    openArchiveLabel: 'Apri archivio giornaliero',
    openAtlasLabel: 'Apri modalità Atlas',
    exploreMenuLabel: 'Esplora',
    openAlmanacLabel: 'Apri Almanacco delle Città',
    openMarathonLabel: 'Apri Maratona del Giorno',
    openPlaylistsLabel: 'Apri Playlist Curate',
    openTimeMachineLabel: 'Apri Macchina del Tempo Climatica',
    openQuickfireLabel: 'Apri Cityle in 60 Secondi',
    openNotesLabel: 'Apri Note del Curatore',
    exploreGroupReferenceLabel: 'Riferimento',
    exploreGroupPlayLabel: 'Gioca',
    exploreGroupReadLabel: 'Leggi',
    difficultyStandard: 'Standard',
    difficultyHard: 'Difficile',
    difficultyToggleHint: 'Modalità Difficile: nessun indizio gratis — ogni categoria, inclusa Clima e Aria, costa un token, speso in ordine',
    difficultyLockedHint: "La difficoltà si blocca all'inizio della partita",
    hardModeSectionLockedDesc: "La Modalità Difficile ritarda anche gli indizi base su clima e qualità dell'aria di un tentativo.",
    livesModeOn: 'Vite Attive',
    livesModeOff: 'Vite Disattivate',
    livesModeToggleHint: 'Modalità Vite: inizi con 3 vite e ne perdi una con un tentativo debole',
    livesModeLockedHint: "La Modalità Vite si blocca all'inizio della partita",
    moreWaysToPlayNote: "Cerchi altri modi di giocare? Consulta il menu Esplora nell'intestazione per altre modalità.",

    // Scala di reazioni vittoria/sconfitta
    winHeadline1: 'IRREALE.',
    winSubline1: 'Un tentativo, una città, zero esitazioni. Fai lo screenshot.',
    winHeadline2: 'NETTO.',
    winSubline2: 'Due tentativi per inchiodare una città su tutta la mappa.',
    winHeadline3: 'LETTURA SOLIDA.',
    winSubline3: "Hai triangolato come se lo sapessi già.",
    winHeadline4: 'CI SEI ARRIVATO.',
    winSubline4: "Un po' di giri, ma il pin è caduto comunque.",
    winHeadline5: 'AL FOTOFINISH.',
    winSubline5: "Un tentativo di margine e l'hai trovata lo stesso.",
    winHeadline6: 'UFF.',
    winSubline6: 'Ultimo tentativo. Battito a mille. Città identificata.',
    lossHeadline: 'NIENTE DA FARE.',
    lossSubline: 'Stavolta è andata male. Ecco la città: vai a vedere cosa ti sei perso.',
    lossStreakSubline: "Se n'è andata una serie di {n} giorni. La prossima parte appena premi play.",

    // Confronto: quasi centrato
    soCloseFlag: 'VICINO',
    sameSubtype: 'Simile',

    // Economia dei token di "Scegli il tuo Indizio"
    clueTabClimateAir: 'Clima e Aria',
    clueTabPeopleEconomy: 'Persone ed Economia',
    clueTabMobilityForm: 'Mobilità e Forma',
    clueTabOutlook2050: 'Prospettiva 2050',
    clueTabPlaceMap: 'Luogo e Mappa',
    clueTabBonusInsight: 'Approfondimento Extra',
    clueTabsAriaLabel: 'Scegli una categoria di indizio',
    chooseYourClueBanner: 'Ogni tentativo genera un Token Informativo — spendilo subito o conservalo per dopo.',
    spendTokenCta: 'Spendi token',
    bankedTokensStatus: '{n} in riserva — spendili quando vuoi',
    lockedTabTooltipNextToken: 'Si sblocca con il tuo prossimo token',
    lockedTabTooltipSpendNow: 'Spendi un token per sbloccare',
    bonusInsightLockedTooltip: "Si sblocca al tuo ultimo tentativo, o con un token avanzato",
    bonusInsightDisclaimer: 'Dati extra per chi vuole approfondire — non servono per vincere, danno solo più contesto.',

    // Fase 4 — Almanacco (Workstream U)
    almanacTitle: 'Almanacco delle Città',
    almanacSubtitle: 'Sfoglia tutto il catalogo curato — foto, bandiera e classe Köppen, niente di più. Zero spoiler.',
    almanacFilterContinentLabel: 'Continente',
    almanacFilterKoppenLabel: 'Gruppo Köppen',
    almanacFilterPopulationLabel: 'Popolazione',
    almanacTierMegacity: 'Megalopoli (10M+)',
    almanacTierLarge: 'Grande (3-10M)',
    almanacTierMid: 'Media (1-3M)',
    almanacTierSmallMid: 'Medio-piccola (meno di 1M)',
    almanacSearchPlaceholder: 'Cerca per città o paese...',
    almanacCompareCta: 'Confronta',
    almanacClearFilters: 'Rimuovi filtri',
    almanacResultsCount: '{n} di {total} città',
    almanacEmptyState: 'Nessuna città con questi filtri. Prova a rimuoverne uno.',
    almanacLoadMore: 'Carica altre città',

    // Fase 4 — Modalità Foto (Workstream V)
    photo: 'FOTO',
    photoModePinnedHint: 'Il tuo unico indizio gratuito — il resto costa un token.',

    // Fase 4 — Modalità Maratona (Workstream T)
    marathonEyebrow: 'MARATONA #{n}',
    marathonPageTitle: 'Maratona del Giorno',
    marathonIntro:
      'Cinque città curate, una sequenza di tentativi, lo stesso ordine per tutti oggi. Risolvi quelle che puoi — il tuo punteggio totale è direttamente confrontabile con quello di chiunque altro giochi.',
    marathonRoundProgress: 'Città {current} di {total}',
    marathonSummaryEyebrow: 'MARATONA COMPLETATA',
    marathonSummaryTitle: 'Percorso Completato',
    marathonSummarySubtitle: "Ecco com'è andato il tuo percorso di cinque città di oggi.",
    marathonTotalScoreLabel: 'Punteggio Totale',
    marathonTableCity: 'Città',
    marathonTableGuesses: 'Tentativi',
    marathonTableResult: 'Risultato',
    marathonResultWon: 'Risolta',
    marathonResultLost: 'Non risolta',
    marathonShareCta: 'Condividi Risultato Maratona',
    marathonComeBackTomorrow: 'Domani arriva una nuova sequenza di cinque città.',
    marathonBackToCityle: '← Torna a Cityle',

    // Striscia "Correlati" tra modalità (Workstream QQ)
    relatedModesLabel: 'Prova dopo:',
    atlasModeName: 'Atlas',

    // Fase 5 — Onboarding (Workstream BB)
    welcomeTitle: 'BENVENUTO SU CITYLE',
    welcomeIntro: 'Da qualche parte nel mondo ti aspetta una città reale. Hai sei tentativi per scoprirla.',
    welcomeGuessFeedback: 'Ogni tentativo ti dà distanza, direzione, e se popolazione e clima si avvicinano a quelli reali.',
    welcomeClueMechanic: 'Ogni tentativo genera anche un Token Informativo — spendilo per sbloccare una categoria di indizi sulla città, oppure conservalo per dopo.',
    welcomeDismissCta: 'Iniziamo',
    replayWelcomeGuide: 'Nuovo qui? Rivedi la guida di benvenuto',

    // Fase 5 — Playlist curate (Workstream AA)
    playlistsPageTitle: 'Playlist Curate',
    playlistsPageIntro:
      'Percorsi tematici nel catalogo di città — stessa meccanica di tentativi e indizi della Maratona, incentrata ogni volta su un solo aspetto climatico o urbano. Gioca qualsiasi playlist, in qualsiasi ordine, quando vuoi.',
    playlistCityCount: '{n} città',
    playlistPlayCta: 'Gioca',
    playlistPageEyebrow: 'PLAYLIST CURATA',
    playlistNotFoundTitle: 'Questa playlist non esiste.',
    playlistNotFoundMessage:
      'Potrebbe essere stata scritta male o rimossa. Torna indietro per vedere tutte le playlist disponibili.',
    playlistSummaryEyebrow: 'PLAYLIST COMPLETATA',
    playlistSummarySubtitle: 'Ecco come è andato il tuo percorso in {name}.',
    playlistShareCta: 'Condividi Risultato Playlist',
    playlistComeBackAnytime: 'Le playlist non sono legate a un giorno — rigiocala quando vuoi.',

    // Fase 7 — Macchina del Tempo Climatica (Workstream II)
    timeMachineEyebrow: 'MACCHINA DEL TEMPO CLIMATICA',
    timeMachinePageTitle: 'Macchina del Tempo Climatica',
    timeMachineIntro: 'Ogni città ha già un clima proiettato al 2050 — ne facciamo avanzare una a caso.',
    timeMachineHookTitle: 'Nel 2050, da qualche parte nel mondo, il clima sarà così.',
    timeMachineHookSubtitle: 'Di quale città è questa proiezione?',
    timeMachineProjectedTempLabel: 'Temp. Proiettata 2050',
    timeMachineRevealIntro: 'Questo è il clima proiettato di:',
    timeMachinePlayAgain: 'Gioca Ancora',
    timeMachineLoading: 'Proiettiamo una città a caso nel 2050…',
    timeMachineRelatedLabel: 'Prova dopo:',
    timeMachineRelatedQuickfire: 'Partita Rapida',
    timeMachineRelatedNotes: 'Note del Curatore',

    crypticClueLabel: 'Indizio Criptico',

    // Fase 7 — Quickfire (Workstream MM)
    quickfireEyebrow: 'PARTITA RAPIDA',
    quickfireTitle: 'Cityle in 60 Secondi',
    quickfireIntro: 'Quattro città, un dato, sessanta secondi sul cronometro. Tocca la città vincente di ogni round.',
    quickfireBestScoreLabel: 'Miglior punteggio',
    quickfireStartCta: 'Inizia',
    quickfireTimeLeftLabel: 'Tempo rimasto',
    quickfireScoreLabel: 'Punteggio',
    quickfireQuestionHighest: 'Quale di queste città ha il valore più alto per {field}?',
    quickfireQuestionLowest: 'Quale di queste città ha il valore più basso per {field}?',
    quickfireFieldPopulation: "popolazione dell'area metropolitana",
    quickfireFieldPm25: 'inquinamento annuale da PM2.5',
    quickfireFieldElevation: 'altitudine',
    quickfireFieldTemp: 'temperatura media annuale',
    quickfireFieldTreeCanopy: 'copertura arborea',
    quickfireFieldTransit: 'quota di spostamenti in trasporto pubblico o attivo',
    quickfireFieldEquatorDistance: "distanza dall'equatore",
    quickfireCorrectAnnounce: 'Corretto!',
    quickfireIncorrectAnnounce: 'Sbagliato — era {city}.',
    quickfireFinishedEyebrow: 'TEMPO SCADUTO',
    quickfireFinishedTitle: 'Partita Terminata',
    quickfireFinalScoreLabel: 'Punteggio finale',
    quickfireNewBestBadge: 'Nuovo record!',
    quickfirePlayAgainCta: 'Gioca Ancora',

    notesPageEyebrow: 'NOTE DEL CURATORE',
    notesPageTitle: 'Note del Curatore',
    notesPageIntro:
      'Brevi saggi in prima persona su perché certe città sono entrate in questo catalogo, su cosa i dati non possono dirti, e su alcune opinioni che non nascondo.',
    notesFeaturedBadge: 'Nota in evidenza di oggi',
    notesMoreHeading: 'Altre note',
  }
};

export function getTranslation(locale: Locale): Translations {
  return TRANSLATIONS[locale] || TRANSLATIONS.en;
}
