'use client';

import {
  BookOpen,
  CheckSquare,
  Clock,
  Folder,
  GitFork,
  Layers,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {AdminActivityItem, AdminActivityKind} from '@/types/admin';

const ACTIVITY_STYLES: Record<
  AdminActivityKind,
  {Icon: typeof Folder; badgeClass: string}
> = {
  category: {
    Icon: Folder,
    badgeClass: 'bg-success-bg text-success-text',
  },
  'learning-path': {
    Icon: GitFork,
    badgeClass: 'bg-secondary-soft text-brand-secondary-text',
  },
  subject: {
    Icon: Layers,
    badgeClass: 'bg-brand-soft text-brand',
  },
  lesson: {
    Icon: BookOpen,
    badgeClass: 'bg-info-bg text-info-text',
  },
  import: {
    Icon: CheckSquare,
    badgeClass: 'bg-brand-soft text-brand',
  },
};

interface AdminRecentActivityCardProps {
  items: AdminActivityItem[];
  onActivitySelect?: (item: AdminActivityItem) => void;
  onViewAll?: () => void;
}

export function AdminRecentActivityCard({
  items,
  onActivitySelect,
  onViewAll,
}: AdminRecentActivityCardProps) {
  return (
    <DashboardCard className="h-full">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <Clock className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <h2 className="type-h4 text-ink">Recent Activity</h2>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Latest changes in your content.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="shrink-0 rounded-sm type-small font-semibold text-brand transition-colors duration-200 ease-out hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
        >
          View All
        </button>
      </div>

      <ul className="flex flex-col divide-y divide-border">
        {items.map((item) => {
          const {Icon, badgeClass} = ACTIVITY_STYLES[item.kind];

          return (
            <li key={item.id} className="py-1.5 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => onActivitySelect?.(item)}
                className="group flex min-h-control w-full items-center justify-between gap-3 rounded-control px-2 py-2 text-left transition-colors duration-200 ease-out hover:bg-canvas/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer dark:hover:bg-subtle/50"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill ${badgeClass}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <span className="truncate type-small font-medium text-ink transition-colors duration-200 ease-out group-hover:text-brand">
                    {item.title}
                  </span>
                </span>

                <span className="shrink-0 type-caption text-ink-muted tabular-nums">
                  {item.timeAgo}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}
