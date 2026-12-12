'use client';

import {CheckCircle2, Circle, XCircle} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import type {HistoryPerformanceMetrics} from '@/types/progress';

interface AccuracySummaryProps {
  metrics: HistoryPerformanceMetrics;
}

export function AccuracySummary({metrics}: AccuracySummaryProps) {
  const rows = [
    {
      label: 'Correct Answers',
      value: metrics.totalCorrect,
      icon: CheckCircle2,
      iconClass: 'text-success',
    },
    {
      label: 'Wrong Answers',
      value: metrics.totalWrong,
      icon: XCircle,
      iconClass: 'text-error',
    },
    {
      label: 'Not Attempted',
      value: metrics.totalUnattempted,
      icon: Circle,
      iconClass: 'text-ink-muted',
    },
  ];

  return (
    <section
      aria-labelledby="performance-summary-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
        <CircularProgress
          value={metrics.accuracyPercent}
          subtitle="Accuracy"
          tone={metrics.accuracyPercent >= 70 ? 'success' : 'warning'}
        />

        <div className="w-full min-w-0 flex-1">
          <h2 id="performance-summary-heading" className="type-h4 text-ink">
            Performance Summary
          </h2>

          <ul className="mt-3 flex flex-col gap-2.5">
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-2 type-caption"
                >
                  <span className="flex min-w-0 items-center gap-2 text-ink-secondary">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${row.iconClass}`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="truncate">{row.label}</span>
                  </span>
                  <span className="font-mono font-bold text-ink tabular-nums">
                    {row.value}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
