'use client';

import citiesData from '@/data/curated-cities.json';
import { decodeChallenge } from '@/lib/challengeCode';
import type { City } from '@/lib/types';
import { GameApp } from './GameApp';

const cities = citiesData as City[];

/** Works the city out here rather than taking it from the server, so the page's source never names it. */
export function ChallengeGame({ code }: { code: string }) {
  const targetId = decodeChallenge(code);
  return <GameApp forcedMode="challenge" challengeTargetCity={cities.find((city) => city.id === targetId)} />;
}
