import { notFound } from 'next/navigation';
import type { Locale } from '@/lib/i18n';
import { isLocale } from '@/lib/locales';

/** The language segment of a page's address. `T` holds the segments after it. */
export type LangParams<T = object> = Promise<{ lang: string } & T>;

export async function langOf(params: LangParams): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
