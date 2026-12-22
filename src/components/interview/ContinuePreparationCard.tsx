'use client';

import {ArrowRight, PlayCircle} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {ContinuePreparationItem} from '@/types/interview';

interface ContinuePreparationCardProps {
  item: ContinuePreparationItem | null;
  onResume: (item: ContinuePreparationItem) => void;
}

export function ContinuePreparationCard({
  item,
  onResume,
}: ContinuePreparationCardProps) {
  return (
    <DashboardCard
      id="continue-preparation"
      title="Continue Preparation"
      icon={<PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        item ? (
          <button
            type="button"
            onClick={() => onResume(item)}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>Resume</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {item ? (
        <div className="flex flex-col gap-4 rounded-card-compact border border-border bg-canvas/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5 sm:flex-1">
            <span
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-warning/30 bg-warning-soft font-mono type-small font-bold text-warning-text"
            >
              {item.badgeText}
            </span>
            <div className="min-w-0">
              <h3 className="type-small font-semibold text-ink truncate">
                {item.title}
              </h3>
              <p className="mt-0.5 type-caption text-ink-secondary truncate">
                {item.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:w-64 sm:shrink-0">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <ProgressBar
                value={item.progressPercent}
                label={`${item.title} progress`}
                tone="secondary"
                showValue={false}
              />
              <span className="type-caption text-ink-muted tabular-nums">
                {item.completedCount} of {item.totalCount} completed
              </span>
            </div>
            <span className="font-mono type-small font-bold tabular-nums text-ink shrink-0">
              {item.progressPercent}%
            </span>
          </div>
        </div>
      ) : (
        <EmptyStateCard
          icon={<PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No interview session in progress"
          description="Start your first interview preparation session."
        />
      )}
    </DashboardCard>
  );
}
