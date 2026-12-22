'use client';

import {PlayCircle} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {ContinueRevisionItem} from '@/types/revision';

interface ContinueRevisionCardProps {
  item: ContinueRevisionItem | null;
  onContinue: (item: ContinueRevisionItem) => void;
}

export function ContinueRevisionCard({
  item,
  onContinue,
}: ContinueRevisionCardProps) {
  return (
    <DashboardCard
      id="continue-revision"
      title="Continue Revision"
      icon={<PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      className="h-full"
    >
      {!item ? (
        <EmptyStateCard
          icon={<PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No revision session in progress"
          description="Start revising a topic to track your progress."
          actionLabel="Explore Learn Tracks"
          actionHref="/learn"
        />
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4 rounded-card-compact border border-border bg-canvas/50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-warning/30 bg-warning-soft font-mono type-small font-bold text-warning-text"
              >
                {item.badgeText}
              </span>

              <div className="min-w-0">
                <h3 className="type-small font-semibold text-ink">{item.title}</h3>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  {item.subtitle}
                </p>
              </div>
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={() => onContinue(item)}
              className="shrink-0"
            >
              Continue
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <ProgressBar
                value={item.progressPercent}
                label={`${item.title} completion`}
                tone="secondary"
                showValue={false}
              />
            </div>
            <span className="shrink-0 type-caption font-medium text-ink-secondary tabular-nums whitespace-nowrap">
              {item.completedTopics} of {item.totalTopics} topics
            </span>
          </div>
        </div>
      )}
    </DashboardCard>
  );
}
