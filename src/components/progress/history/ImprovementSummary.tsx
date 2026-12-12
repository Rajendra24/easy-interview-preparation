'use client';

import {ArrowUpRight, TrendingUp} from 'lucide-react';
import type {HistoryPerformanceMetrics} from '@/types/progress';

interface ImprovementSummaryProps {
  metrics: HistoryPerformanceMetrics;
  windowLabel: string;
}

export function ImprovementSummary({
  metrics,
  windowLabel,
}: ImprovementSummaryProps) {
  const isPositive = metrics.improvementDelta >= 0;
  const formattedDelta = `${isPositive ? '+' : ''}${metrics.improvementDelta}%`;

  return (
    <section
      id="section-improvement"
      aria-labelledby="recent-improvement-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <TrendingUp
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="recent-improvement-heading" className="type-h4 text-ink">
          Recent Improvement
        </h2>
      </div>

      <div className="mt-3.5 flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className={[
            'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border',
            isPositive
              ? 'border-success/25 bg-success-bg text-success-text'
              : 'border-warning/30 bg-warning-bg text-warning-text',
          ].join(' ')}
        >
          <ArrowUpRight className="h-5 w-5" strokeWidth={2.25} />
        </span>

        <div className="min-w-0">
          <p
            className={[
              'font-mono type-h2 font-bold leading-none tabular-nums',
              isPositive ? 'text-success-text' : 'text-warning-text',
            ].join(' ')}
          >
            {formattedDelta}
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            {metrics.testsCompleted >= 2
              ? `Score changed from ${metrics.earliestScore}% to ${metrics.latestScore}% (${windowLabel.toLowerCase()}).`
              : `Complete at least 2 tests in ${windowLabel.toLowerCase()} to track score change.`}
          </p>
        </div>
      </div>
    </section>
  );
}
