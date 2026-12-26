import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { langOf, type LangParams } from '../params';
import PlaylistsPage from './PlaylistsPage';

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  return pageMetadata(lang, '/playlists', { title: texts.playlistsTitle, description: texts.playlistsDescription });
}

export default function Page() {
  return <PlaylistsPage />;
}
