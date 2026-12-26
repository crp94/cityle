import { GameApp } from '../components/GameApp';
import { getDailyGameNumber } from '../lib/gameLogic';

// Keeps the served HTML on the current daily: rebuilt at most every ten minutes.
export const revalidate = 600;

export default function Page() {
  return <GameApp initialDailyNumber={getDailyGameNumber()} />;
}
