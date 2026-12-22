'use client';

import Link from 'next/link';
import {Calendar, CheckCircle2, ChevronRight, Clock} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {UpcomingTestItem} from '@/types/dashboard';

interface UpcomingTestCardProps {
  test: UpcomingTestItem | null;
  practiceHref?: string;
}

export function UpcomingTestCard({
  test,
  practiceHref = '/practice',
}: UpcomingTestCardProps) {
  if (!test) {
    return (
      <DashboardCard
        id="upcoming-test"
        title="Upcoming Test"
        icon={<Calendar className="h-icon-md w-icon-md" strokeWidth={1.75} />}
        className="scroll-mt-20"
      >
        <EmptyStateCard
          icon={<Calendar className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No tests are currently scheduled or recommended."
          description="Available and scheduled assessments for this subject will appear here."
          actionLabel="View Practice Tests"
          actionHref={practiceHref}
        />
      </DashboardCard>
    );
  }

  const isScheduled = test.isScheduled !== false;

  return (
    <Link
      href={test.href || practiceHref}
      aria-label={`Start ${test.title} (${test.durationMinutes} Min · ${test.levelLabel})`}
      className="group block scroll-mt-20 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      <DashboardCard
        id="upcoming-test"
        title="Upcoming Test"
        icon={<Calendar className="h-icon-md w-icon-md" strokeWidth={1.75} />}
        headerAction={
          <span
            aria-hidden="true"
            className="inline-flex h-control w-control items-center justify-center rounded-control text-brand transition-colors duration-200 ease-out group-hover:bg-subtle"
          >
            <ChevronRight
              className="h-icon-md w-icon-md transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
        }
        className="group-hover:border-brand/50"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h3 className="type-body font-semibold text-ink">{test.title}</h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 type-caption text-ink-secondary">
              {isScheduled ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                  <span>{test.scheduledDate}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-control bg-success-bg px-2 py-0.5 font-semibold text-success-text">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{test.scheduledDate || 'Available Now'}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                <span className="tabular-nums">{test.durationMinutes} Min</span>
              </span>
              <span className="rounded-control bg-warning-soft px-2.5 py-0.5 font-semibold text-warning-text">
                {test.levelLabel}
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex min-h-control items-center justify-center gap-label-gap rounded-control border border-transparent bg-brand px-btn-x type-small font-semibold text-brand-foreground shadow-header whitespace-nowrap shrink-0 transition-colors duration-200 ease-out group-hover:bg-brand-hover sm:shrink-0"
          >
            Start Test
          </span>
        </div>
      </DashboardCard>
    </Link>
  );
}
