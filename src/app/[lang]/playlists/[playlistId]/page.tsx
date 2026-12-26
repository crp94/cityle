import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/pageMetadata';
import { fill, getPageTexts } from '@/lib/pageTexts';
import { getPlaylistById, PLAYLISTS } from '@/lib/playlists';
import { playlistText } from '@/lib/playlistTexts';
import { langOf, type LangParams } from '../../params';
import PlaylistPage from './PlaylistPage';

type PlaylistParams = LangParams<{ playlistId: string }>;

export const generateStaticParams = () => PLAYLISTS.map(({ id }) => ({ playlistId: id }));

export async function generateMetadata({ params }: { params: PlaylistParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const { playlistId } = await params;
  const playlist = getPlaylistById(playlistId);
  if (!playlist) return { title: getPageTexts(lang).playlistsTitle, robots: { index: false } };
  const { name, blurb } = playlistText(playlist, lang);
  return pageMetadata(lang, `/playlists/${playlist.id}`, {
    title: fill(getPageTexts(lang).playlistTitle, { name }),
    description: blurb,
  });
}

export default function Page({ params }: { params: PlaylistParams }) {
  return <PlaylistPage params={params} />;
}
