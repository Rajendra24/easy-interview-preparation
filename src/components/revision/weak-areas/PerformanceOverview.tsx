'use client';

import {BarChart3} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {WEAK_AREA_MOCK_BASELINE} from '@/data/revisionWeakAreas';

interface PerformanceOverviewProps {
  weakTopicsCount: number;
  weakTopicsAvgPercent: number;
  practiceAttemptedCount: number;
  practiceCorrectCount: number;
}

export function PerformanceOverview({
  weakTopicsCount,
  weakTopicsAvgPercent,
  practiceAttemptedCount,
  practiceCorrectCount,
}: PerformanceOverviewProps) {
  const livePracticePercent =
    practiceAttemptedCount > 0
      ? Math.round((practiceCorrectCount / practiceAttemptedCount) * 100)
      : null;

  const rows = [
    {
      label: `Strong Topics (${WEAK_AREA_MOCK_BASELINE.strongTopicsCount})`,
      value: `${WEAK_AREA_MOCK_BASELINE.strongTopicsAvgPercent}%`,
      dotClass: 'bg-success',
    },
    {
      label: `Average Topics (${WEAK_AREA_MOCK_BASELINE.averageTopicsCount})`,
      value: `${WEAK_AREA_MOCK_BASELINE.averageTopicsAvgPercent}%`,
      dotClass: 'bg-warning',
    },
    {
      label: `Weak Topics (${weakTopicsCount})`,
      value: `${weakTopicsAvgPercent}%`,
      dotClass: 'bg-error',
    },
  ];

  return (
    <section
      aria-labelledby="weak-area-performance-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <BarChart3
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="weak-area-performance-heading" className="type-h4 text-ink">
          Weak Area Performance
        </h2>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
        <CircularProgress
          value={weakTopicsAvgPercent}
          subtitle="Mock Baseline"
          tone={weakTopicsAvgPercent >= 70 ? 'success' : 'warning'}
        />

        <ul className="flex w-full min-w-0 flex-1 flex-col gap-2.5">
          {rows.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-2 type-caption"
            >
              <span className="flex min-w-0 items-center gap-2 text-ink-secondary">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-pill ${row.dotClass}`}
                />
                <span className="truncate">{row.label}</span>
              </span>
              <span className="font-mono font-bold text-ink tabular-nums">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Live Practice Accuracy Readout */}
      <div className="mt-4 rounded-card-compact border border-border bg-canvas/70 px-3.5 py-2.5">
        {livePracticePercent !== null ? (
          <div className="flex items-center justify-between gap-2 type-caption">
            <span className="font-medium text-ink-secondary">
              Current Practice Accuracy ({practiceCorrectCount}/
              {practiceAttemptedCount})
            </span>
            <span className="font-mono font-bold text-brand tabular-nums">
              {livePracticePercent}%
            </span>
          </div>
        ) : (
          <p className="type-caption text-ink-muted">
            Sample baseline metrics shown. Answer practice questions to track
            your live accuracy.
          </p>
        )}
      </div>
    </section>
  );
}
