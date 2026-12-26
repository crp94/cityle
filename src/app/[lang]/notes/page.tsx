import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import NotesPage from './NotesPage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/notes', { title: texts.notesTitle, description: texts.notesDescription }, { isTranslated: false });
}

export default function Page() {
  return <NotesPage />;
}
