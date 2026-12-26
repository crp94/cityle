import { ImageResponse } from 'next/og';
import { langOf, type LangParams } from './params';
import { buildOgLayout } from '@/app/ogImageContent';

export const alt = 'Cityle — Urban & Climate Deduction';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: LangParams }) {
  const lang = await langOf(params);
  return new ImageResponse(buildOgLayout(lang), { ...size });
}
