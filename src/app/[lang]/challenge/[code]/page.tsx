import type { Metadata } from 'next';
import { Link } from '@/components/Link';
import { ChallengeGame } from '@/components/ChallengeGame';
import citiesData from '@/data/curated-cities.json';
import { decodeChallenge } from '@/lib/challengeCode';
import { pageMetadata } from '@/lib/pageMetadata';
import { getPageTexts } from '@/lib/pageTexts';
import { City } from '@/lib/types';
import { langOf, type LangParams } from '../../params';

const cities = citiesData as City[];

type ChallengeParams = LangParams<{ code: string }>;

// The title, text and image are the same for every challenge: naming the city would give it away in a chat's
// link preview. For the same reason this folder has no preview image of its own.
export async function generateMetadata({ params }: { params: ChallengeParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const texts = getPageTexts(lang);
  const { title, description, openGraph, twitter } = pageMetadata(lang, '/', {
    title: texts.challengeTitle,
    description: texts.challengeDescription,
  });
  return { title, description, openGraph: { ...openGraph, url: undefined }, twitter };
}

export default async function ChallengePage({ params }: { params: ChallengeParams }) {
  const texts = getPageTexts(await langOf(params));
  const { code } = await params;

  const decodedId = decodeChallenge(code);
  // decodeChallenge can return non-null garbage for a malformed/tampered code
  // (it only validates the base64url/byte-length shape, not that the bytes
  // spell a real id) — the mandatory second check is resolving the decoded
  // id against the live city dataset before trusting it for anything.
  const city = decodedId ? cities.find((c) => c.id === decodedId) : undefined;

  if (!city) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0A0C10] px-4 py-16 text-[#aab6c2] dot-matrix-bg">
        <div className="nothing-widget flex w-full max-w-md flex-col items-center gap-4 p-6 text-center sm:p-8">
          <span className="stamp stamp-gold text-[0.65rem]">{texts.challengeLabel}</span>
          <h1 className="text-xl font-bold text-[#F4F6F8] sm:text-2xl">
            {texts.challengeBroken}
          </h1>
          <p className="text-sm leading-relaxed text-[#8f9dac]">
            {texts.challengeBrokenText}
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded bg-[#3FD17C] px-5 py-2.5 text-sm font-semibold text-[#0A0C10] transition-colors hover:bg-[#34D67E]"
          >
            {texts.backToCityle}
          </Link>
        </div>
      </main>
    );
  }

  return <ChallengeGame code={code} />;
}
