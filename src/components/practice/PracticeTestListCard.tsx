'use client';

import {ArrowRight, Target} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {PracticeTestItem} from '@/types/practice';
import {PracticeTestCard} from './PracticeTestCard';

interface PracticeTestListCardProps {
  title: string;
  tests: PracticeTestItem[];
  totalMatchingCount: number;
  showAll: boolean;
  searchQuery: string;
  onToggleShowAll: () => void;
  onTestAction: (test: PracticeTestItem) => void;
  onViewResult?: (test: PracticeTestItem) => void;
  onClearSearch: () => void;
}

export function PracticeTestListCard({
  title,
  tests,
  totalMatchingCount,
  showAll,
  searchQuery,
  onToggleShowAll,
  onTestAction,
  onViewResult,
  onClearSearch,
}: PracticeTestListCardProps) {
  const canExpand = totalMatchingCount > 4;

  return (
    <DashboardCard
      id="practice-tests-list"
      title={title}
      icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        canExpand ? (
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
      {tests.length > 0 ? (
        <div className="flex flex-col gap-3">
          {tests.map((test) => (
            <PracticeTestCard
              key={test.id}
              test={test}
              onAction={onTestAction}
              onViewResult={onViewResult}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No practice tests matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for Basics, Functions, Arrays, Async, DOM, or Interview.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      )}
    </DashboardCard>
  );
}
