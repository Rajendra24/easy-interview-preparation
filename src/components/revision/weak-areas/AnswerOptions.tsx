'use client';

import {CheckCircle2, Circle, XCircle} from 'lucide-react';
import type {WeakPracticeOption} from '@/types/revision';

interface AnswerOptionsProps {
  questionId: string;
  options: WeakPracticeOption[];
  selectedOptionId: string | null;
  correctOptionId: string;
  isSubmitted: boolean;
  onSelectOption: (optionId: string) => void;
}

export function AnswerOptions({
  questionId,
  options,
  selectedOptionId,
  correctOptionId,
  isSubmitted,
  onSelectOption,
}: AnswerOptionsProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Multiple choice options"
      className="flex flex-col gap-2.5"
    >
      {options.map((option) => {
        const isSelected = selectedOptionId === option.id;
        const isCorrectOption = option.id === correctOptionId;

        let containerClasses =
          'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle/60';
        if (isSubmitted) {
          if (isCorrectOption) {
            containerClasses =
              'border-success bg-success-bg text-ink';
          } else if (isSelected && !isCorrectOption) {
            containerClasses =
              'border-error bg-error-bg text-ink';
          } else {
            containerClasses =
              'border-border bg-surface text-ink-secondary opacity-85';
          }
        } else if (isSelected) {
          containerClasses =
            'border-brand bg-brand-soft/70 text-ink ring-1 ring-brand/25';
        }

        return (
          <button
            key={`${questionId}-${option.id}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelectOption(option.id)}
            className={`flex min-h-control w-full items-center gap-3 rounded-card-compact border px-4 py-3 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${containerClasses}`}
          >
            {isSubmitted && isCorrectOption ? (
              <CheckCircle2
                className="h-icon-md w-icon-md shrink-0 text-success"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            ) : isSubmitted && isSelected && !isCorrectOption ? (
              <XCircle
                className="h-icon-md w-icon-md shrink-0 text-error"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            ) : isSelected ? (
              <CheckCircle2
                className="h-icon-md w-icon-md shrink-0 text-brand"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            ) : (
              <Circle
                className="h-icon-md w-icon-md shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}

            <span className="type-small font-medium">
              <span className="mr-1.5 font-mono font-bold text-ink">
                {option.label}.
              </span>
              {option.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
