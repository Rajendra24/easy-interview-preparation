'use client';

import {useId, useMemo, useState} from 'react';
import {AlertCircle, Search, X} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_SUBJECT_ASSIGNABLE_LEARNING_PATHS,
  ADMIN_SUBJECT_CATEGORY_FILTER_OPTIONS,
} from '@/data/adminSubjects';
import type {AdminCategoryTone} from '@/types/adminCategories';

interface AdminLearningPathMultiSelectProps {
  selectedIds: string[];
  onChange: (nextIds: string[]) => void;
  error?: string;
}

const CATEGORY_BADGE_TONE_CLASSES: Record<AdminCategoryTone, string> = {
  brand: 'border-brand/20 bg-brand-soft text-brand',
  success: 'border-success/20 bg-success-bg text-success-text',
  secondary: 'border-secondary/20 bg-secondary-soft text-secondary',
  warning: 'border-warning/25 bg-warning-soft text-warning-text',
};

export function AdminLearningPathMultiSelect({
  selectedIds,
  onChange,
  error,
}: AdminLearningPathMultiSelectProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const searchInputId = useId();
  const categoryFilterId = useId();
  const errorId = useId();

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const filteredPaths = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return ADMIN_SUBJECT_ASSIGNABLE_LEARNING_PATHS.filter((path) => {
      if (categoryFilter !== 'all' && path.categoryId !== categoryFilter) {
        return false;
      }

      if (normalizedSearch) {
        const matchesName = path.name.toLowerCase().includes(normalizedSearch);
        const matchesCategory = path.categoryName
          .toLowerCase()
          .includes(normalizedSearch);
        const matchesSubcategory = path.subcategoryName
          .toLowerCase()
          .includes(normalizedSearch);

        if (!matchesName && !matchesCategory && !matchesSubcategory) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, categoryFilter]);

  function handleTogglePath(pathId: string) {
    if (selectedSet.has(pathId)) {
      onChange(selectedIds.filter((id) => id !== pathId));
      return;
    }
    onChange([...selectedIds, pathId]);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setCategoryFilter('all');
  }

  const hasActiveFilters =
    searchQuery.trim().length > 0 || categoryFilter !== 'all';
  const totalSelectedCount = selectedSet.size;

  return (
    <fieldset className="flex flex-col" aria-describedby={error ? errorId : undefined}>
      <legend className="inline-flex items-center gap-1 type-small font-semibold text-ink">
        <span>Assign to Learning Paths</span>
        <span className="text-error" aria-hidden="true">
          *
        </span>
      </legend>

      <p className="mt-1 mb-3 type-caption text-ink-secondary">
        Select one or more learning paths where this subject will be available.
      </p>

      <div
        className={[
          'rounded-card-compact border bg-surface p-3.5 transition-colors duration-200 ease-out sm:p-4',
          error ? 'border-error' : 'border-border',
        ].join(' ')}
      >
        {/* Filter Bar: Search + Filter by Category */}
        <div className="grid grid-cols-1 gap-3 border-b border-border pb-3.5 sm:grid-cols-12 sm:items-end">
          <div className="flex flex-col sm:col-span-7">
            <label htmlFor={searchInputId} className="sr-only">
              Search learning paths
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 inline-flex shrink-0 text-ink-muted"
              >
                <Search className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
              </span>
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search learning paths..."
                className="w-full min-h-control rounded-control border border-border bg-subtle/40 py-2 pr-9 pl-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear learning path search"
                  className="absolute right-2.5 inline-flex h-6 w-6 items-center justify-center rounded-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:col-span-5">
            <label
              htmlFor={categoryFilterId}
              className="mb-1 type-caption font-medium text-ink-secondary"
            >
              Filter by Category
            </label>
            <SelectDropdown
              id={categoryFilterId}
              value={categoryFilter}
              options={ADMIN_SUBJECT_CATEGORY_FILTER_OPTIONS}
              onChange={setCategoryFilter}
              ariaLabel="Filter by Category"
              align="left"
              className="w-full"
              triggerClassName="bg-surface"
            />
          </div>
        </div>

        {/* Scrollable Learning Path Checkbox List */}
        {filteredPaths.length > 0 ? (
          <div
            role="group"
            aria-label="Available learning paths"
            className="mt-2 max-h-64 overflow-y-auto pr-1"
          >
            <ul className="flex flex-col divide-y divide-border/60">
              {filteredPaths.map((path) => {
                const isSelected = selectedSet.has(path.id);
                const badgeClass = CATEGORY_BADGE_TONE_CLASSES[path.categoryTone];

                return (
                  <li key={path.id}>
                    <label
                      className={[
                        'flex min-h-control cursor-pointer flex-wrap items-center gap-x-3 gap-y-1.5 rounded-control px-2.5 py-2.5 transition-colors duration-150 ease-out select-none',
                        isSelected
                          ? 'bg-brand-soft/45'
                          : 'hover:bg-subtle/70',
                      ].join(' ')}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleTogglePath(path.id)}
                        className="h-4 w-4 shrink-0 rounded border-border accent-brand cursor-pointer"
                      />

                      <span className="type-small font-medium text-ink">
                        {path.name}
                      </span>

                      <span
                        className={`inline-flex items-center rounded-pill border px-2.5 py-0.5 type-caption font-medium ${badgeClass}`}
                      >
                        {path.categoryName} &gt; {path.subcategoryName}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <p className="type-small font-medium text-ink">
              No learning paths match your current filter.
            </p>
            <p className="type-caption text-ink-muted">
              Try a different search keyword or category filter. Existing selections remain preserved.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-1 rounded-control px-3 py-1.5 type-caption font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Live Selection Summary & Validation Error */}
      <div className="mt-hint-gap flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          {error ? (
            <p
              id={errorId}
              role="alert"
              className="inline-flex items-center gap-1.5 type-caption text-error-text"
            >
              <AlertCircle
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{error}</span>
            </p>
          ) : (
            <p className="type-caption text-ink-secondary">
              <span className="font-semibold tabular-nums text-ink">
                {totalSelectedCount}
              </span>{' '}
              {totalSelectedCount === 1
                ? 'learning path selected'
                : 'learning paths selected'}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {error && (
            <span className="type-caption tabular-nums text-ink-muted">
              {totalSelectedCount}{' '}
              {totalSelectedCount === 1
                ? 'learning path selected'
                : 'learning paths selected'}
            </span>
          )}

          {totalSelectedCount > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="rounded-sm type-caption font-medium text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>
    </fieldset>
  );
}
