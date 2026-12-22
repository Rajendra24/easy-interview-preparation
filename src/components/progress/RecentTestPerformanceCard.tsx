'use client';

import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {RecentTestPerformanceItem} from '@/types/progress';

interface RecentTestPerformanceCardProps {
  tests: RecentTestPerformanceItem[];
  showAll: boolean;
  practiceHref?: string;
  onToggleShowAll: () => void;
  onSelectTest: (test: RecentTestPerformanceItem) => void;
}

export function RecentTestPerformanceCard({
  tests,
  showAll,
  practiceHref = '/practice',
  onToggleShowAll,
  onSelectTest,
}: RecentTestPerformanceCardProps) {
  const visibleTests = showAll ? tests : tests.slice(0, 3);

  return (
    <DashboardCard
      id="recent-test-performance"
      title="Recent Test Performance"
      icon={<ClipboardList className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        tests.length > 0 ? (
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>View All Tests</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {visibleTests.length === 0 ? (
        <EmptyStateCard
          icon={<ClipboardList className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No recent tests yet"
          description="Your recent tests will appear here."
          actionLabel="Take a Practice Test"
          actionHref={practiceHref}
        />
      ) : (
        <ul className="divide-y divide-border">
          {visibleTests.map((test) => {
            const isHigh = test.scorePercent >= 75;
            return (
              <li key={test.id}>
                <button
                  type="button"
                  onClick={() => onSelectTest(test)}
                  className="flex min-h-control w-full items-center justify-between gap-3 rounded-control py-3.5 text-left transition-colors duration-200 ease-out hover:bg-canvas/70 sm:px-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <CheckCircle2
                      className="h-icon-md w-icon-md shrink-0 text-success-text"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="type-small font-semibold text-ink truncate">
                        {test.title}
                      </p>
                      <p className="mt-0.5 type-caption text-ink-muted">
                        {test.dateLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={[
                        'inline-flex min-w-14 items-center justify-center rounded-control px-2.5 py-1 font-mono type-caption font-bold tabular-nums',
                        isHigh
                          ? 'bg-success-bg text-success-text'
                          : 'bg-warning-bg text-warning-text',
                      ].join(' ')}
                    >
                      {test.scorePercent}%
                    </span>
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
