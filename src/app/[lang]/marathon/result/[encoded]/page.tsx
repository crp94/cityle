import type { Metadata } from 'next';
import { Link } from '@/components/Link';
import { notFound } from 'next/navigation';
import { Check, Swords, Trophy, X } from 'lucide-react';
import { getCountryFlag } from '@/lib/geo';
import { fill, getPageTexts } from '@/lib/pageTexts';
import { cityName } from '@/lib/placeNames';
import { MARATHON_MAX_GUESSES_PER_ROUND } from '@/lib/marathonLogic';
import { langOf, type LangParams } from '../../../params';
import { resolveMultiRoundResult } from '@/app/multiRoundImageContent';

interface MarathonResultPageProps {
  params: LangParams<{ encoded: string }>;
}

export async function generateMetadata({ params }: MarathonResultPageProps): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { encoded } = await params;
  const resolved = resolveMultiRoundResult(encoded);

  if (!resolved || resolved.kind !== 'marathon') {
    return {
      title: texts.resultNotFound,
      description: texts.resultNotFoundDescription,
    };
  }

  const title = `${texts.marathon} #${resolved.collectionId} — ${resolved.totalScore}/${resolved.maxScore} — Cityle`;
  const description = texts.marathonResultDescription;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description, card: 'summary_large_image' },
  };
}

export default async function MarathonResultPage({ params }: MarathonResultPageProps) {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { encoded } = await params;
  const resolved = resolveMultiRoundResult(encoded);

  // Wrong kind (e.g. a well-formed playlist-encoded string opened on this
  // route) is treated the same as any other malformed input — this route
  // only ever renders a Marathon result. Mirrors /result/[encoded]/page.tsx's
  // precedent of notFound() over a friendly inline card, since a broken
  // share link isn't the anti-spoiler case /challenge/[code] guards against.
  if (!resolved || resolved.kind !== 'marathon') {
    notFound();
  }

  const { collectionId, rounds, totalScore, maxScore, hidesAnswers } = resolved;

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-3 py-8 sm:px-5">
        <div className="flex items-center justify-between">
          <span className="stamp text-[0.68rem] text-[#3FD17C]">{texts.marathonResultLabel}</span>
          <span className="stamp text-[0.65rem] text-[#8f9dac] mono">{texts.marathon.toUpperCase()} #{collectionId}</span>
        </div>

        <div className="nothing-widget flex flex-col items-center gap-1.5 p-6 text-center sm:p-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3FD17C]/15 text-[#3FD17C]">
            <Trophy className="h-5 w-5" />
          </span>
          <p className="stamp text-[#3FD17C]">{texts.fiveCityRun}</p>
          <h1 className="text-3xl font-bold leading-[0.95] tracking-tight text-[#F4F6F8] sm:text-4xl">
            {texts.marathon} #{collectionId}
          </h1>
          <p className="mt-2 text-4xl font-bold text-[#FFB238]">
            {totalScore}
            <span className="text-lg text-[#8f9dac]">/{maxScore}</span>
          </p>
          <p className="stamp text-[#8f9dac]">{texts.totalScore}</p>
        </div>

        <div className="nothing-widget overflow-x-auto p-3 sm:p-4">
          <table className="w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-[#8f9dac]">
                <th className="py-2 pr-2 font-semibold">{texts.columnCity}</th>
                <th className="py-2 pr-2 font-semibold">{texts.columnGuesses}</th>
                <th className="py-2 pr-2 font-semibold">{texts.columnResult}</th>
              </tr>
            </thead>
            <tbody>
              {rounds.map((round, index) => (
                <tr key={index} className="border-b border-white/6 last:border-0">
                  <td className="py-2 pr-2">
                    <span className="inline-flex items-center gap-1.5">
                      {!hidesAnswers && <span aria-hidden>{getCountryFlag(round.targetCity.countryCode)}</span>}
                      <span className="font-semibold text-[#F4F6F8]">
                        {hidesAnswers ? fill(texts.cityNumber, { n: index + 1 }) : cityName(round.targetCity, lang)}
                      </span>
                    </span>
                  </td>
                  <td className="py-2 pr-2 text-[#c5ced7]">
                    {round.won ? round.guessesUsed : `${MARATHON_MAX_GUESSES_PER_ROUND}+`}
                  </td>
                  <td className="py-2 pr-2">
                    {round.won ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3FD17C]">
                        <Check className="h-3.5 w-3.5" /> {texts.solved}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF4D4D]">
                        <X className="h-3.5 w-3.5" /> {texts.missed}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/8 pt-4 sm:flex-row">
          <Link href="/marathon" className="nothing-button flex items-center justify-center gap-2 bg-[#3FD17C] text-[#0A0C10] hover:bg-[#3FD17C]/85">
            <Trophy className="h-4 w-4" /> {texts.playMarathon}
          </Link>
          <Link
            href="/"
            className="nothing-button flex items-center justify-center gap-2 border border-white/15 bg-white/5 text-[#F4F6F8] hover:bg-white/10"
          >
            <Swords className="h-4 w-4" /> {texts.play}
          </Link>
        </div>
      </main>
    </div>
  );
}
