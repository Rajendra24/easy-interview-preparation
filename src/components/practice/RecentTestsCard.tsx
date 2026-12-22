'use client';

import {ArrowRight, ChevronRight, Clock} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {RecentAttemptedTestItem} from '@/types/practice';

interface RecentTestsCardProps {
  attempts: RecentAttemptedTestItem[];
  showAll: boolean;
  onToggleShowAll: () => void;
  onSelectAttempt: (attempt: RecentAttemptedTestItem) => void;
}

const BADGE_TONE_CLASSES: Record<RecentAttemptedTestItem['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
  brand: 'bg-brand-soft text-brand',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
};

export function RecentTestsCard({
  attempts,
  showAll,
  onToggleShowAll,
  onSelectAttempt,
}: RecentTestsCardProps) {
  const visibleAttempts = showAll ? attempts : attempts.slice(0, 3);

  return (
    <DashboardCard
      id="recent-attempted-tests"
      title="Recently Attempted Tests"
      icon={<Clock className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        attempts.length > 3 ? (
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>{showAll ? 'Show Less' : 'View All'}</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {attempts.length === 0 ? (
        <EmptyStateCard
          icon={<Clock className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No tests attempted yet"
          description="Your completed and in-progress test attempts with scores will appear here."
        />
      ) : (
      <ul className="divide-y divide-border">
        {visibleAttempts.map((item) => {
          const isHighScore = item.percentage !== null && item.percentage >= 75;
          const isMidScore =
            item.percentage !== null && item.percentage < 75;

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectAttempt(item)}
                className="flex min-h-control w-full flex-col gap-3 rounded-control py-3.5 text-left transition-colors duration-200 ease-out hover:bg-canvas/70 sm:flex-row sm:items-center sm:justify-between sm:px-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control font-mono type-caption font-bold ${BADGE_TONE_CLASSES[item.tone]}`}
                  >
                    {item.badgeText}
                  </span>
                  <div className="min-w-0">
                    <p className="type-small font-semibold text-ink truncate">
                      {item.title}
                    </p>
                    <p className="type-caption text-ink-muted">{item.attemptedAt}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pl-12 sm:justify-end sm:pl-0">
                  <span className="type-caption font-medium text-ink-secondary tabular-nums whitespace-nowrap">
                    {item.totalMarks} Marks
                  </span>

                  <span
                    className={[
                      'min-w-16 text-right font-mono type-small font-semibold tabular-nums whitespace-nowrap',
                      isHighScore
                        ? 'text-success-text'
                        : isMidScore
                          ? 'text-warning-text'
                          : 'text-ink-muted',
                    ].join(' ')}
                  >
                    {item.scoredMarks !== null
                      ? `${item.scoredMarks} / ${item.totalMarks}`
                      : '—'}
                  </span>

                  {item.percentage !== null ? (
                    <span
                      className={[
                        'inline-flex min-w-16 items-center justify-center rounded-control px-2.5 py-1 font-mono type-caption font-semibold tabular-nums whitespace-nowrap',
                        isHighScore
                          ? 'bg-success-bg text-success-text'
                          : 'bg-warning-bg text-warning-text',
                      ].join(' ')}
                    >
                      {item.percentage}%
                    </span>
                  ) : item.status === 'in-progress' ? (
                    <span className="inline-flex items-center justify-center rounded-control bg-info-bg px-2.5 py-1 type-caption font-semibold text-info-text whitespace-nowrap">
                      In Progress
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center rounded-control border border-border bg-canvas px-2.5 py-1 type-caption font-medium text-ink-muted whitespace-nowrap">
                      Not Started
                    </span>
                  )}

                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      )}
    </DashboardCard>
  );
}
