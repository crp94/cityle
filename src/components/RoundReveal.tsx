'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ComparisonMatrix } from './ComparisonMatrix';
import { getCountryFlag } from '../lib/geo';
import { Translations } from '../lib/i18n';
import { City, GuessResult } from '../lib/types';
import { useCityTexts } from '../lib/cityTexts';
import { cityName, countryName } from '../lib/placeNames';

interface RoundRevealProps {
  city: City;
  guesses: GuessResult[];
  won: boolean;
  maxGuesses: number;
  isLastRound: boolean;
  onNext: () => void;
  t: Translations;
}

/** Shown between the rounds of a marathon or playlist: which city it was, then on to the next. */
export function RoundReveal({ city, guesses, won, maxGuesses, isLastRound, onNext, t }: RoundRevealProps) {
  const texts = useCityTexts(city, t.locale);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Focus the heading, not the button: a held Enter from the last guess would skip the answer.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-3">
      <section className="nothing-widget flex flex-col gap-3 p-4 sm:p-5" aria-labelledby="round-reveal-heading">
        <p className={`stamp ${won ? 'text-[#3FD17C]' : 'text-[#FFB238]'}`}>
          {won ? t.targetFound : t.roundAnswerLabel}
        </p>
        <h2
          id="round-reveal-heading"
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-bold text-[#F4F6F8] outline-none"
        >
          <span aria-hidden>{getCountryFlag(city.countryCode)}</span> {cityName(city, t.locale)}, {countryName(city, t.locale)}
        </h2>
        <p className="text-sm leading-relaxed text-[#c5ced7]">{texts.fact}</p>
        <button
          type="button"
          onClick={onNext}
          className="nothing-button flex min-h-11 items-center justify-center gap-2 bg-[#3FD17C] text-[#0A0C10] hover:bg-[#3FD17C]/85"
        >
          {isLastRound ? t.finishRunCta : t.nextRoundCta} <ArrowRight className="h-4 w-4" />
        </button>
      </section>
      <ComparisonMatrix guesses={guesses} maxGuesses={maxGuesses} t={t} />
    </div>
  );
}
