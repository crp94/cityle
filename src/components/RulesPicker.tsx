import type { Translations } from '../lib/i18n';
import type { Rules } from '../lib/types';

interface RulesPickerProps {
  rules: Rules;
  isLocked: boolean;
  onChange: (rules: Rules) => void;
  t: Translations;
}

export function RulesPicker({ rules, isLocked, onChange, t }: RulesPickerProps) {
  const options: [Rules, string][] = [
    ['climate', t.rulesClimate],
    ['classic', t.rulesClassic],
  ];
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8f9dac]">
      <div role="group" aria-label={t.rulesLabel} className="flex items-center gap-1">
        <span>{t.rulesLabel}:</span>
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={rules === value}
            disabled={isLocked}
            title={isLocked ? t.rulesLockedHint : undefined}
            onClick={() => onChange(value)}
            className={`min-h-8 rounded px-2 font-semibold disabled:cursor-not-allowed ${
              rules === value ? 'bg-white/10 text-[#eef1f3]' : 'text-[#96a3af] hover:text-white disabled:opacity-40'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <span>{rules === 'climate' ? t.rulesClimateHint : t.rulesClassicHint}</span>
    </div>
  );
}
