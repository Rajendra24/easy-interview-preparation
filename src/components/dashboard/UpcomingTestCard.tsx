'use client';

import {Calendar, ChevronRight, Clock} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {UpcomingTestItem} from '@/types/dashboard';

interface UpcomingTestCardProps {
  test: UpcomingTestItem;
  onStartTest: (test: UpcomingTestItem) => void;
}

export function UpcomingTestCard({test, onStartTest}: UpcomingTestCardProps) {
  return (
    <DashboardCard
      id="upcoming-test"
      title="Upcoming Test"
      icon={<Calendar className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        <button
          type="button"
          onClick={() => onStartTest(test)}
          aria-label="Open upcoming test details"
          className="inline-flex h-control w-control items-center justify-center rounded-control text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronRight className="h-icon-md w-icon-md" strokeWidth={2} aria-hidden="true" />
        </button>
      }
      className="scroll-mt-20"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="type-body font-semibold text-ink">{test.title}</h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 type-caption text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
              <span>{test.scheduledDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums">{test.durationMinutes} Min</span>
            </span>
            <span className="rounded-control bg-warning-soft px-2.5 py-0.5 font-semibold text-warning-text">
              {test.levelLabel}
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => onStartTest(test)}
          className="sm:shrink-0"
        >
          Start Test
        </Button>
      </div>
    </DashboardCard>
  );
}
