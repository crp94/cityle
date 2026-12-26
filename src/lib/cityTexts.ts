'use client';

import { useEffect, useState } from 'react';
import type { Locale } from './i18n';
import type { City } from './types';

export interface CityTexts {
  riddle?: string;
  /** The fact with the answer hidden, for use during play. */
  factClue: string;
  fact: string;
  debrief: string;
  smog: string;
  caption?: string;
}

type TextsById = Record<string, CityTexts>;

const loaders: Record<Exclude<Locale, 'en'>, () => Promise<{ default: TextsById }>> = {
  es: () => import('../data/city-texts.es.json') as Promise<{ default: TextsById }>,
  it: () => import('../data/city-texts.it.json') as Promise<{ default: TextsById }>,
};
const loaded: Partial<Record<Locale, TextsById>> = {};

const englishTexts = (city: City): CityTexts => ({
  riddle: city.cryptic_clue,
  factClue: city.urban_fact_clue,
  fact: city.urban_fact,
  debrief: city.educational_debrief,
  smog: city.peak_smog_season,
  caption: city.image_caption,
});

/** The city's texts in the player's language. English until the others load, or if they cannot. */
export function useCityTexts(city: City, locale: Locale): CityTexts {
  const [, setLoadedLocale] = useState<Locale>('en');
  useEffect(() => {
    if (locale === 'en' || loaded[locale]) return;
    let isCurrent = true;
    loaders[locale]()
      .then((module) => {
        loaded[locale] = module.default;
        if (isCurrent) setLoadedLocale(locale);
      })
      .catch(() => {
        // Offline before the first load: the English texts stay.
      });
    return () => {
      isCurrent = false;
    };
  }, [locale]);
  return { ...englishTexts(city), ...loaded[locale]?.[city.id] };
}
