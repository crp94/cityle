import type { Locale, Translations } from '../lib/i18n';
import type { City } from '../lib/types';
import { ClimateStripes, StripesLegend } from './ClimateStripes';
import { analogueName } from '../lib/placeNames';
import { decimals } from '../lib/labels';

/** The revealed city's year today and as projected for 2050, one above the other. */
export function TodayAnd2050({ city, locale, t }: { city: City; locale: Locale; t: Translations }) {
  const { monthly_temps_2050_c: futureTemps, monthly_precip_2050_mm: futureRain } = city;
  if (!futureTemps || !futureRain) return null;
  const years = [
    { label: t.todayLabel, temps: city.monthly_temps_c, rain: city.monthly_precip_mm, koppen: city.koppen_current.code },
    { label: '2050', temps: futureTemps, rain: futureRain, koppen: city.koppen_2050.code },
  ];
  return (
    <section className="flex flex-col gap-3 rounded-md border border-white/10 bg-[#090d12] p-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 className="text-sm font-semibold text-[#eef1f3]">{t.todayAnd2050}</h3>
        <StripesLegend t={t} />
      </div>
      {years.map(({ label, temps, rain, koppen }) => {
        const mean = temps.reduce((sum, temp) => sum + temp, 0) / 12;
        const annualRain = rain.reduce((sum, mm) => sum + mm, 0);
        return (
          <div key={label} className="flex flex-col gap-1">
            <p className="flex flex-wrap justify-between gap-x-3 text-xs text-[#c8d0d8]">
              <strong className="text-[#eef1f3]">{label}</strong>
              <span>
                {decimals(mean.toFixed(1), locale)} °C · {Math.round(annualRain).toLocaleString(locale)} mm {t.annualRainShort} · {koppen}
              </span>
            </p>
            <ClimateStripes temps={temps} rain={rain} label={label} isSmall locale={locale} t={t} />
          </div>
        );
      })}
      <p className="text-xs leading-relaxed text-[#aab6c2]">
        {city.analogue_2050 && `${t.twin2050.replace('{city}', analogueName(city.analogue_2050, locale))} `}
        {t.futureEstimatesDisclaimer.split(':')[0]}.
      </p>
    </section>
  );
}
