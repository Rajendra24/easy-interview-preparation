'use client';

import {ArrowRight, Clock} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {RecentActivityItem} from '@/types/profile';

interface RecentActivityCardProps {
  activities: RecentActivityItem[];
  totalMatchingCount: number;
  showAll: boolean;
  searchQuery: string;
  onToggleShowAll: () => void;
  onSelectActivity: (item: RecentActivityItem) => void;
  onClearSearch: () => void;
}

const NODE_TONE_CLASSES: Record<RecentActivityItem['tone'], string> = {
  success: 'bg-success',
  brand: 'bg-brand',
  info: 'bg-info',
  warning: 'bg-warning',
};

export function RecentActivityCard({
  activities,
  totalMatchingCount,
  showAll,
  searchQuery,
  onToggleShowAll,
  onSelectActivity,
  onClearSearch,
}: RecentActivityCardProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <DashboardCard
      title="Recent Activity"
      icon={<Clock className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        totalMatchingCount > 4 ? (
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
      {activities.length > 0 ? (
        <ol className="flex flex-col">
          {activities.map((item, index) => {
            const isLast = index === activities.length - 1;

            return (
              <li key={item.id} className="relative flex items-start gap-3">
                {/* Timeline Marker */}
                <div className="flex flex-col items-center pt-3">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-pill ${NODE_TONE_CLASSES[item.tone]}`}
                  />
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="mt-1 h-10 w-px bg-border"
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectActivity(item)}
                  className="flex min-h-control flex-1 items-center justify-between gap-3 rounded-control px-2 py-2 text-left transition-colors duration-200 ease-out hover:bg-canvas/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="min-w-0">
                    <p className="type-small font-semibold text-ink truncate">
                      {item.title}
                    </p>
                    <p className="mt-0.5 type-caption text-ink-muted">
                      {item.timestamp}
                    </p>
                  </div>

                  {item.scorePercent !== undefined && (
                    <span className="shrink-0 rounded-control bg-success-bg px-2.5 py-1 font-mono type-caption font-bold tabular-nums text-success-text">
                      {item.scorePercent}%
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      ) : hasSearch ? (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No recent activity matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for another keyword or clear your search query.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      ) : (
        <EmptyStateCard
          icon={<Clock className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No recent activity yet"
          description="Your completed lessons, practice tests, and revision milestones will appear here."
          actionLabel="Explore Learn Tracks"
          actionHref="/learn"
        />
      )}
    </DashboardCard>
  );
}
