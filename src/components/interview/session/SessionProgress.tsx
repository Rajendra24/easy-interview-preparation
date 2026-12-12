'use client';

import {ProgressBar} from '@/components/ui/ProgressBar';

interface SessionProgressProps {
  currentQuestionNumber: number;
  totalQuestions: number;
}

export function SessionProgress({
  currentQuestionNumber,
  totalQuestions,
}: SessionProgressProps) {
  const percent =
    totalQuestions > 0
      ? Math.round((currentQuestionNumber / totalQuestions) * 100)
      : 0;

  return (
    <section
      aria-label="Question progress"
      className="flex flex-1 flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-card-desktop"
    >
      <span className="type-small font-bold text-ink whitespace-nowrap">
        Question Progress
      </span>

      <div className="min-w-0 flex-1">
        <ProgressBar value={percent} tone="brand" showValue={false} />
      </div>

      <span className="font-mono type-small font-bold text-ink tabular-nums whitespace-nowrap">
        {currentQuestionNumber} of {totalQuestions}
      </span>
    </section>
  );
}
