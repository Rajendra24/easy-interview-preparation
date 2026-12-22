'use client';

import {ArrowRight, Search, Target, X} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {PracticeTestItem} from '@/types/practice';
import {PracticeTestCard} from './PracticeTestCard';

interface PracticeTestListCardProps {
  tests: PracticeTestItem[];
  totalMatchingCount: number;
  showAll: boolean;
  searchQuery: string;
  emptyReason: 'no-subject-tests' | 'no-search-match' | 'no-filter-match';
  onSearchChange: (value: string) => void;
  onToggleShowAll: () => void;
  onTestAction: (test: PracticeTestItem) => void;
  onViewResult?: (test: PracticeTestItem) => void;
  onClearFilters: () => void;
  onOpenCustomTest?: () => void;
}

export function PracticeTestListCard({
  tests,
  totalMatchingCount,
  showAll,
  searchQuery,
  emptyReason,
  onSearchChange,
  onToggleShowAll,
  onTestAction,
  onViewResult,
  onClearFilters,
  onOpenCustomTest,
}: PracticeTestListCardProps) {
  const canExpand = totalMatchingCount > 6;

  return (
    <section
      id="practice-tests-list"
      aria-labelledby="available-tests-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet"
    >
      {/* Compact Header Row: Title + Dynamic Count + Inline Search */}
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <h2 id="available-tests-heading" className="type-h3 font-bold text-ink">
            Available Tests
          </h2>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-pill bg-brand-soft px-2 font-mono type-caption font-bold text-brand tabular-nums">
            {totalMatchingCount}
          </span>
        </div>

        <div className="relative w-full sm:w-64 lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search practice tests..."
            aria-label="Search practice tests"
            className="min-h-control w-full rounded-control border border-border bg-canvas pr-10 pl-10 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Test Items or Contextual Empty State */}
      {tests.length > 0 ? (
        <>
          <div className="mt-4 flex flex-col gap-3">
            {tests.map((test) => (
              <PracticeTestCard
                key={test.id}
                test={test}
                onAction={onTestAction}
                onViewResult={onViewResult}
              />
            ))}
          </div>

          {canExpand && (
            <div className="mt-4 flex justify-center border-t border-border/70 pt-3">
              <button
                type="button"
                onClick={onToggleShowAll}
                className="inline-flex min-h-control items-center gap-1.5 rounded-control px-4 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span>
                  {showAll
                    ? 'Show Fewer Tests'
                    : `View All ${totalMatchingCount} Tests`}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </>
      ) : emptyReason === 'no-search-match' || emptyReason === 'no-filter-match' ? (
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-6 text-center sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Target className="h-5 w-5" strokeWidth={1.85} />
          </span>
          <h3 className="mt-3 type-h4 font-semibold text-ink">
            {emptyReason === 'no-search-match'
              ? 'No tests found for your search.'
              : 'No tests match your selected filters.'}
          </h3>
          <p className="mt-1 type-caption text-ink-secondary">
            {emptyReason === 'no-search-match'
              ? 'Try another search keyword, clear your search, or create a Custom Test.'
              : 'Try resetting one or more filters, adjusting your search query, or creating a Custom Test.'}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onClearFilters}
            >
              Reset Filters
            </Button>
            {onOpenCustomTest && (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={onOpenCustomTest}
              >
                Custom Test
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-6 text-center sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Target className="h-5 w-5" strokeWidth={1.85} />
          </span>
          <h3 className="mt-3 type-h4 font-semibold text-ink">
            No practice tests are available for this selection.
          </h3>
          <p className="mt-1 type-caption text-ink-secondary">
            Switch to another Subject above, explore another Learning Path, or try building a Custom Test.
          </p>
          {onOpenCustomTest && (
            <div className="mt-4 flex justify-center">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={onOpenCustomTest}
              >
                Try Custom Test
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
