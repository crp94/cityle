import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import AlmanacPage from './AlmanacPage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/almanac', { title: texts.almanacTitle, description: texts.almanacDescription });
}

export default function Page() {
  return <AlmanacPage />;
}
