'use client';

import {
  Bookmark,
  CheckCircle2,
  RefreshCw,
  Target,
} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import type {InterviewResultAnalytics} from '@/types/interview';

interface InterviewResultSummaryProps {
  analytics: InterviewResultAnalytics;
}

export function InterviewResultSummary({
  analytics,
}: InterviewResultSummaryProps) {
  const titleToneClass =
    analytics.performanceTone === 'success'
      ? 'text-success-text'
      : analytics.performanceTone === 'warning'
        ? 'text-warning-text'
        : 'text-brand';

  const ringTone =
    analytics.performanceTone === 'warning' ? 'warning' : 'success';

  const statTiles = [
    {
      label: 'Confident',
      value: analytics.confidentCount,
      icon: Target,
      iconWrapClass: 'bg-success-bg text-success-text border-success/25',
      cardClass: 'border-success/20 bg-success-bg/40',
    },
    {
      label: 'Need Revision',
      value: analytics.needRevisionCount,
      icon: RefreshCw,
      iconWrapClass: 'bg-info-bg text-info-text border-info/25',
      cardClass: 'border-info/20 bg-info-bg/40',
    },
    {
      label: 'Marked for Revision',
      value: analytics.markedForRevisionCount,
      icon: Bookmark,
      iconWrapClass: 'bg-accent-soft text-brand-accent-text border-brand-accent/25',
      cardClass: 'border-brand-accent/20 bg-accent-soft/50',
    },
  ];

  return (
    <section
      aria-label="Interview performance summary"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        {/* Left: Circular Progress Ring */}
        <CircularProgress
          value={analytics.reviewedPercentage}
          displayValue={`${analytics.reviewedCount}/${analytics.totalQuestions}`}
          subtitle="Questions Reviewed"
          tone={ringTone}
        />

        {/* Right: Performance Message + 3 Stat Tiles */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center justify-center gap-2 sm:justify-start">
              <CheckCircle2
                className={`h-icon-md w-icon-md shrink-0 ${titleToneClass}`}
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <h2 className={`type-h2 ${titleToneClass}`}>
                {analytics.performanceTitle}
              </h2>
            </div>
            <p className="mt-1.5 type-small text-ink-secondary">
              {analytics.performanceSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {statTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.label}
                  className={`flex items-center gap-3 rounded-card-compact border px-3.5 py-3 text-left ${tile.cardClass}`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border ${tile.iconWrapClass}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono type-h4 font-bold leading-tight text-ink tabular-nums">
                      {tile.value}
                    </p>
                    <p className="type-caption text-ink-secondary truncate">
                      {tile.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
