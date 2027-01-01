'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { getTranslation } from '@/lib/i18n';
import { localePath, LOCALES, saveLocale } from '@/lib/locales';
import { useLocale } from '@/lib/useLocale';

const CREDIT_URL = 'https://carlosrodriguezpardo.es/';
const CREDIT_NAME = 'Carlos Rodríguez-Pardo';
const OTHER_GAMES = [
  { name: 'Architectle', href: 'https://architectle.carlosrodriguezpardo.es' },
  { name: 'Partido a Partido', href: 'https://atletixi.carlosrodriguezpardo.es' },
  { name: 'Climatle', href: 'https://climatle.carlosrodriguezpardo.es' },
  { name: 'GeoFauna', href: 'https://geofauna.carlosrodriguezpardo.es' },
  { name: 'P-hackle', href: 'https://phackle.carlosrodriguezpardo.es' },
  { name: 'Slice', href: 'https://slice.carlosrodriguezpardo.es' },
  { name: 'Tileable', href: 'https://tileable.carlosrodriguezpardo.es' },
];
const LANGUAGE_NAMES = { en: 'English', es: 'Español', it: 'Italiano' };

/** On every page: the credit line, the author's other games, and this page in the other languages. */
export default function Footer() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = getTranslation(locale);

  return (
    <footer className="border-t border-white/10 bg-[#0A0C10] py-4 text-center text-xs text-[#8f9dac]">
      <p>
        {t.madeByLabel}{' '}
        <a
          href={CREDIT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8f9dac] underline underline-offset-4 transition-colors hover:text-[#c5ced7]"
        >
          {CREDIT_NAME}
        </a>
      </p>
      <p className="mt-1 flex flex-wrap justify-center gap-x-3 px-4">
        <span className="py-1">{t.moreGamesLabel}</span>
        {OTHER_GAMES.map((game) => (
          <a
            key={game.href}
            href={game.href}
            className="py-1 underline underline-offset-4 transition-colors hover:text-[#c5ced7]"
          >
            {game.name}
          </a>
        ))}
      </p>
      <nav aria-label={t.languageLabel} className="mt-1 flex justify-center gap-1">
        {LOCALES.map((other) => (
          <NextLink
            key={other}
            href={localePath(other, pathname)}
            hrefLang={other}
            lang={other}
            prefetch={false}
            aria-current={other === locale ? 'true' : undefined}
            onClick={() => saveLocale(other)}
            className="px-2 py-2.5 transition-colors hover:text-[#c5ced7] aria-[current]:font-semibold aria-[current]:text-[#c5ced7]"
          >
            {LANGUAGE_NAMES[other]}
          </NextLink>
        ))}
      </nav>
    </footer>
  );
}
