'use client';

import type {ReactNode} from 'react';
import {Monitor, Moon, Sun} from 'lucide-react';
import type {ThemePreference} from '@/components/ThemeProvider';

interface ThemeModeSelectorProps {
  value: ThemePreference;
  onChange: (next: ThemePreference) => void;
}

const THEME_MODES: {
  id: ThemePreference;
  label: string;
  icon: ReactNode;
}[] = [
  {
    id: 'light',
    label: 'Light',
    icon: <Sun className="h-4 w-4 text-brand-accent" strokeWidth={1.85} />,
  },
  {
    id: 'dark',
    label: 'Dark',
    icon: <Moon className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'system',
    label: 'System',
    icon: <Monitor className="h-4 w-4" strokeWidth={1.85} />,
  },
];

/**
 * Reusable segmented selector for Light, Dark, and System theme modes.
 */
export function ThemeModeSelector({value, onChange}: ThemeModeSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="App Theme"
      className="grid w-full grid-cols-3 gap-2 sm:w-auto sm:inline-flex"
    >
      {THEME_MODES.map((mode) => {
        const isSelected = value === mode.id;

        return (
          <button
            key={mode.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(mode.id)}
            className={[
              'inline-flex min-h-control items-center justify-center gap-2 rounded-control border px-3.5 py-2 type-small font-medium transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              isSelected
                ? 'border-brand bg-brand-soft text-brand shadow-header'
                : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <span aria-hidden="true">{mode.icon}</span>
            <span>{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
