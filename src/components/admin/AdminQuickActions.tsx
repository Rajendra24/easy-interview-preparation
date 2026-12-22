'use client';

import {
  BookOpen,
  CheckSquare,
  ChevronRight,
  FolderPlus,
  GitFork,
  Layers,
  Upload,
  Zap,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {AdminQuickAction} from '@/types/admin';

const QUICK_ACTION_STYLES: Record<
  AdminQuickAction['id'],
  {Icon: typeof FolderPlus; iconClass: string}
> = {
  'add-category': {
    Icon: FolderPlus,
    iconClass: 'text-brand',
  },
  'add-learning-path': {
    Icon: GitFork,
    iconClass: 'text-brand',
  },
  'add-subject': {
    Icon: Layers,
    iconClass: 'text-brand-secondary-text',
  },
  'add-lesson': {
    Icon: BookOpen,
    iconClass: 'text-brand-secondary-text',
  },
  'add-question': {
    Icon: CheckSquare,
    iconClass: 'text-info-text',
  },
  'import-content': {
    Icon: Upload,
    iconClass: 'text-info-text',
  },
};

interface AdminQuickActionsProps {
  actions: AdminQuickAction[];
  onActionSelect?: (action: AdminQuickAction) => void;
}

export function AdminQuickActions({
  actions,
  onActionSelect,
}: AdminQuickActionsProps) {
  return (
    <DashboardCard className="h-full">
      <div className="mb-4 flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex shrink-0 text-brand"
        >
          <Zap className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <h2 className="type-h4 text-ink">Quick Actions</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Create and manage your content quickly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const {Icon, iconClass} = QUICK_ACTION_STYLES[action.id];

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onActionSelect?.(action)}
              className="group flex min-h-control w-full items-center justify-between gap-2.5 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-3 text-left transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-brand-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer dark:bg-subtle/30 dark:hover:bg-brand-soft"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon
                  className={`h-icon-sm w-icon-sm shrink-0 ${iconClass}`}
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span className="truncate type-small font-semibold text-ink">
                  {action.label}
                </span>
              </span>

              <ChevronRight
                className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-brand"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </DashboardCard>
  );
}
