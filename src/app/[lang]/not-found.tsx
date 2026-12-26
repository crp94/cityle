'use client';

import { Link } from '@/components/Link';
import { getTranslation } from '@/lib/i18n';
import { useLocale } from '@/lib/useLocale';

export default function NotFound() {
  const t = getTranslation(useLocale());
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <p className="stamp text-[#FFB238]">404</p>
      <h1 className="text-2xl font-bold text-[#F4F6F8]">{t.notFoundTitle}</h1>
      <p className="max-w-md text-sm leading-relaxed text-[#8f9dac]">{t.notFoundText}</p>
      <Link href="/" className="text-sm font-semibold text-[#3FD17C] hover:text-[#34D67E]">
        {t.marathonBackToCityle}
      </Link>
    </main>
  );
}
