import type { Metadata } from 'next';
import { Link } from '@/components/Link';
import { notFound } from 'next/navigation';
import { MapPin, Swords, Trophy } from 'lucide-react';
import { RobinsonMap } from '@/components/RobinsonMap';
import { encodeChallenge } from '@/lib/challengeCode';
import { generateShareText } from '@/lib/gameLogic';
import { getCountryFlag } from '@/lib/geo';
import { getTranslation } from '@/lib/i18n';
import { labelText } from '@/lib/labels';
import { fill, getPageTexts } from '@/lib/pageTexts';
import { cityName, countryName } from '@/lib/placeNames';
import { resultHidesAnswer } from '@/lib/spoilers';
import { langOf, type LangParams } from '../../params';
import { formatModeBadge, resolveResult } from './resultImageContent';

interface ResultPageProps {
  params: LangParams<{ encoded: string }>;
}

export async function generateMetadata({ params }: ResultPageProps): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { encoded } = await params;
  const resolved = resolveResult(encoded);

  if (!resolved) {
    return {
      title: texts.resultNotFound,
      description: texts.resultNotFoundDescription,
    };
  }

  const { targetCity, guesses, won } = resolved;
  const scoreText = won ? `${guesses.length}/6` : 'X/6';
  const hidden = resultHidesAnswer(resolved.decoded);
  const name = cityName(targetCity, lang);
  const title = fill(won ? texts.solvedTitle : texts.missedTitle, {
    what: hidden ? formatModeBadge(resolved.decoded, lang) : name,
    score: scoreText,
  });
  const description = fill(texts.resultDescription, { city: hidden ? texts.theCity : name });

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description, card: 'summary_large_image' },
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { encoded } = await params;
  const resolved = resolveResult(encoded);

  if (!resolved) {
    notFound();
  }

  const { decoded, targetCity, guesses, won } = resolved;
  const t = getTranslation(lang);
  const points = decoded.climatePoints;
  const shareText = generateShareText(
    decoded.dailyNumber,
    guesses,
    won,
    decoded.mode,
    undefined,
    points === undefined ? undefined : { target: targetCity, points },
    lang
  );
  const modeBadge = formatModeBadge(decoded, lang);
  const hidden = resultHidesAnswer(decoded);
  const challengeHref = `/challenge/${encodeChallenge(targetCity.id)}`;

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-3 py-8 sm:px-5">
        <div className="flex items-center justify-between">
          <span className="stamp text-[0.68rem] text-[#3FD17C]">{texts.resultLabel}</span>
          <span className="stamp text-[0.65rem] text-[#8f9dac] mono">{modeBadge}</span>
        </div>

        <div className="pr-2">
          <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full ${won ? 'bg-[#3FD17C]/15 text-[#3FD17C]' : 'bg-[#FF4D4D]/15 text-[#FF4D4D]'}`}>
            {won ? <Trophy className="h-5 w-5" /> : <MapPin className="h-5 w-5" />}
          </div>
          <h1
            className="text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl"
            style={{ color: won ? '#3FD17C' : '#FF4D4D' }}
          >
            {won ? texts.solvedHeadline : texts.missedHeadline}
          </h1>
          {hidden ? (
            <p className="mt-3 text-sm text-[#9aa7b3]">
              {fill(won ? texts.solvedIn : texts.notFoundIn, { n: guesses.length })}. {texts.cityHidden}
            </p>
          ) : (
            <>
              <p className="mt-3 text-lg font-semibold text-[#F4F6F8]">
                {getCountryFlag(targetCity.countryCode)} {cityName(targetCity, lang)}
              </p>
              <p className="mt-1 text-sm text-[#9aa7b3]">
                {countryName(targetCity, lang)} · {labelText(targetCity.continent, lang)} ·{' '}
                {fill(won ? texts.solvedIn : texts.revealedAfter, { n: guesses.length })}
              </p>
            </>
          )}
        </div>

        <div className="nothing-widget p-3 sm:p-4">
          <p className="stamp text-[0.65rem] text-[#FFB238]">{texts.scoreGrid}</p>
          <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#d6dce1] sm:text-sm">
            {shareText}
          </pre>
        </div>

        {!hidden && <RobinsonMap
            guesses={guesses}
            targetCity={targetCity}
            isGameOver
            rules={points === undefined ? 'classic' : 'climate'}
            t={t}
          />}

        <div className="flex flex-col gap-2 border-t border-white/8 pt-4 sm:flex-row">
          <Link
            href={hidden && decoded.mode === 'challenge' ? challengeHref : '/'}
            className="nothing-button flex items-center justify-center gap-2 bg-[#3FD17C] text-[#0A0C10] hover:bg-[#3FD17C]/85"
          >
            <Trophy className="h-4 w-4" /> {hidden ? texts.playThisCity : texts.play}
          </Link>
          <Link
            href={challengeHref}
            className="nothing-button flex items-center justify-center gap-2 border border-white/15 bg-white/5 text-[#F4F6F8] hover:bg-white/10"
          >
            <Swords className="h-4 w-4" /> {texts.challengeFriend}
          </Link>
        </div>
      </main>
    </div>
  );
}
