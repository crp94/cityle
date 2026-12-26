'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link } from '@/components/Link';
import { Feather } from 'lucide-react';
import { getDailyGameNumber } from '@/lib/gameLogic';
import { CURATOR_NOTES, CuratorNote, getCuratorNoteForDay } from '@/lib/curatorNotes';
import { useLocale } from '@/lib/useLocale';
import { getTranslation } from '@/lib/i18n';

function NoteBody({ note, headingLevel }: { note: CuratorNote; headingLevel: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <>
      <Heading className="text-2xl font-bold leading-snug text-[#F4F6F8] sm:text-[1.75rem]">
        {note.title}
      </Heading>
      {note.paragraphs.map((paragraph, index) => (
        <p key={index} className="max-w-[65ch] text-base leading-[1.85] text-[#c5ced7]">
          {paragraph}
        </p>
      ))}
    </>
  );
}

export default function NotesPage() {
  const locale = useLocale();
  const t = useMemo(() => getTranslation(locale), [locale]);

  // Unlike buildFreshMarathonState (marathon/page.tsx), this page has no
  // dynamic API forcing server-side rendering, so `npm run build` prerenders
  // it as a fully static route — a `useMemo(() => getDailyGameNumber(), [])`
  // computed directly during render would run ONCE at build time and get
  // baked into the static HTML, freezing "today's featured note" at
  // whatever day the last deploy happened to run on and hydration-mismatching
  // against the client's real current date on every subsequent visit. Defer
  // to a client-only effect instead (same rAF-deferred pattern as
  // the daily game) so the server/first-paint HTML and the client's
  // initial render agree on a stable default, and the real featured note
  // swaps in immediately after mount using the actual current date.
  const [featuredNote, setFeaturedNote] = useState<CuratorNote>(CURATOR_NOTES[0]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const dailyNumber = getDailyGameNumber();
      setFeaturedNote(getCuratorNoteForDay(dailyNumber, CURATOR_NOTES));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const otherNotes = useMemo(
    () => CURATOR_NOTES.filter((note) => note.id !== featuredNote.id),
    [featuredNote]
  );

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#aab6c2] dot-matrix-bg">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-4 py-10 sm:py-16">
        <header className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3FD17C]/40 bg-[#3FD17C]/10 text-[#3FD17C]">
            <Feather className="h-5 w-5" />
          </span>
          <span className="stamp text-[#3FD17C]">{t.notesPageEyebrow}</span>
          <h1 className="text-3xl font-bold text-[#F4F6F8] sm:text-4xl">{t.notesPageTitle}</h1>
          <p className="max-w-md text-sm leading-relaxed text-[#8f9dac]">{`${t.notesPageIntro} ${t.notesLanguageNote}`.trim()}</p>
        </header>

        <section aria-labelledby="featured-note-heading" className="flex flex-col gap-4 border-y border-white/10 py-9">
          <span className="stamp stamp-accent">{t.notesFeaturedBadge}</span>
          <div id="featured-note-heading" lang="en" className="flex flex-col gap-4">
            <NoteBody note={featuredNote} headingLevel="h2" />
          </div>
        </section>

        <section className="flex flex-col gap-9">
          <h2 className="stamp">{t.notesMoreHeading}</h2>
          <div lang="en" className="flex flex-col divide-y divide-white/8">
            {otherNotes.map((note) => (
              <article key={note.id} className="flex flex-col gap-4 py-9 first:pt-0">
                <NoteBody note={note} headingLevel="h3" />
              </article>
            ))}
          </div>
        </section>

        {/* Quiet cross-promotion to sibling modes — deliberately not styled
            as a button, matching the same strip on
            quickfire/marathon/playlists (see t.relatedModesLabel). */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="text-xs text-[#5c6773]">{t.relatedModesLabel}</span>
          <Link href="/quickfire" className="text-xs font-semibold text-[#8f9dac] hover:text-[#F4F6F8]">
            {t.quickfireTitle}
          </Link>
          <Link href="/time-machine" className="text-xs font-semibold text-[#8f9dac] hover:text-[#F4F6F8]">
            {t.timeMachinePageTitle}
          </Link>
        </div>

        <div className="text-center">
          <Link href="/" className="text-xs font-semibold text-[#3FD17C] hover:text-[#34D67E]">
            {t.marathonBackToCityle}
          </Link>
        </div>
      </div>
    </div>
  );
}
