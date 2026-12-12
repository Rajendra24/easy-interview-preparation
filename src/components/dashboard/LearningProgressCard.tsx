'use client';

import {BookOpen, CheckCircle2, ChevronRight, Circle, PlayCircle} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {LearningProgressSummary} from '@/types/dashboard';

interface LearningProgressCardProps {
  progress: LearningProgressSummary;
  onInspect: () => void;
}

export function LearningProgressCard({
  progress,
  onInspect,
}: LearningProgressCardProps) {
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

  return (
    <DashboardCard
      id="learning-progress"
      title="My Learning Progress"
      icon={<BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        <button
          type="button"
          onClick={onInspect}
          aria-label="Inspect full learning progress"
          className="inline-flex h-control w-control items-center justify-center rounded-control text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronRight className="h-icon-md w-icon-md" strokeWidth={2} aria-hidden="true" />
        </button>
      }
      className="h-full scroll-mt-20"
    >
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
        </div>
      </div>
    </DashboardCard>
  );
}
