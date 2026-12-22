'use client';

import {LayoutGrid, List, Search, X} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_SUBJECT_CATEGORY_FILTER_OPTIONS,
  ADMIN_SUBJECT_STATUS_FILTER_OPTIONS,
} from '@/data/adminSubjects';
import type {SubjectStatusFilter, SubjectViewMode} from '@/types/adminSubjects';

interface AdminSubjectsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (categoryId: string) => void;
  learningPathFilter: string;
  learningPathOptions: Array<{value: string; label: string}>;
  onLearningPathFilterChange: (learningPathId: string) => void;
  statusFilter: SubjectStatusFilter;
  onStatusFilterChange: (status: SubjectStatusFilter) => void;
  viewMode: SubjectViewMode;
  onViewModeChange: (mode: SubjectViewMode) => void;
}

export function AdminSubjectsToolbar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  learningPathFilter,
  learningPathOptions,
  onLearningPathFilterChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
}: AdminSubjectsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      {/* Search Input */}
      <div className="relative flex w-full items-center xl:max-w-sm">
        <Search
          className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <label htmlFor="admin-subjects-search" className="sr-only">
          Search subjects
        </label>
        <input
          id="admin-subjects-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search subjects (e.g. Mathematics, JavaScript)..."
          className="min-h-control w-full rounded-control border border-border bg-surface pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear subject search"
            className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Category, Dependent Learning Path, Status Filters + View Mode Toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <SelectDropdown
          id="admin-subjects-category-filter"
          value={categoryFilter}
          options={ADMIN_SUBJECT_CATEGORY_FILTER_OPTIONS}
          onChange={onCategoryFilterChange}
          ariaLabel="Filter subjects by category"
          align="left"
          className="min-w-40 flex-1 sm:flex-none"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-subjects-learning-path-filter"
          value={learningPathFilter}
          options={learningPathOptions}
          onChange={onLearningPathFilterChange}
          ariaLabel="Filter subjects by learning path"
          align="left"
          className="min-w-44 flex-1 sm:flex-none"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-subjects-status-filter"
          value={statusFilter}
          options={ADMIN_SUBJECT_STATUS_FILTER_OPTIONS}
          onChange={onStatusFilterChange}
          ariaLabel="Filter subjects by status"
          align="right"
          className="min-w-36 flex-1 sm:flex-none"
          triggerClassName="bg-surface"
        />

        <div
          role="group"
          aria-label="Toggle subjects view mode"
          className="inline-flex items-center rounded-control border border-border bg-surface p-1"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-pressed={viewMode === 'list'}
            aria-label="List view"
            title="List view"
            className={[
              'inline-flex h-9 w-9 items-center justify-center rounded-control transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              viewMode === 'list'
                ? 'bg-brand-soft text-brand'
                : 'text-ink-secondary hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <List
              className="h-icon-sm w-icon-sm"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-pressed={viewMode === 'grid'}
            aria-label="Grid view"
            title="Grid view"
            className={[
              'inline-flex h-9 w-9 items-center justify-center rounded-control transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              viewMode === 'grid'
                ? 'bg-brand-soft text-brand'
                : 'text-ink-secondary hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <LayoutGrid
              className="h-icon-sm w-icon-sm"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
