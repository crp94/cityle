'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Link } from '@/components/Link';
import { GitCompare } from 'lucide-react';
import citiesData from '@/data/curated-cities.json';
import { SearchInput } from '@/components/SearchInput';
import { getCountryFlag } from '@/lib/geo';
import { localePath } from '@/lib/locales';
import { useLocale } from '@/lib/useLocale';
import { getTranslation, Translations } from '@/lib/i18n';
import { City } from '@/lib/types';
import { cityName, countryName } from '@/lib/placeNames';

const cities = citiesData as City[];

function CitySlot({
  slotLabel,
  city,
  onSelect,
  onClear,
  t,
  placeholder,
  excludeId,
}: {
  slotLabel: string;
  city: City | null;
  onSelect: (city: City) => void;
  onClear: () => void;
  t: Translations;
  placeholder: string;
  // The id already picked in the *other* slot, if any — passed through to
  // SearchInput's alreadyGuessedIds so a city can't be selected in both
  // slots at once. Without this, picking the same city twice produces a
  // degenerate "X vs X" comparison whose RobinsonMap plots two guesses at
  // identical coordinates, so only one pin is ever visible despite the
  // map's own "2 plotted" count — confusing, not a crash, but a real gap
  // versus every other picker in the app (Marathon/Daily) which already
  // excludes already-guessed cities via this same prop.
  excludeId?: string;
}) {
  // Reuses SearchInput's actual search-and-select UX (filtering, keyboard
  // nav, combobox a11y) as-is — no fork needed. Two pieces of copy are
  // guessing-game flavor that don't apply on a picker page, so they're
  // overridden via a derived `t` rather than by forking the component:
  // searchPlaceholder (per-slot) and the "⏎ GUESSES" hint label.
  const slotT = useMemo(
    () => ({ ...t, searchPlaceholder: placeholder, guesses: t.atlasSelect }),
    [t, placeholder]
  );

  return (
    <div className="nothing-widget flex flex-col gap-2.5 p-3.5 sm:p-4">
      <span className="stamp text-[#8f9dac]">{slotLabel}</span>
      {city ? (
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="text-2xl leading-none">{getCountryFlag(city.countryCode)}</span>
            <div className="min-w-0">
              <div className="truncate font-semibold text-[#F4F6F8]">{cityName(city, t.locale)}</div>
              <div className="truncate text-xs text-[#8f9dac]">{countryName(city, t.locale)}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 text-xs font-semibold text-[#3FD17C] hover:text-[#34D67E]"
          >
            {t.atlasChange}
          </button>
        </div>
      ) : (
        <SearchInput
          cities={cities}
          onSelectCity={onSelect}
          alreadyGuessedIds={excludeId ? [excludeId] : []}
          t={slotT}
        />
      )}
    </div>
  );
}

function AtlasPicker({ prefillId }: { prefillId: string | null }) {
  const locale = useLocale();
  const t = useMemo(() => getTranslation(locale), [locale]);
  const router = useRouter();
  const [cityA, setCityA] = useState<City | null>(() => cities.find((c) => c.id === prefillId) ?? null);
  const [cityB, setCityB] = useState<City | null>(null);

  useEffect(() => {
    if (cityA && cityB) {
      router.push(localePath(locale, `/atlas/${cityA.id}/${cityB.id}`));
    }
  }, [cityA, cityB, locale, router]);

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:py-14">
        <header className="flex flex-col items-center gap-2 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3FD17C]/40 bg-[#3FD17C]/10 text-[#3FD17C]">
            <GitCompare className="h-5 w-5" />
          </span>
          <span className="stamp text-[#3FD17C]">{t.atlasTitle}</span>
          <h1 className="text-2xl font-bold text-[#F4F6F8] sm:text-3xl">{t.atlasHeading}</h1>
          <p className="max-w-md text-sm leading-relaxed text-[#8f9dac]">
            {t.atlasIntro}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CitySlot
            slotLabel={t.atlasCityA}
            city={cityA}
            onSelect={setCityA}
            onClear={() => setCityA(null)}
            t={t}
            placeholder={t.atlasSearchFirst}
            excludeId={cityB?.id}
          />
          <CitySlot
            slotLabel={t.atlasCityB}
            city={cityB}
            onSelect={setCityB}
            onClear={() => setCityB(null)}
            t={t}
            placeholder={t.atlasSearchSecond}
            excludeId={cityA?.id}
          />
        </div>

        {cityA && cityB && (
          <p role="status" aria-live="polite" className="text-center text-xs text-[#8f9dac]">
            {t.atlasComparing.replace('{a}', cityName(cityA, locale)).replace('{b}', cityName(cityB, locale))}
          </p>
        )}

        <div className="text-center">
          <Link href="/" className="text-xs font-semibold text-[#3FD17C] hover:text-[#34D67E]">
            {t.marathonBackToCityle}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** The Almanac's "Compare" links land here as `/atlas?cityA=<id>`. */
function PrefilledAtlasPicker() {
  return <AtlasPicker prefillId={useSearchParams().get('cityA')} />;
}

/** The query is only known in the browser, so the served page holds the empty picker. */
export default function AtlasPage() {
  return (
    <Suspense fallback={<AtlasPicker prefillId={null} />}>
      <PrefilledAtlasPicker />
    </Suspense>
  );
}
