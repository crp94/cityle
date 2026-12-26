'use client';

import React from 'react';
import { Info } from 'lucide-react';
import { MetricGrade } from '../lib/colorGrading';
import type { Locale } from '../lib/i18n';
import { decimals, labelText } from '../lib/labels';

interface MetricChipProps {
  locale: Locale;
  label: string;
  value: string | number;
  unit?: string;
  badge?: string;
  badgeColor?: 'accent' | 'gold' | 'default' | 'alert';
  subtext?: string;
  icon?: React.ReactNode;
  grade?: MetricGrade;
  /** Marks this chip as opening further detail (e.g. a modal) so it needs a visible affordance. */
  interactive?: boolean;
  /** Where the value sits in the city pool, already translated. */
  poolNote?: string;
}

export const MetricChip: React.FC<MetricChipProps> = ({
  locale,
  label,
  value,
  unit,
  badge,
  badgeColor = 'default',
  subtext,
  icon,
  grade,
  interactive = false,
  poolNote,
}) => {
  const getBadgeClass = () => {
    if (grade) {
      return `${grade.badgeBg} ${grade.badgeText} ${grade.badgeBorder}`;
    }
    switch (badgeColor) {
      case 'accent':
        return 'text-[#34D67E] border-[#3FD17C]/40 bg-[#3FD17C]/10';
      case 'gold':
        return 'text-[#FFB238] border-[#FFB238]/40 bg-[#FFB238]/10';
      case 'alert':
        return 'text-[#f87171] border-[#ef4444]/40 bg-[#ef4444]/10';
      default:
        return 'text-[#93a4b6] border-[#2a3340] bg-[#10141C]';
    }
  };

  const displayBadge = grade ? labelText(grade.label, locale) : badge;

  return (
    <div
      className={`flex min-h-20 flex-col rounded border p-2.5 transition-colors ${
        interactive
          ? 'border-[#3FD17C]/40 bg-[#3FD17C]/5 hover:border-[#34D67E]/70 hover:bg-[#3FD17C]/10'
          : 'border-[rgba(232,236,240,0.09)] bg-[#10141C]/70 hover:border-[rgba(232,236,240,0.18)]'
      }`}
    >
      <div className="mb-1">
        <span className="stamp flex min-w-0 items-center gap-1 text-[0.65rem] leading-tight text-[#8f9dac]">
          {icon}
          <span className="min-w-0 break-words">{label}</span>
          {interactive && <Info className="h-3 w-3 shrink-0 text-[#3FD17C]" aria-hidden />}
        </span>
      </div>

      {/* Value with color dot if graded */}
      <div className="flex items-baseline gap-1.5">
        {grade && (
          <span
            className="w-1.5 h-1.5 rounded-full inline-block shrink-0"
            style={{ backgroundColor: grade.dotColor }}
          />
        )}
        <span
          className={`font-semibold text-sm sm:text-base mono ${
            interactive ? 'underline decoration-dotted underline-offset-2' : ''
          } ${grade?.badgeText || 'text-[#F4F6F8]'}`}
        >
          {typeof value === 'number' ? value.toLocaleString(locale) : decimals(labelText(value, locale), locale)}
        </span>
        {unit && (
          <span className="mono text-xs text-[#9aa7b3]">{unit}</span>
        )}
      </div>

      {displayBadge && (
        <span className={`mono mt-1 self-start rounded border px-1.5 py-0.5 text-[0.62rem] font-semibold ${getBadgeClass()}`}>
          {displayBadge}
        </span>
      )}

      {poolNote && <span className="mt-1 text-[0.68rem] leading-snug text-[#8f9dac]">{poolNote}</span>}

      {/* Subtext */}
      {subtext && (
        <span className="mt-1 text-xs leading-snug text-[#9aa7b3]">
          {decimals(labelText(subtext, locale), locale)}
        </span>
      )}

    </div>
  );
};
