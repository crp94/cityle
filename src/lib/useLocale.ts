'use client';

import { usePathname } from 'next/navigation';
import type { Locale } from './i18n';
import { localeOfPath } from './locales';

/** The language of the page. The address decides it, so it is the same on the server and in the browser. */
export function useLocale(): Locale {
  return localeOfPath(usePathname());
}
