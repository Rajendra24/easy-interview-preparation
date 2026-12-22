'use client';

import Link from 'next/link';
import {BookOpen, CheckCircle2, ChevronRight, Circle, PlayCircle} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {LearningProgressSummary} from '@/types/dashboard';

interface LearningProgressCardProps {
  progress: LearningProgressSummary;
  href?: string;
  hasProgress?: boolean;
}

export function LearningProgressCard({
  progress,
  href = '/progress',
  hasProgress = true,
}: LearningProgressCardProps) {
  const totalCount =
    progress.completedCount + progress.inProgressCount + progress.notStartedCount;
  const rows = [
    {
      label: 'Completed',
      count: progress.completedCount,
      icon: CheckCircle2,
      iconClass: 'text-success',
    },
    {
      label: 'In Progress',
      count: progress.inProgressCount,
      icon: PlayCircle,
      iconClass: 'text-brand',
    },
    {
      label: 'Not Started',
      count: progress.notStartedCount,
      icon: Circle,
      iconClass: 'text-ink-muted',
    },
  ];

  const cardBody = (
    <DashboardCard
      id="learning-progress"
      title="My Learning Progress"
      icon={<BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />}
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
      className="h-full group-hover:border-brand/50"
    >
      {!hasProgress || totalCount === 0 ? (
        <EmptyStateCard
          icon={<BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Start learning to track your progress."
          description="Progress updates as you complete lessons and topics for this subject."
        />
      ) : (
        <div className="flex flex-1 flex-col items-center gap-6 sm:flex-row">
          <CircularProgress value={progress.overallPercent} subtitle="Overall Progress" />

          <div className="flex w-full flex-1 flex-col gap-3">
            {rows.map(({label, count, icon: Icon, iconClass}) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 border-b border-border/60 pb-2 last:border-b-0 last:pb-0"
              >
                <span className="inline-flex items-center gap-2 type-small text-ink-secondary">
                  <Icon className={`h-4 w-4 shrink-0 ${iconClass}`} strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </span>
                <span className="font-mono type-small font-bold tabular-nums text-ink">
                  {count}
                </span>
              </div>
            ))}
            {progress.unitLabel && (
              <p className="pt-0.5 text-right type-caption text-ink-muted">
                {totalCount} {progress.unitLabel}
              </p>
            )}
          </div>
        </div>
      )}
    </DashboardCard>
  );

  return (
    <Link
      href={href}
      aria-label="My Learning Progress — view full progress and performance"
      className="group block h-full scroll-mt-20 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      {cardBody}
    </Link>
  );
}
