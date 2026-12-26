import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import TimeMachinePage from './TimeMachinePage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/time-machine', { title: texts.timeMachineTitle, description: texts.timeMachineDescription });
}

export default function Page() {
  return <TimeMachinePage />;
}
