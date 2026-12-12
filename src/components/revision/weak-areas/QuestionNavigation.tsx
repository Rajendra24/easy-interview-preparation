'use client';

import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Lightbulb,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';

interface QuestionNavigationProps {
  showExplanation: boolean;
  isMarkedForRevision: boolean;
  isFirst: boolean;
  isLast: boolean;
  onToggleExplanation: () => void;
  onToggleMarkForRevision: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function QuestionNavigation({
  showExplanation,
  isMarkedForRevision,
  isFirst,
  isLast,
  onToggleExplanation,
  onToggleMarkForRevision,
  onPrevious,
  onNext,
}: QuestionNavigationProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Left utility actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          variant="secondary"
          size="md"
          onClick={onToggleExplanation}
          leftIcon={
            <Lightbulb
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
        >
          {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
        </Button>

        <button
          type="button"
          onClick={onToggleMarkForRevision}
          aria-pressed={isMarkedForRevision}
          className={[
            'inline-flex min-h-control items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
            isMarkedForRevision
              ? 'border-brand-accent/35 bg-accent-soft text-brand-accent-text'
              : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle',
          ].join(' ')}
        >
          <Bookmark
            className="h-4 w-4 shrink-0"
            strokeWidth={2}
            fill={isMarkedForRevision ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>
            {isMarkedForRevision ? 'Marked for Revision' : 'Mark for Revision'}
          </span>
        </button>
      </div>

      {/* Right Prev / Next controls */}
      <div className="flex items-center gap-2.5 sm:shrink-0">
        <Button
          variant="secondary"
          size="md"
          disabled={isFirst}
          onClick={onPrevious}
          leftIcon={
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
        >
          Previous
        </Button>

        <Button
          variant="primary"
          size="md"
          disabled={isLast}
          onClick={onNext}
          rightIcon={
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
        >
          Next Question
        </Button>
      </div>
    </div>
  );
}
