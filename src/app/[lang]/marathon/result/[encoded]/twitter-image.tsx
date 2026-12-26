import { ImageResponse } from 'next/og';
import { langOf, type LangParams } from '../../../params';
import { buildOgLayout } from '@/app/ogImageContent';
import { buildMultiRoundLayout, resolveMultiRoundResult } from '@/app/multiRoundImageContent';

export const alt = 'Cityle — personalized Marathon result';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: LangParams<{ encoded: string }> }) {
  const { encoded } = await params;
  const lang = await langOf(params);
  const resolved = resolveMultiRoundResult(encoded);
  // Falls back to the same generic brand card the root route already builds
  // whenever `encoded` is malformed, of the wrong kind, or references an id
  // that no longer resolves to a real city — never a broken/blank image.
  return new ImageResponse(
    resolved && resolved.kind === 'marathon' ? buildMultiRoundLayout(resolved, lang) : buildOgLayout(lang),
    { ...size }
  );
}
