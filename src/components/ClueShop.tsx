'use client';

import { useState, type ReactNode } from 'react';
import { clueCost, PAID_CLUES, type PaidClue } from '../lib/climateRules';
import type { Locale, Translations } from '../lib/i18n';
import type { City } from '../lib/types';
import {
  BaselineChips,
  BonusInsightPanel,
  ClimateAirPanel,
  MobilityFormPanel,
  Outlook2050Panel,
  PeopleEconomyPanel,
  PlaceFactPanel,
} from './CluePanels';
import { KoppenModal } from './KoppenModal';
import { UrbanSprawlMap } from './UrbanSprawlMap';
import { useCityTexts } from '../lib/cityTexts';

interface ClueShopProps {
  city: City;
  openClues: PaidClue[];
  onOpenClue: (clue: PaidClue) => void;
  isHard: boolean;
  isPhotoMode: boolean;
  /** Once the game is over every clue is open, and texts may name the city. */
  isRevealed: boolean;
  guessCount: number;
  locale: Locale;
  t: Translations;
}

/** The clues of a climate game. Opening one takes points off the score. */
export function ClueShop({ city, openClues, onOpenClue, isHard, isPhotoMode, isRevealed, guessCount, locale, t }: ClueShopProps) {
  const [selected, setSelected] = useState<PaidClue | undefined>(openClues[openClues.length - 1]);
  const [koppen, setKoppen] = useState<{ code: string; is2050: boolean } | null>(null);

  const isOpen = (clue: PaidClue) => isRevealed || openClues.includes(clue);
  const shown = selected && isOpen(selected) ? selected : undefined;

  const texts = useCityTexts(city, locale);
  const labels: Record<PaidClue, string> = {
    climateAir: t.clueClimateNumbers,
    builtUpMap: t.clueBuiltUpMap,
    riddle: t.crypticClueLabel,
    place: isPhotoMode ? t.cluePhotoModePlace : t.cluePlace,
    peopleEconomy: t.clueTabPeopleEconomy,
    mobilityForm: t.clueTabMobilityForm,
    '2050Outlook': t.clueTabOutlook2050,
  };

  const panels: Record<PaidClue, () => ReactNode> = {
    climateAir: () => (
      <>
        <BaselineChips city={city} onOpenKoppen={() => setKoppen({ code: city.koppen_current.code, is2050: false })} t={t} />
        <ClimateAirPanel city={city} isRevealed={isRevealed} showFuture={isOpen('2050Outlook')} t={t} />
      </>
    ),
    builtUpMap: () => <UrbanSprawlMap key={city.id} city={city} isUnlocked guessCount={guessCount} t={t} />,
    riddle: () => <p className="nothing-widget p-4 text-sm leading-relaxed text-[#d4dbe1]">{texts.riddle}</p>,
    place: () => <PlaceFactPanel city={city} isRevealed={isRevealed} showPhoto={!isPhotoMode} t={t} />,
    peopleEconomy: () => <PeopleEconomyPanel city={city} t={t} />,
    mobilityForm: () => <MobilityFormPanel city={city} t={t} />,
    '2050Outlook': () => (
      <Outlook2050Panel city={city} onOpenKoppen={() => setKoppen({ code: city.koppen_2050.code, is2050: true })} t={t} />
    ),
  };

  function handleSelect(clue: PaidClue) {
    if (!isOpen(clue)) onOpenClue(clue);
    setSelected(clue);
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="px-1 text-xs leading-relaxed text-[#aab6c2]">{isRevealed ? t.clueShopOver : t.clueShopHint}</p>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {PAID_CLUES.filter((clue) => clue !== 'riddle' || city.cryptic_clue).map((clue) => (
          <button
            key={clue}
            type="button"
            aria-pressed={clue === shown}
            onClick={() => handleSelect(clue)}
            className={`flex min-h-11 items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
              clue === shown
                ? 'border-[#3FD17C] bg-[#3FD17C]/15 text-[#eef1f3]'
                : isOpen(clue)
                  ? 'border-[#3FD17C]/35 bg-[#3FD17C]/5 text-[#c5ced7] hover:border-[#3FD17C]/70'
                  : 'border-[#2a3340] bg-[#131922] text-[#c5ced7] hover:border-[#FFB238]/70'
            }`}
          >
            {labels[clue]}
            {!isOpen(clue) && <span className="shrink-0 text-[#ffc46b]">−{clueCost(clue, isHard)}</span>}
          </button>
        ))}
      </div>
      {shown && <div className="flex flex-col gap-3">{panels[shown]()}</div>}
      {isRevealed && <BonusInsightPanel city={city} t={t} />}
      {koppen && (
        <KoppenModal code={koppen.code} isOpen onClose={() => setKoppen(null)} locale={locale} is2050={koppen.is2050} t={t} />
      )}
    </div>
  );
}
