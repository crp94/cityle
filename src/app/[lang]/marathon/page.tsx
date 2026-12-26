import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import MarathonPage from './MarathonPage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/marathon', { title: texts.marathonTitle, description: texts.marathonDescription });
}

export default function Page() {
  return <MarathonPage />;
}
