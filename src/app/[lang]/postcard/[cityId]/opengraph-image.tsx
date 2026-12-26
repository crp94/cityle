import { ImageResponse } from 'next/og';
import citiesData from '@/data/curated-cities.json';
import { langOf, type LangParams } from '../../params';
import { buildOgLayout } from '@/app/ogImageContent';
import { buildPostcardLayout, POSTCARD_WIDTH, POSTCARD_HEIGHT } from '@/lib/postcardArt';
import { City } from '@/lib/types';

const cities = citiesData as City[];

export const alt = 'Cityle Postcard — generative city skyline art';
export const size = {
  width: POSTCARD_WIDTH,
  height: POSTCARD_HEIGHT,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: LangParams<{ cityId: string }> }) {
  const { cityId } = await params;
  const lang = await langOf(params);
  const city = cities.find((c) => c.id === cityId);

  // Unrecognized id falls back to the same generic branded card the root
  // route uses (mirrors /result/[encoded] and /atlas/[a]/[b]'s own
  // opengraph-image.tsx), rather than a broken or blank render.
  if (!city) {
    return new ImageResponse(buildOgLayout(lang), { ...size });
  }

  return new ImageResponse(buildPostcardLayout(city, { showCaption: true, locale: lang }), { ...size });
}
