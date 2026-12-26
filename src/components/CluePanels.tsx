'use client';

import type { ReactNode } from 'react';
import {
  Building2,
  CloudRain,
  Compass,
  Flame,
  Globe,
  Globe2,
  Landmark,
  Leaf,
  Lightbulb,
  Thermometer,
  TrendingUp,
  Users,
  Waves,
  Wind,
} from 'lucide-react';
import { METRIC_GRADES, type MetricGrade } from '../lib/colorGrading';
import { Translations } from '../lib/i18n';
import { percentBelow, type RankedField } from '../lib/poolRank';
import { City } from '../lib/types';
import { CityPhoto } from './CityPhoto';
import { EverydayAccess } from './EverydayAccess';
import { MetricChip } from './MetricChip';
import { Sparkline } from './Sparkline';
import { useCityTexts } from '../lib/cityTexts';
import { analogueName, countryName } from '../lib/placeNames';
import { decimals, giniTier, millions } from '../lib/labels';

function poolNote(t: Translations, field: RankedField, value: number | undefined): string | undefined {
  if (value == null) return undefined;
  return t.higherThanPool.replace('{n}', String(percentBelow(field, value)));
}

/** A figure of the whole country, with its year; a dash where there is no recent one. */
function CountryChip({
  t,
  label,
  figure,
  format,
  unit,
  icon,
  gradeOf,
}: {
  t: Translations;
  label: string;
  figure?: [value: number, year: number];
  format: (value: number) => string;
  unit?: string;
  icon?: ReactNode;
  gradeOf?: (value: number) => MetricGrade;
}) {
  if (!figure) return <MetricChip locale={t.locale} label={label} value="—" subtext={t.noRecentFigure} icon={icon} />;
  const [value, year] = figure;
  return (
    <MetricChip
      locale={t.locale}
      label={label}
      value={format(value)}
      unit={unit}
      subtext={t.wholeCountry.replace('{year}', String(year))}
      icon={icon}
      grade={gradeOf?.(value)}
    />
  );
}

function Section({
  index,
  title,
  children,
}: {
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="nothing-widget flex flex-col gap-3 p-3.5 sm:p-4">
      <div className="flex items-center gap-2 border-b border-white/8 pb-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#3FD17C]/50 bg-[#3FD17C]/10 text-[0.68rem] font-bold text-[#b5c69b]">
          {String(index).padStart(2, '0')}
        </span>
        <h3 className="text-sm font-semibold text-[#eef1f3]">{title.replace(/^[0-9.]+\s*/, '')}</h3>
      </div>
      {children}
    </section>
  );
}

const signed = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value)}`;

function rangeText(t: Translations, range?: [number, number], format: (value: number) => string = String): string | undefined {
  return range && t.rangeLabel.replace('{low}', format(range[0])).replace('{high}', format(range[1]));
}

/** Says where the temperature and rain values come from. Station names often give the city away. */
function ClimateSources({ city, showStation, t }: { city: City; showStation: boolean; t: Translations }) {
  if (!city.climate_sources) return null;
  const { temp, rain } = city.climate_sources;
  const text = {
    normals: t.climateSourceNormals,
    archive: t.climateSourceArchive,
    grid: t.climateSourceGrid,
  };
  return (
    <ul className="text-xs leading-relaxed text-[#8f9dac]">
      {([[t.temperatureLabel, temp], [t.rainfallLabel, rain]] as const).map(([label, source]) => (
        <li key={label}>
          {label}: {text[source.kind].replace('{years}', source.years.replace('-', '–'))}
          {showStation && source.station && ` · ${source.station}, ${source.km} km`}
        </li>
      ))}
      <li>{t.pm25Label}: {t.pm25Source}</li>
    </ul>
  );
}

interface PanelProps {
  city: City;
  t: Translations;
}

export const ClimateAirPanel = ({ city, isRevealed, showFuture, t }: PanelProps & { isRevealed: boolean; showFuture: boolean }) => {
  const texts = useCityTexts(city, t.locale);
  return (
  <Section index={1} title={t.panel1Title}>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <MetricChip locale={t.locale} label={t.annualRainLabel} value={city.precip_annual_mm} unit={`mm/${t.yearUnit}`} icon={<CloudRain className="h-3.5 w-3.5" />} />
      <MetricChip
        locale={t.locale}
        label={t.elevationLabel}
        value={city.elevation_m}
        unit="m"
        icon={<TrendingUp className="h-3.5 w-3.5" />}
        grade={METRIC_GRADES.elevation(city.elevation_m)} poolNote={poolNote(t, 'elevation_m', city.elevation_m)}
      />
      <MetricChip locale={t.locale} label={t.smogSeasonLabel} value={texts.smog} />
    </div>
    <Sparkline
      monthlyTemps={city.monthly_temps_c}
      monthlyPrecip={city.monthly_precip_mm}
      monthlyTemps2050={city.monthly_temps_2050_c}
      monthlyPrecip2050={city.monthly_precip_2050_mm}
      showFuture={showFuture}
      t={t}
    />
    <ClimateSources city={city} showStation={isRevealed} t={t} />
  </Section>

  );
};

export const PeopleEconomyPanel = ({ city, t }: PanelProps) => {
  const populationSource = {
    agglomeration: t.populationSourceAgglomeration,
    'dense-city': t.populationSourceDense,
    national: t.populationSourceNational,
  };
  return (
  <Section index={2} title={t.panel2Title}>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <MetricChip locale={t.locale} label={t.metroPop} value={millions(city.population_metro)} unit="M" icon={<Users className="h-3.5 w-3.5" />} />
      {city.density_urban_pop_km2 == null ? (
        <MetricChip locale={t.locale} label={t.densityLabel} value="—" subtext={t.noRecentFigure} />
      ) : (
        <MetricChip locale={t.locale} label={t.densityLabel} value={city.density_urban_pop_km2} unit="/km²" grade={METRIC_GRADES.density(city.density_urban_pop_km2)} poolNote={poolNote(t, 'density_urban_pop_km2', city.density_urban_pop_km2)} />
      )}
      <CountryChip t={t} label={t.giniLabel} figure={city.country_figures.gini} format={giniTier} icon={<Building2 className="h-3.5 w-3.5" />} />
      <CountryChip t={t} label={t.medianAgeLabel} figure={city.country_figures.medianAge} format={(value) => value.toFixed(1)} unit={t.ageUnit} />
    </div>
    <p className="text-xs leading-relaxed text-[#8f9dac]">
      {t.metroPop}: {populationSource[city.population_count]}. {t.countrySources}
    </p>
  </Section>
  );
};

export const MobilityFormPanel = ({ city, t }: PanelProps) => (
  <Section index={3} title={t.panel3Title}>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <MetricChip locale={t.locale} label={t.modalShareLabel} value={city.transit_active_share_pct} unit="%" grade={METRIC_GRADES.modalShare(city.transit_active_share_pct)} poolNote={poolNote(t, 'transit_active_share_pct', city.transit_active_share_pct)} />
      <MetricChip locale={t.locale} label={t.canopyLabel} value={city.tree_canopy_pct} unit="%" icon={<Leaf className="h-3.5 w-3.5" />} grade={METRIC_GRADES.treeCanopy(city.tree_canopy_pct)} poolNote={poolNote(t, 'tree_canopy_pct', city.tree_canopy_pct)} />
      <MetricChip locale={t.locale} label={t.uhiLabel} value={city.uhi_index_c.toFixed(1)} unit="°C" grade={METRIC_GRADES.uhi(city.uhi_index_c)} poolNote={poolNote(t, 'uhi_index_c', city.uhi_index_c)} />
      <MetricChip locale={t.locale} label={t.waterStressLabel} value={city.water_stress_2050} grade={METRIC_GRADES.waterStress(city.water_stress_2050)} />
    </div>
    {/* EverydayAccess deliberately refuses to score walkability and must
        always render completely when this tab is active — never truncated
        or summarized. */}
    <EverydayAccess city={city} t={t} />
    <p className="text-xs leading-relaxed text-[#8f9dac]">{t.estimatesNote}</p>
  </Section>

);

export const Outlook2050Panel = ({ city, onOpenKoppen, t }: PanelProps & { onOpenKoppen: () => void }) => (
  <Section index={4} title={t.panel4Title}>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <button
        type="button"
        onClick={onOpenKoppen}
        aria-haspopup="dialog"
        className="text-left"
      >
        <MetricChip
          locale={t.locale}
          label={t.koppen2050Label}
          value={city.koppen_2050.code}
          subtext={city.koppen_2050.name}
          interactive
          grade={METRIC_GRADES.koppenShift(city.koppen_current.code, city.koppen_2050.code)}
        />
      </button>
      <MetricChip
        locale={t.locale}
        label={t.tempAnomalyLabel}
        value={signed(city.temp_2050_anomaly_c)}
        unit="°C"
        subtext={rangeText(t, city.temp_2050_anomaly_range_c, signed)}
        grade={METRIC_GRADES.tempAnomaly(city.temp_2050_anomaly_c)} poolNote={poolNote(t, 'temp_2050_anomaly_c', city.temp_2050_anomaly_c)}
      />
      <MetricChip locale={t.locale} label={t.rainShiftLabel} value={signed(city.precip_2050_shift_pct)} unit="%" subtext={rangeText(t, city.precip_2050_shift_range_pct, signed)} />
      {city.hottest_month_high_c != null && city.hottest_month_high_2050_c != null && (
        <MetricChip
          locale={t.locale}
          label={t.hottestMonthLabel}
          value={city.hottest_month_high_2050_c.toFixed(1)}
          unit="°C"
          subtext={`${rangeText(t, city.hottest_month_high_2050_range_c)} · ${t.todayValueLabel.replace('{n}', city.hottest_month_high_c.toFixed(1))}`}
          poolNote={poolNote(t, 'hottest_month_high_2050_c', city.hottest_month_high_2050_c)}
        />
      )}
    </div>
    <p className="text-xs leading-relaxed text-[#8f9dac]">{t.futureEstimatesDisclaimer}
      {city.temp_2050_anomaly_low_emissions_c != null &&
        ` ${t.lowEmissionsNote.replace('{n}', decimals(city.temp_2050_anomaly_low_emissions_c.toFixed(1), t.locale))}`}
      {(city.temp_2050_anomaly_low_emissions_c ?? 0) > city.temp_2050_anomaly_c && ` ${t.lowEmissionsWarmerNote}`}
    </p>
  </Section>

);

export const PlaceFactPanel = ({ city, isRevealed, showPhoto, t }: PanelProps & { isRevealed: boolean; showPhoto: boolean }) => {
  const texts = useCityTexts(city, t.locale);
  return (
  <Section index={5} title={t.panel6Title}>
    <div className="flex gap-3 rounded-md border border-[#FFB238]/30 bg-[#FFB238]/8 p-3">
      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB238]" />
      <p className="text-sm leading-relaxed text-[#d4dbe1]">{isRevealed ? texts.fact : texts.factClue}</p>
    </div>
    {/* In Photo mode the photo is already pinned above the clues. */}
    {showPhoto && <CityPhoto city={city} spoilerSafe t={t} />}
  </Section>
  );
};

export const BonusInsightPanel = ({ city, t }: PanelProps) => (
  <Section index={6} title={t.clueTabBonusInsight}>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <CountryChip
        t={t}
        label={t.gdpLabel}
        figure={city.country_figures.gdpPerPerson}
        format={(value) => (value / 1000).toFixed(0)}
        unit="k USD"
        icon={<Landmark className="h-3.5 w-3.5" />}
        gradeOf={METRIC_GRADES.gdp}
      />
      <MetricChip
        locale={t.locale}
        label={t.coastalRiskLabel}
        value={city.coastal_flood_risk}
        icon={<Waves className="h-3.5 w-3.5" />}
        grade={METRIC_GRADES.coastalRisk(city.coastal_flood_risk)}
      />
      <CountryChip
        t={t}
        label={t.carbonLabel}
        figure={city.country_figures.co2PerPerson}
        format={(value) => value.toFixed(value < 1 ? 2 : 1)}
        unit="t CO₂"
        icon={<Flame className="h-3.5 w-3.5" />}
        gradeOf={METRIC_GRADES.carbonFootprint}
      />
    </div>
    <p className="text-xs leading-relaxed text-[#8f9dac]">{t.coastalRiskLabel}: {t.estimateNoSource}. {t.countrySources}</p>
    {(city.analogue_current || city.analogue_2050) && (
      <div className="flex flex-col gap-1.5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {city.analogue_current && (
            <MetricChip
              locale={t.locale}
              label={t.currentClimateTwin}
              value={analogueName(city.analogue_current, t.locale)}
              subtext={`${countryName(city.analogue_current, t.locale)} · ${t.climateMatchLabel.replace('{n}', String(city.analogue_current.similarityPct))}`}
              icon={<Globe className="h-3.5 w-3.5" />}
            />
          )}
          {city.analogue_2050 && (
            <MetricChip
              locale={t.locale}
              label={t.futureClimateAnalogue}
              value={analogueName(city.analogue_2050, t.locale)}
              subtext={`${countryName(city.analogue_2050, t.locale)} · ${t.climateMatchLabel.replace('{n}', String(city.analogue_2050.similarityPct))}`}
              icon={<Globe2 className="h-3.5 w-3.5" />}
            />
          )}
        </div>
        <p className="text-[0.62rem] leading-relaxed text-[#6b7684]">{t.sourceAnalogues}</p>
      </div>
    )}
    <p className="text-xs leading-relaxed text-[#8f9dac]">{t.bonusInsightDisclaimer}</p>
  </Section>

);

/** Köppen class, mean temperature and air quality. */
export function BaselineChips({ city, onOpenKoppen, t }: PanelProps & { onOpenKoppen: () => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <button type="button" onClick={onOpenKoppen} aria-haspopup="dialog" className="text-left">
        <MetricChip
          locale={t.locale}
          label={t.currentKoppenLabel}
          value={city.koppen_current.code}
          subtext={city.koppen_current.name}
          icon={<Compass className="h-3.5 w-3.5" />}
          interactive
        />
      </button>
      <MetricChip
        locale={t.locale}
        label={t.meanTempLabel}
        value={city.temp_mean_annual_c.toFixed(1)}
        unit="°C"
        icon={<Thermometer className="h-3.5 w-3.5" />}
      />
      <MetricChip
        locale={t.locale}
        label={t.pm25Label}
        value={city.pm25_annual_ugm3}
        unit="µg/m³"
        icon={<Wind className="h-3.5 w-3.5" />}
        grade={METRIC_GRADES.pm25(city.pm25_annual_ugm3)} poolNote={poolNote(t, 'pm25_annual_ugm3', city.pm25_annual_ugm3)}
      />
    </div>
  );
}
