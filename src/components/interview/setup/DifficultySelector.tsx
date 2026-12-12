'use client';

import {Check, SignalHigh, SignalLow, SignalMedium} from 'lucide-react';
import type {
  InterviewDifficultyId,
  InterviewDifficultyOption,
} from '@/types/interview';

interface DifficultySelectorProps {
  options: InterviewDifficultyOption[];
  selectedDifficulty: InterviewDifficultyId;
  onSelectDifficulty: (difficulty: InterviewDifficultyId) => void;
}

function renderDifficultyIcon(id: InterviewDifficultyId) {
  switch (id) {
    case 'beginner':
      return (
        <SignalLow
          className="h-icon-md w-icon-md shrink-0 text-success"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      );
    case 'intermediate':
      return (
        <SignalMedium
          className="h-icon-md w-icon-md shrink-0 text-brand"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      );
    case 'advanced':
      return (
        <SignalHigh
          className="h-icon-md w-icon-md shrink-0 text-brand-accent"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      );
  }
}

export function DifficultySelector({
  options,
  selectedDifficulty,
  onSelectDifficulty,
}: DifficultySelectorProps) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="type-small font-bold text-ink">
        Difficulty Level
      </legend>

      <div
        role="radiogroup"
        aria-label="Difficulty level"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {options.map((option) => {
          const isSelected = option.id === selectedDifficulty;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectDifficulty(option.id)}
              className={[
                'relative flex min-h-cta items-center justify-center gap-2 rounded-control border px-4 py-2.5 type-small font-semibold transition-colors duration-200 ease-out cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isSelected
                  ? 'border-brand bg-brand-soft/75 text-ink ring-1 ring-brand/30 shadow-header'
                  : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-canvas hover:text-ink',
              ].join(' ')}
            >
              {renderDifficultyIcon(option.id)}
              <span>{option.label}</span>

              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-pill bg-brand text-brand-foreground shadow-header"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
