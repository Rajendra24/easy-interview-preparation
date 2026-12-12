import {Trophy} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {PracticeOverviewSummary} from '@/types/practice';

interface PracticeOverviewBannerProps {
  overview: PracticeOverviewSummary;
}

export function PracticeOverviewBanner({overview}: PracticeOverviewBannerProps) {
  return (
    <section
      aria-label="JavaScript Practice Tests overview"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        {/* Left: Subject Identity */}
        <div className="flex items-start gap-4 lg:flex-1 lg:min-w-0">
          <div
            aria-hidden="true"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h3 font-bold text-warning-text"
          >
            {overview.subjectCode}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="type-h3 text-ink">{overview.title}</h2>
            <p className="mt-1 type-small text-ink-secondary">{overview.subtitle}</p>
          </div>
        </div>

        {/* Center: Overall Test Progress */}
        <div className="flex flex-col gap-2 border-t border-border pt-4 lg:w-72 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex items-center justify-between gap-2">
            <span className="type-small font-semibold text-ink">Your Test Progress</span>
            <span className="font-mono type-h4 font-bold tabular-nums text-ink">
              {overview.completionPercent}%
            </span>
          </div>

          <ProgressBar
            value={overview.completionPercent}
            tone="secondary"
            showValue={false}
          />

          <p className="type-caption text-ink-muted tabular-nums">
            {overview.completedTests} of {overview.totalTests} tests completed
          </p>
        </div>

        {/* Right: Test & Improve Callout */}
        <div className="flex items-center gap-3 rounded-card-compact border border-warning/30 bg-warning-soft px-4 py-3 lg:shrink-0">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface/80 text-warning-text"
          >
            <Trophy className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="type-small font-semibold text-ink">{overview.highlightTitle}</p>
            <p className="type-caption text-ink-secondary">{overview.highlightSteps}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
