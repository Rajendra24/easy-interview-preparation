import {
  BarChart3,
  CheckCircle2,
  Info,
  Rocket,
  Search,
  Upload,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  REVIEW_WORKFLOW_STEPS,
  computeReviewQueueStats,
} from '@/data/adminReview';
import type {ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewSidePanelsProps {
  records: ReviewQueueRecord[];
}

function formatPercent(count: number, total: number): string {
  if (total === 0) return '0.0%';
  return `${((count / total) * 100).toFixed(1)}%`;
}

const WORKFLOW_STEP_STYLES: Record<
  (typeof REVIEW_WORKFLOW_STEPS)[number]['key'],
  {
    Icon: typeof Upload;
    circleClass: string;
  }
> = {
  submit: {
    Icon: Upload,
    circleClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  review: {
    Icon: Search,
    circleClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  decide: {
    Icon: CheckCircle2,
    circleClass: 'border-success/25 bg-success-bg text-success-text',
  },
  publish: {
    Icon: Rocket,
    circleClass:
      'border-purple-500/25 bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300',
  },
};

export function AdminReviewSidePanels({records}: AdminReviewSidePanelsProps) {
  const stats = computeReviewQueueStats(records);
  const total = stats.totalReviews;

  const segments = [
    {
      id: 'pending',
      label: 'Pending',
      count: stats.pendingCount,
      percentage: formatPercent(stats.pendingCount, total),
      strokeVar: 'var(--status-warning)',
      dotClass: 'bg-warning',
    },
    {
      id: 'in-review',
      label: 'In Review',
      count: stats.inReviewCount,
      percentage: formatPercent(stats.inReviewCount, total),
      strokeVar: 'var(--action-primary)',
      dotClass: 'bg-brand',
    },
    {
      id: 'approved',
      label: 'Approved',
      count: stats.approvedCount,
      percentage: formatPercent(stats.approvedCount, total),
      strokeVar: 'var(--status-success)',
      dotClass: 'bg-success',
    },
    {
      id: 'rejected',
      label: 'Rejected',
      count: stats.rejectedCount,
      percentage: formatPercent(stats.rejectedCount, total),
      strokeVar: 'var(--status-error)',
      dotClass: 'bg-error',
    },
  ];

  // Pure-SVG donut geometry (radius 44 -> circumference ~ 276.46)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let accumulatedLength = 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Review Overview Donut Chart */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <BarChart3 className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Review Overview</h3>
        </div>

        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              role="img"
              aria-label={`Review status distribution chart showing ${total} total reviews`}
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="var(--border-default)"
                strokeWidth="16"
              />
              {total > 0 &&
                segments.map((segment) => {
                  if (segment.count === 0) return null;
                  const arcLength = (segment.count / total) * circumference;
                  const dashOffset = -accumulatedLength;
                  accumulatedLength += arcLength;

                  return (
                    <circle
                      key={segment.id}
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke={segment.strokeVar}
                      strokeWidth="16"
                      strokeDasharray={`${arcLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono type-h2 font-bold leading-none tabular-nums text-ink">
                {total.toLocaleString('en-US')}
              </span>
              <span className="mt-1 type-caption font-medium text-ink-secondary">
                Reviews
              </span>
            </div>
          </div>

          <ul className="flex w-full flex-1 flex-col gap-2.5">
            {segments.map((segment) => (
              <li
                key={segment.id}
                className="flex items-center justify-between gap-2 type-small"
              >
                <span className="flex min-w-0 items-center gap-2 text-ink">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-pill ${segment.dotClass}`}
                  />
                  <span className="truncate font-medium">
                    {segment.label} ({segment.count.toLocaleString('en-US')})
                  </span>
                </span>
                <span className="shrink-0 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                  {segment.percentage}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DashboardCard>

      {/* Review Workflow 4-Step Stepper */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <Info className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Review Workflow</h3>
        </div>

        <ol className="mt-4 flex flex-col">
          {REVIEW_WORKFLOW_STEPS.map((step, index) => {
            const {Icon, circleClass} = WORKFLOW_STEP_STYLES[step.key];
            const isLast = index === REVIEW_WORKFLOW_STEPS.length - 1;

            return (
              <li
                key={step.key}
                className={`relative flex items-start gap-3 ${isLast ? '' : 'pb-4'}`}
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-9 bottom-0 left-4.5 w-px bg-border"
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border ${circleClass}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </span>

                <div className="min-w-0 pt-0.5">
                  <p className="type-small font-semibold text-ink">
                    {step.title}
                  </p>
                  <p className="mt-0.5 type-caption leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </DashboardCard>
    </div>
  );
}
