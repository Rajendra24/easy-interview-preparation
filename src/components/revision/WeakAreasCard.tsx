'use client';

import {ArrowRight, Target} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {WeakAreaItem} from '@/types/revision';

interface WeakAreasCardProps {
  weakAreas: WeakAreaItem[];
  showAll: boolean;
  practiceHref?: string;
  onToggleShowAll: () => void;
  onReviseTopic: (item: WeakAreaItem) => void;
}

const BADGE_TONES: Record<WeakAreaItem['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  info: 'bg-info-bg text-info-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
};

export function WeakAreasCard({
  weakAreas,
  showAll,
  practiceHref = '/practice',
  onToggleShowAll,
  onReviseTopic,
}: WeakAreasCardProps) {
  const visibleAreas = showAll ? weakAreas : weakAreas.slice(0, 3);

  return (
    <DashboardCard
      id="weak-areas-list"
      title="Weak Areas to Focus"
      icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      className="h-full"
      headerAction={
        weakAreas.length > 0 ? (
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {visibleAreas.length === 0 ? (
        <EmptyStateCard
          icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No weak areas identified yet"
          description="No weak areas identified yet. Complete a Practice Test to discover topics that need more attention."
          actionLabel="Go to Practice Tests"
          actionHref={practiceHref}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {visibleAreas.map((item) => {
            const hasScore = item.scorePercent !== null;
            const scoreBadgeClass = !hasScore
              ? 'border border-border bg-surface text-ink-muted'
              : item.severity === 'critical'
                ? 'bg-error-bg text-error-text'
                : 'bg-warning-bg text-warning-text';

            return (
              <li
                key={item.id}
                className="flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/50 p-3.5 transition-colors duration-200 ease-out hover:border-brand/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control font-mono type-caption font-bold ${BADGE_TONES[item.tone]}`}
                  >
                    {item.badgeText}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="type-small font-semibold text-ink truncate">
                      {item.title}
                    </p>
                    <p className="mt-0.5 type-caption text-ink-secondary truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    aria-label={
                      hasScore
                        ? `Test performance ${item.scorePercent}%`
                        : 'Topic not yet assessed'
                    }
                    className={`inline-flex min-w-14 items-center justify-center rounded-control px-2.5 py-1 font-mono type-caption font-bold tabular-nums whitespace-nowrap ${scoreBadgeClass}`}
                  >
                    {hasScore ? `${item.scorePercent}%` : 'Not Assessed'}
                  </span>

                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onReviseTopic(item)}
                    className="min-w-24"
                  >
                    Revise
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}
