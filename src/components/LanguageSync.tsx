'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getTranslation } from '@/lib/i18n';
import { localeOfPath, localePath, readSavedLocale, savedLanguagePath } from '@/lib/locales';

/**
 * Follows the address as the player moves between pages: keeps `<html lang>` right, and takes players with a
 * saved language from an English page to theirs. The first load is handled earlier, by SAVED_LANGUAGE_SCRIPT.
 */
export function LanguageSync() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const target = savedLanguagePath(pathname, readSavedLocale());
    if (target) {
      router.replace(target + window.location.search + window.location.hash);
      return;
    }
    const locale = localeOfPath(pathname);
    document.documentElement.lang = locale;
    // The game's language menu changes the address in place, so the title is still the old language's.
    if (localePath('en', pathname) === '/') document.title = getTranslation(locale).siteTitle;
  }, [pathname, router]);
  return null;
}
