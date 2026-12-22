'use client';

import {LayoutGrid, List, RotateCcw, Search, X} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_LESSON_CATEGORY_FILTER_OPTIONS,
  ADMIN_LESSON_STATUS_FILTER_OPTIONS,
} from '@/data/adminLessons';
import type {
  LessonHierarchyFilterState,
  LessonStatusFilter,
  LessonViewMode,
} from '@/types/adminLessons';

interface SelectOption {
  value: string;
  label: string;
}

interface AdminLessonsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filters: LessonHierarchyFilterState;
  subcategoryOptions: SelectOption[];
  learningPathOptions: SelectOption[];
  subjectOptions: SelectOption[];
  sectionOptions: SelectOption[];
  topicOptions: SelectOption[];
  onCategoryChange: (categoryId: string) => void;
  onSubcategoryChange: (subcategoryId: string) => void;
  onLearningPathChange: (learningPathId: string) => void;
  onSubjectChange: (subjectId: string) => void;
  onSectionChange: (sectionId: string) => void;
  onTopicChange: (topicId: string) => void;
  onStatusChange: (status: LessonStatusFilter) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  viewMode: LessonViewMode;
  onViewModeChange: (mode: LessonViewMode) => void;
}

export function AdminLessonsToolbar({
  searchQuery,
  onSearchChange,
  filters,
  subcategoryOptions,
  learningPathOptions,
  subjectOptions,
  sectionOptions,
  topicOptions,
  onCategoryChange,
  onSubcategoryChange,
  onLearningPathChange,
  onSubjectChange,
  onSectionChange,
  onTopicChange,
  onStatusChange,
  onResetFilters,
  hasActiveFilters,
  viewMode,
  onViewModeChange,
}: AdminLessonsToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Row 1: Search Input + View Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex w-full items-center sm:max-w-lg">
          <Search
            className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="admin-lessons-search" className="sr-only">
            Search lessons
          </label>
          <input
            id="admin-lessons-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder='Search lessons (e.g. "Arrays", "React Hooks")...'
            className="min-h-control w-full rounded-control border border-border bg-surface pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear lesson search"
              className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}

          <div
            role="group"
            aria-label="Toggle lessons view mode"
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

      {/* Row 2: 7 Cascading Hierarchy + Status Filters */}
      <div
        aria-label="Lesson hierarchy and status filters"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        <SelectDropdown
          id="admin-lessons-category-filter"
          value={filters.categoryId}
          options={ADMIN_LESSON_CATEGORY_FILTER_OPTIONS}
          onChange={onCategoryChange}
          ariaLabel="Filter lessons by category"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-subcategory-filter"
          value={filters.subcategoryId}
          options={subcategoryOptions}
          onChange={onSubcategoryChange}
          ariaLabel="Filter lessons by subcategory"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-learning-path-filter"
          value={filters.learningPathId}
          options={learningPathOptions}
          onChange={onLearningPathChange}
          ariaLabel="Filter lessons by learning path"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-subject-filter"
          value={filters.subjectId}
          options={subjectOptions}
          onChange={onSubjectChange}
          ariaLabel="Filter lessons by subject"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-section-filter"
          value={filters.sectionId}
          options={sectionOptions}
          onChange={onSectionChange}
          ariaLabel="Filter lessons by section"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-topic-filter"
          value={filters.topicId}
          options={topicOptions}
          onChange={onTopicChange}
          ariaLabel="Filter lessons by topic"
          align="left"
          className="w-full"
          triggerClassName="bg-surface"
        />

        <SelectDropdown
          id="admin-lessons-status-filter"
          value={filters.status}
          options={ADMIN_LESSON_STATUS_FILTER_OPTIONS}
          onChange={onStatusChange}
          ariaLabel="Filter lessons by status"
          align="right"
          className="w-full"
          triggerClassName="bg-surface"
        />
      </div>
    </div>
  );
}
