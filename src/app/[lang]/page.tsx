import type { Metadata } from 'next';
import { GameApp } from '@/components/GameApp';
import { getDailyGameNumber } from '@/lib/gameLogic';
import { getTranslation } from '@/lib/i18n';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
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

export default function Page() {
  return <GameApp initialDailyNumber={getDailyGameNumber()} />;
}
