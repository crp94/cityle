import { ArrowDown, ArrowUp, CheckCircle2, Equal } from 'lucide-react';
import { climateFeedback, DISTANCE_BANDS_KM, type Comparison } from '../lib/climateRules';
import { getCountryFlag } from '../lib/geo';
import type { Locale, Translations } from '../lib/i18n';
import type { City, GuessResult } from '../lib/types';
import { ClimateStripes } from './ClimateStripes';
import { cityName } from '../lib/placeNames';

export function distanceBandText(band: number, t: Translations): string {
  const km = (index: number) => DISTANCE_BANDS_KM[index]?.toLocaleString() ?? '';
  const text = band === 0 ? t.bandUnder : band < DISTANCE_BANDS_KM.length ? t.bandBetween : t.bandOver;
  return text.replace('{a}', km(band - 1)).replace('{b}', km(band));
}

function Arrow({ value, more, less, similar }: { value: Comparison; more: string; less: string; similar: string }) {
  const Icon = value === 'more' ? ArrowUp : value === 'less' ? ArrowDown : Equal;
  return (
    <span
      className={`flex items-center justify-center gap-1 rounded bg-[#0A0C10] px-1.5 py-1.5 text-center ${
        value === 'similar' ? 'text-[#5fdc95]' : 'text-[#ffc46b]'
      }`}
    >
      <Icon aria-hidden className="h-3.5 w-3.5 shrink-0" />
      {value === 'more' ? more : value === 'less' ? less : similar}
    </span>
  );
}

interface ClimateGuessesProps {
  guesses: GuessResult[];
  targetCity: City;
  maxGuesses: number;
  locale: Locale;
  t: Translations;
}

/** The guesses of a climate game, newest first, each compared with the mystery city. */
export function ClimateGuesses({ guesses, targetCity, maxGuesses, locale, t }: ClimateGuessesProps) {
  return (
    <section className="flex flex-col gap-2" aria-live="polite">
      <div className="flex items-center justify-between px-1">
        <h2 className="stamp text-[0.68rem] text-[#8f9dac]">{t.guessHistory}</h2>
        <span className="text-xs text-[#8f9dac]">{guesses.length}/{maxGuesses}</span>
      </div>

      {guesses.length === 0 ? (
        <p className="rounded-md border border-dashed border-white/10 bg-[#10141C]/55 px-4 py-3 text-center sm:py-5 text-sm text-[#8f9dac]">
          {t.climateEmptyState}
        </p>
      ) : (
        <>
          <p className="px-1 text-xs text-[#8f9dac]">{t.arrowsHint}</p>
          <ol className="flex flex-col gap-2">
            {[...guesses].reverse().map(({ city, guessNumber, isCorrect }) => {
              const feedback = climateFeedback(city, targetCity);
              return (
                <li
                  key={`${city.id}-${guessNumber}`}
                  className={`editorial-card flex flex-col gap-2 p-3 ${isCorrect ? 'border-[#3FD17C] bg-[#3FD17C]/10' : ''}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="text-xs text-[#8f9dac]">#{guessNumber}</span>
                      <span aria-hidden>{getCountryFlag(city.countryCode)}</span>
                      <strong className="truncate text-sm text-[#eef1f3]">{cityName(city, locale)}</strong>
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#3FD17C]">
                        <CheckCircle2 aria-hidden className="h-4 w-4" /> {t.targetFound}
                      </span>
                    ) : (
                      <span className="flex shrink-0 items-baseline gap-1.5 text-xs text-[#aab6c2]">
                        {t.climateMatchTitle}
                        <strong className="text-lg leading-none text-[#eef1f3]">{feedback.matchPct}%</strong>
                      </span>
                    )}
                  </div>
                  <ClimateStripes
                    temps={city.monthly_temps_c}
                    rain={city.monthly_precip_mm}
                    label={cityName(city, locale)}
                    isSmall
                    locale={locale}
                    t={t}
                  />
                  {!isCorrect && (
                    <div className="grid grid-cols-3 gap-1.5 text-xs">
                      <Arrow value={feedback.warmer} more={t.warmerLabel} less={t.colderLabel} similar={t.similarTempLabel} />
                      <Arrow value={feedback.wetter} more={t.wetterLabel} less={t.drierLabel} similar={t.similarRainLabel} />
                      <Arrow value={feedback.bigger} more={t.biggerLabel} less={t.smallerLabel} similar={t.similarSizeLabel} />
                      <span className="col-span-3 text-center text-[#aab6c2]">{distanceBandText(feedback.distanceBand, t)}</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}
