'use client';

import {Check, Circle, Info} from 'lucide-react';
import type {ConfidenceLevel} from '@/types/interview';

interface ConfidenceSelectorProps {
  value: ConfidenceLevel | null;
  onChange: (next: ConfidenceLevel) => void;
  disabled?: boolean;
}

export function ConfidenceSelector({
  value,
  onChange,
  disabled = false,
}: ConfidenceSelectorProps) {
  const isConfident = value === 'confident';
  const isNeedRevision = value === 'need-revision';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex items-center gap-1.5">
        <span className="type-small font-bold text-ink">Your Confidence</span>
        <span
          title="Rate how confident you feel answering this question. This is saved separately from your revision bookmark."
          className="inline-flex text-ink-muted"
        >
          <Info className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Confidence self-assessment"
        className="flex flex-wrap items-center gap-2.5"
      >
        <button
          type="button"
          role="radio"
          aria-checked={isConfident}
          disabled={disabled}
          onClick={() => onChange('confident')}
          className={[
            'inline-flex min-h-control items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-60 disabled:cursor-not-allowed',
            isConfident
              ? 'border-success/50 bg-success-bg text-success-text ring-1 ring-success/25'
              : 'border-border bg-surface text-ink-secondary hover:border-success/40 hover:bg-success-bg/50 hover:text-success-text',
          ].join(' ')}
        >
          <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Confident</span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={isNeedRevision}
          disabled={disabled}
          onClick={() => onChange('need-revision')}
          className={[
            'inline-flex min-h-control items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-60 disabled:cursor-not-allowed',
            isNeedRevision
              ? 'border-warning/50 bg-warning-bg text-warning-text ring-1 ring-warning/25'
              : 'border-border bg-surface text-ink-secondary hover:border-warning/40 hover:bg-warning-bg/50 hover:text-warning-text',
          ].join(' ')}
        >
          <Circle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Need Revision</span>
        </button>
      </div>
    </div>
  );
}
