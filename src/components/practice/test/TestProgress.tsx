'use client';

import {ProgressBar} from '@/components/ui/ProgressBar';

interface TestProgressProps {
  answeredCount: number;
  totalQuestions: number;
}

export function TestProgress({
  answeredCount,
  totalQuestions,
}: TestProgressProps) {
  const percent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <section
      aria-label="Test progress"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <h2 className="type-h4 text-ink">Test Progress</h2>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <p className="type-small font-semibold text-ink tabular-nums">
          <span className="font-mono">{answeredCount} / {totalQuestions}</span>{' '}
          <span className="font-normal text-ink-secondary">Questions</span>
        </p>
        <span className="font-mono type-small font-bold text-ink tabular-nums">
          {percent}%
        </span>
      </div>

      <div className="mt-2.5">
        <ProgressBar value={percent} tone="secondary" showValue={false} />
      </div>
    </section>
  );
}
