'use client';

import Link from 'next/link';
import {ArrowRight, BookOpen, Play, PlayCircle} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {ContinueLearningModule, DashboardTone} from '@/types/dashboard';

const BADGE_CLASSES: Record<DashboardTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/25',
  accent: 'bg-warning-soft text-warning-text border-warning/30',
  secondary: 'bg-secondary-soft text-brand-secondary-text border-brand-secondary/30',
  info: 'bg-info-bg text-info-text border-info/25',
};

interface ContinueLearningCardProps {
  modules: ContinueLearningModule[];
  searchQuery: string;
  onClearSearch: () => void;
  viewAllHref?: string;
}

export function ContinueLearningCard({
  modules,
  searchQuery,
  onClearSearch,
  viewAllHref = '/learn',
}: ContinueLearningCardProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <DashboardCard
      id="continue-learning"
      title="Continue Learning"
      icon={<PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        modules.length > 0 ? (
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1 rounded-sm type-small font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : undefined
      }
      className="h-full scroll-mt-20"
    >
      {modules.length === 0 ? (
        hasSearch ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-card-compact border border-border bg-canvas/70 p-6 text-center">
            <p className="type-small font-semibold text-ink">
              No lessons match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 type-caption text-ink-secondary">
              Try searching for another topic or clear the search filter.
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-3 type-caption font-semibold text-brand hover:underline cursor-pointer"
            >
              Clear search filter
            </button>
          </div>
        ) : (
          <EmptyStateCard
            icon={<BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="Choose a topic to start learning."
            description="Open the Learn section for this subject to pick up right where you left off."
            actionLabel="Explore Learn"
            actionHref={viewAllHref}
          />
        )
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {modules.map((item) => (
            <li key={item.id} className="py-4 first:pt-1 last:pb-1">
              <Link
                href={item.href || '/learn'}
                aria-label={`Resume ${item.subjectTitle} — ${item.moduleSubtitle}`}
                className="group -mx-2 flex items-center justify-between gap-4 rounded-card-compact px-2 py-1 transition-colors duration-200 ease-out hover:bg-canvas/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border font-mono type-small font-bold ${BADGE_CLASSES[item.badgeTone]}`}
                  >
                    {item.badgeText}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate type-small font-semibold text-ink">
                      {item.subjectTitle}
                    </p>
                    <p className="truncate type-caption text-ink-secondary">
                      {item.moduleSubtitle}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex-1">
                        <ProgressBar
                          value={item.progressPercent}
                          tone="secondary"
                          showValue={false}
                        />
                      </div>
                      <span className="shrink-0 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                        {item.progressPercent}%
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-canvas text-brand transition-colors duration-200 ease-out group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground"
                >
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}
