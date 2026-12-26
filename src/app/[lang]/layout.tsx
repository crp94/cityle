import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Footer from '@/components/Footer';
import { LanguageSync } from '@/components/LanguageSync';
import ServiceWorkerRegistration from '@/components/ServiceWorkerRegistration';
import { getTranslation } from '@/lib/i18n';
import { LOCALES, SAVED_LANGUAGE_SCRIPT } from '@/lib/locales';
import { getPageTexts } from '@/lib/pageTexts';
import { SITE_URL } from '@/lib/siteUrl';
import { langOf, type LangParams } from './params';
import '../globals.css';

// Heavy-weight display face for headings and "big moment" copy (win/loss
// ladder headline in VictoryModal, MissionBriefing hook line). Previously
// the CSS declared `--serif: Georgia` / `--sans: Inter` but neither was ever
// actually loaded via next/font, so both silently fell back to whatever
// sans-serif the OS shipped. This is the fix — both faces are now real,
// loaded webfonts exposed as CSS variables that globals.css consumes.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await langOf(params);
  const title = getTranslation(lang).siteTitle;
  const description = getPageTexts(lang).siteDescription;
  // No canonical address here: pages without one of their own would inherit it and point to the home page.
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons: { icon: '/cityle-logo.png', apple: '/cityle-logo.png' },
    openGraph: { title, description, type: 'website', siteName: 'Cityle', locale: lang },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: LangParams }) {
  const lang = await langOf(params);
  return (
    <html lang={lang} suppressHydrationWarning className={`h-full antialiased ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
        {lang === 'en' && <script dangerouslySetInnerHTML={{ __html: SAVED_LANGUAGE_SCRIPT }} />}
        {children}
        {/* Global credit footer — mounted once here so it renders on every
            route (daily/unlimited/archive/photo game, Atlas, Almanac,
            Marathon, result pages, challenge links) without touching any
            individual page. Leaves GameApp.tsx's own inline footer
            (methodology/sources + tagline) completely alone. */}
        <Footer />
        {/* Provider only — no track() calls here. Other workstreams fire
            custom events (game_completed, clue_category_selected,
            badge_unlocked, share_completed) from their own files once this
            is mounted. */}
        <Analytics />
        <SpeedInsights />
        <ServiceWorkerRegistration />
        <LanguageSync />
      </body>
    </html>
  );
}
