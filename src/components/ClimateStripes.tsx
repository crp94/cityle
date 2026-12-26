import type { Locale, Translations } from '../lib/i18n';

/** Temperature (°C) to colour. One scale for all cities, so that two sets of stripes can be compared. */
const COLOUR_STOPS: [number, [number, number, number]][] = [
  [-22, [70, 45, 125]],
  [-10, [48, 92, 190]],
  [0, [92, 165, 226]],
  [10, [160, 212, 196]],
  [17, [240, 224, 130]],
  [24, [244, 160, 66]],
  [30, [222, 78, 48]],
  [37, [135, 20, 40]],
];

export function temperatureColour(celsius: number): string {
  const upper = COLOUR_STOPS.findIndex(([stop]) => celsius <= stop);
  if (upper === 0) return `rgb(${COLOUR_STOPS[0][1].join(' ')})`;
  if (upper === -1) return `rgb(${COLOUR_STOPS[COLOUR_STOPS.length - 1][1].join(' ')})`;
  const [[low, from], [high, to]] = [COLOUR_STOPS[upper - 1], COLOUR_STOPS[upper]];
  const share = (celsius - low) / (high - low);
  return `rgb(${from.map((channel, i) => Math.round(channel + share * (to[i] - channel))).join(' ')})`;
}

const FULL_BAR_MM = 500;
// Square root, so that dry months stay visible beside monsoon months.
const rainHeightPct = (mm: number) => Math.min(100, Math.sqrt(mm / FULL_BAR_MM) * 100);

const wordFor = (words: string, limits: number[], value: number) => {
  const index = limits.findIndex((limit) => value < limit);
  return words.split(',')[index === -1 ? limits.length : index];
};

interface ClimateStripesProps {
  temps: number[];
  rain: number[];
  /** What a screen reader says before the twelve months. */
  label: string;
  isSmall?: boolean;
  locale: Locale;
  t: Translations;
}

/** A year as twelve stripes, January first: colour is temperature, bars are rain. No numbers. */
export function ClimateStripes({ temps, rain, label, isSmall = false, locale, t }: ClimateStripesProps) {
  const monthName = (month: number, style: 'narrow' | 'long') =>
    new Intl.DateTimeFormat(locale, { month: style, timeZone: 'UTC' }).format(Date.UTC(2020, month, 15));
  const spoken = temps
    .map((temp, month) => {
      const heat = wordFor(t.monthWords, [0, 10, 18, 26], temp);
      return `${monthName(month, 'long')}: ${heat}, ${wordFor(t.rainWords, [30, 100], rain[month])}`;
    })
    .join('; ');

  return (
    <div role="img" aria-label={`${label}. ${spoken}`}>
      <div className="grid grid-cols-12 gap-px overflow-hidden rounded">
        {temps.map((temp, month) => (
          <div key={month} className="flex flex-col gap-px">
            <span className={isSmall ? 'h-4' : 'h-14 sm:h-16'} style={{ backgroundColor: temperatureColour(temp) }} />
            <span className={`flex items-start bg-[#0d1520] ${isSmall ? 'h-3' : 'h-9'}`}>
              <span className="w-full bg-[#4aa3f0]" style={{ height: `${rainHeightPct(rain[month])}%` }} />
            </span>
          </div>
        ))}
      </div>
      {!isSmall && (
        <div className="mt-1 grid grid-cols-12 gap-px text-center text-[0.65rem] text-[#8f9dac]">
          {temps.map((_, month) => (
            <span key={month}>{monthName(month, 'narrow')}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function StripesLegend({ t }: { t: Translations }) {
  const scale = COLOUR_STOPS.map(([stop]) => temperatureColour(stop)).join(', ');
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-[#8f9dac]">
      {t.stripesCold}
      <span aria-hidden className="inline-block h-2 w-16 rounded-full" style={{ background: `linear-gradient(to right, ${scale})` }} />
      {t.stripesHot} · <span aria-hidden className="inline-block h-2.5 w-2 bg-[#4aa3f0]" /> {t.stripesRainLegend}
    </p>
  );
}
