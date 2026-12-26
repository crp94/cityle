'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/components/Link';
import { CalendarDays, HelpCircle, Menu, X, type LucideIcon } from 'lucide-react';
import type { Locale, Translations } from '../lib/i18n';
import { exploreGroups } from './ExploreMenu';

interface PhoneMenuSwitch {
  icon: LucideIcon;
  /** Says what the switch does, or why it is locked. */
  label: string;
  isOn: boolean;
  isLocked: boolean;
  onToggle: () => void;
}

interface PhoneMenuProps {
  switches: PhoneMenuSwitch[];
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  onOpenArchive: () => void;
  onOpenHelp: () => void;
  t: Translations;
}

const ROW = 'flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left text-sm font-semibold text-[#c5ced7]';

/** Everything in the wide header that a phone has no room for. */
export function PhoneMenu({ switches, locale, onChangeLocale, onOpenArchive, onOpenHelp, t }: PhoneMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  function closeAnd(action: () => void) {
    setIsOpen(false);
    // The dialogs give focus back to whatever had it, and this row is about to go.
    triggerRef.current?.focus();
    action();
  }

  const Icon = isOpen ? X : Menu;
  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="phone-menu"
        aria-label={t.menuLabel}
        onClick={() => setIsOpen(!isOpen)}
        className="icon-button"
      >
        <Icon className="h-4 w-4" />
      </button>

      {isOpen && (
        <div
          id="phone-menu"
          className="absolute right-0 top-full w-full max-w-lg max-h-[calc(100dvh-4rem)] divide-y divide-white/8 overflow-y-auto border border-t-0 border-white/15 bg-[#10141C] shadow-2xl"
        >
          <div className="py-1">
            <button type="button" onClick={() => closeAnd(onOpenHelp)} className={ROW}>
              <HelpCircle className="h-4 w-4 shrink-0" /> {t.howToPlay}
            </button>
            <button type="button" onClick={() => closeAnd(onOpenArchive)} className={ROW}>
              <CalendarDays className="h-4 w-4 shrink-0" /> {t.openArchiveLabel}
            </button>
          </div>

          <div className="py-1">
            {switches.map(({ icon: SwitchIcon, label, isOn, isLocked, onToggle }) => (
              <button
                key={label}
                type="button"
                role="switch"
                aria-checked={isOn}
                disabled={isLocked}
                onClick={onToggle}
                className={`${ROW} disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <SwitchIcon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-xs font-normal leading-relaxed">{label}</span>
                <span
                  aria-hidden
                  className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 ${isOn ? 'justify-end bg-[#3FD17C]' : 'bg-white/20'}`}
                >
                  <span className="h-5 w-5 rounded-full bg-white" />
                </span>
              </button>
            ))}
            <label className={ROW}>
              <span className="flex-1">{t.languageLabel}</span>
              <select
                value={locale}
                onChange={(event) => onChangeLocale(event.target.value as Locale)}
                className="h-11 rounded border border-[#2a3340] bg-[#0A0C10] px-2 text-base text-[#eef1f3]"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="it">Italiano</option>
              </select>
            </label>
          </div>

          <nav aria-label={t.exploreMenuLabel} className="grid grid-cols-2 py-1">
            {exploreGroups(t).flatMap(({ links }) =>
              links.map(({ href, label }) => (
                <Link key={href} href={href} className={ROW}>
                  {label}
                </Link>
              ))
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
