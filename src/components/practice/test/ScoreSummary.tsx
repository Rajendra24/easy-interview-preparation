'use client';

import {CheckCircle2, CheckSquare, Minus, XCircle} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import type {TestResult} from '@/types/practice';

interface ScoreSummaryProps {
  result: TestResult;
}

export function ScoreSummary({result}: ScoreSummaryProps) {
  const badgeClasses =
    result.performanceLabel === 'Excellent'
      ? 'border-success/25 bg-success-bg text-success-text'
      : result.performanceLabel === 'Good Progress'
        ? 'border-info/25 bg-info-bg text-info-text'
        : 'border-warning/30 bg-warning-bg text-warning-text';

  return (
    <section
      aria-label="Test score summary"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Circular Score Ring + Score Callout */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <CircularProgress value={result.percentage} subtitle="Score" />

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="type-small font-semibold text-ink-secondary">
              Your Score
            </p>
            <p className="mt-1 font-mono type-h1 font-bold text-ink tabular-nums">
              {result.scoredMarks} / {result.totalMarks}
            </p>
            <span
              className={`mt-2.5 inline-flex items-center gap-1.5 rounded-control border px-3 py-1 type-caption font-semibold ${badgeClasses}`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{result.performanceLabel}</span>
            </span>
          </div>
        </div>

        {/* Right: 4 Stat Breakdown Tiles */}
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-xl lg:border-l lg:border-border lg:pl-6">
          <div className="flex flex-col items-center justify-center rounded-card-compact border border-border bg-brand-soft/60 px-3 py-4 text-center">
            <p className="font-mono type-h2 font-bold text-ink tabular-nums">
              {result.totalQuestions}
            </p>
            <p className="mt-1 type-caption text-ink-secondary">
              Total Questions
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-card-compact border border-success/25 bg-success-bg px-3 py-4 text-center">
            <p className="inline-flex items-center gap-1.5 font-mono type-h2 font-bold text-success-text tabular-nums">
              <CheckSquare className="h-icon-sm w-icon-sm shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{result.correctCount}</span>
            </p>
            <p className="mt-1 type-caption text-success-text">Correct</p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-card-compact border border-error/25 bg-error-bg px-3 py-4 text-center">
            <p className="inline-flex items-center gap-1.5 font-mono type-h2 font-bold text-error-text tabular-nums">
              <XCircle className="h-icon-sm w-icon-sm shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{result.incorrectCount}</span>
            </p>
            <p className="mt-1 type-caption text-error-text">Incorrect</p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-card-compact border border-warning/30 bg-warning-bg px-3 py-4 text-center">
            <p className="inline-flex items-center gap-1.5 font-mono type-h2 font-bold text-warning-text tabular-nums">
              <Minus className="h-icon-sm w-icon-sm shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>{result.skippedCount}</span>
            </p>
            <p className="mt-1 type-caption text-warning-text">Skipped</p>
          </div>
        </div>
      </div>
    </section>
  );
}
