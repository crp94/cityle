// Shared JSX builder for this route's opengraph-image.tsx, mirroring the
// pattern set by `src/app/ogImageContent.tsx` (a plain function, flex
// layout, no hooks, no external font/image fetches — Satori-safe so it can
// be generated at build/request time).

import type { Locale } from '@/lib/i18n';
import { getPageTexts } from '@/lib/pageTexts';
import { cityName, countryName } from '@/lib/placeNames';
import { decimals, millions } from '@/lib/labels';
import { City } from '@/lib/types';
import { getCountryFlag } from '@/lib/geo';

interface StatRow {
  label: string;
  value: string;
}

function statsFor(city: City, locale: Locale): StatRow[] {
  const texts = getPageTexts(locale);
  return [
    { label: texts.statPopulation, value: `${millions(city.population_metro)}M` },
    { label: 'PM2.5', value: `${city.pm25_annual_ugm3} µg/m³` },
    { label: texts.statMeanTemp, value: `${city.temp_mean_annual_c.toFixed(1)}°C` },
    { label: texts.statElevation, value: `${city.elevation_m}m` },
    { label: 'Köppen', value: city.koppen_current.code },
    { label: texts.statTransit, value: `${city.transit_active_share_pct}%` },
  ];
}

function StatRowView({ label, value, locale }: StatRow & { locale: Locale }) {
  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingTop: 9,
        paddingBottom: 9,
        borderTop: '1px solid rgba(232,236,240,0.14)',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 19,
          color: '#8f9dac',
          textTransform: 'uppercase',
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: '#eef1f3' }}>{decimals(value, locale)}</div>
    </div>
  );
}

function CityColumn({ city, locale }: { city: City; locale: Locale }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '44%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <div style={{ display: 'flex', fontSize: 44 }}>{getCountryFlag(city.countryCode)}</div>
        <div
          style={{
            display: 'flex',
            fontSize: 18,
            fontWeight: 700,
            color: '#0A0C10',
            backgroundColor: '#FFB238',
            borderRadius: 6,
            padding: '3px 9px',
          }}
        >
          {city.countryCode}
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 38, fontWeight: 700, letterSpacing: '-0.02em', color: '#eef1f3' }}>
        {cityName(city, locale)}
      </div>
      <div style={{ display: 'flex', fontSize: 20, color: '#3FD17C', marginBottom: 16 }}>{countryName(city, locale)}</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {statsFor(city, locale).map((row) => (
          <StatRowView key={row.label} label={row.label} value={row.value} locale={locale} />
        ))}
      </div>
    </div>
  );
}

export function buildAtlasLayout(cityA: City, cityB: City, locale: Locale) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0A0C10',
        padding: '52px 60px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#FFB238',
            textTransform: 'uppercase',
          }}
        >
          Cityle Atlas
        </div>
      </div>
      <div style={{ display: 'flex', flex: 1, alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <CityColumn city={cityA} locale={locale} />
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            fontWeight: 700,
            color: '#5c6773',
            alignSelf: 'center',
          }}
        >
          VS
        </div>
        <CityColumn city={cityB} locale={locale} />
      </div>
    </div>
  );
}
