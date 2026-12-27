import type { Metadata } from 'next';
import { GameApp } from '@/components/GameApp';
import { getDailyGameNumber } from '@/lib/gameLogic';
import { getTranslation } from '@/lib/i18n';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { LOCALES, localeUrl } from '@/lib/locales';
import { langOf, type LangParams } from './params';

// Keeps the served HTML on the current daily: rebuilt at most every ten minutes.
export const revalidate = 600;

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMetadata(lang, '/', {
    title: getTranslation(lang).siteTitle,
    description: getPageTexts(lang).siteDescription,
  });
}

export default async function Page({ params }: { params: LangParams }) {
  const lang = await langOf(params);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['VideoGame', 'WebApplication'],
    name: 'Cityle',
    url: localeUrl(lang),
    description: getPageTexts(lang).siteDescription,
    inLanguage: LOCALES,
    genre: ['Puzzle', 'Geography', 'Educational'],
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    author: {
      '@type': 'Person',
      '@id': 'https://carlosrodriguezpardo.es/#me',
      name: 'Carlos Rodríguez-Pardo',
      url: 'https://carlosrodriguezpardo.es/',
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <GameApp initialDailyNumber={getDailyGameNumber()} />
    </>
  );
}
