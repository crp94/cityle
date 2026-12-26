import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import AtlasPage from './AtlasPage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/atlas', { title: texts.atlasTitle, description: texts.atlasDescription });
}

export default function Page() {
  return <AtlasPage />;
}
