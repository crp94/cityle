import type { Metadata } from 'next';
import citiesData from '@/data/curated-cities.json';
import { pageMetadata } from '@/lib/pageMetadata';
import { fill, getPageTexts } from '@/lib/pageTexts';
import { cityName } from '@/lib/placeNames';
import { langOf, type LangParams } from '../../../params';
import ComparePage from './ComparePage';

type CompareParams = LangParams<{ cityA: string; cityB: string }>;

export async function generateMetadata({ params }: { params: CompareParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { cityA, cityB } = await params;
  const [a, b] = [cityA, cityB].map((id) => citiesData.find((city) => city.id === id));
  if (!a || !b) return { title: texts.atlasTitle };
  const names = { a: cityName(a, lang), b: cityName(b, lang) };
  return pageMetadata(
    lang,
    `/atlas/${a.id}/${b.id}`,
    { title: fill(texts.compareTitle, names), description: fill(texts.compareDescription, names) },
    { usesSiteImage: false }
  );
}

export default function Page({ params }: { params: CompareParams }) {
  return <ComparePage params={params} />;
}
