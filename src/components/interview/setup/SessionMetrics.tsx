'use client';

import {Clock, HelpCircle, Layers} from 'lucide-react';

interface SessionMetricsProps {
  totalQuestions: number;
  estimatedMinutes: number;
  formatLabel: string;
}

export function SessionMetrics({
  totalQuestions,
  estimatedMinutes,
  formatLabel,
}: SessionMetricsProps) {
  return (
    <div
      aria-label="Estimated session metrics"
      className="grid grid-cols-1 gap-4 rounded-card-compact border border-border bg-brand-soft/45 p-4 sm:grid-cols-3 sm:divide-x sm:divide-border"
    >
      <div className="flex items-center gap-3 sm:pr-3">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
        >
          <HelpCircle className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <p className="type-caption text-ink-secondary">Total Questions</p>
          <p className="font-mono type-h4 font-bold text-ink tabular-nums">
            {totalQuestions}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:px-4">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
        >
          <Clock className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <p className="type-caption text-ink-secondary">Estimated Time</p>
          <p className="type-h4 font-bold text-ink tabular-nums whitespace-nowrap">
            {estimatedMinutes} Minutes
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:pl-4">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
        >
          <Layers className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <p className="type-caption text-ink-secondary">Format</p>
          <p className="type-h4 font-bold text-ink truncate">{formatLabel}</p>
        </div>
      </div>
    </div>
  );
}
