'use client';

import {ChevronRight, Play, Star, Target, Zap} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {PracticeQuickActionItem} from '@/types/practice';

interface PracticeQuickActionsCardProps {
  actions: PracticeQuickActionItem[];
  onActionSelect: (action: PracticeQuickActionItem) => void;
}

const ACTION_ICONS: Record<PracticeQuickActionItem['id'], typeof Play> = {
  random: Play,
  'weak-areas': Target,
  interview: Star,
};

const ACTION_ICON_TONE: Record<PracticeQuickActionItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  warning: 'bg-warning-soft text-warning-text',
};

export function PracticeQuickActionsCard({
  actions,
  onActionSelect,
}: PracticeQuickActionsCardProps) {
  return (
    <DashboardCard
      title="Quick Actions"
      icon={<Zap className="h-icon-md w-icon-md text-warning-text" strokeWidth={1.75} />}
    >
      <div className="flex flex-col gap-3">
        {actions.map((action) => {
          const Icon = ACTION_ICONS[action.id];

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onActionSelect(action)}
              className="flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border border-border bg-canvas/60 p-3.5 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${ACTION_ICON_TONE[action.tone]}`}
                >
                  <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                </span>

                <div className="min-w-0">
                  <p className="type-small font-semibold text-ink">{action.title}</p>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    {action.subtitle}
                  </p>
                </div>
              </div>

              <ChevronRight
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </DashboardCard>
  );
}
