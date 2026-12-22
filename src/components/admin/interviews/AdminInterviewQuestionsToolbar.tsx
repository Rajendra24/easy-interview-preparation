'use client';

import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_INTERVIEW_CATEGORY_FILTER_OPTIONS,
  ADMIN_INTERVIEW_DIFFICULTY_FILTER_OPTIONS,
  ADMIN_INTERVIEW_STATUS_FILTER_OPTIONS,
} from '@/data/adminInterviewQuestions';
import type {
  InterviewQuestionDifficultyFilter,
  InterviewQuestionFilterState,
  InterviewQuestionStatusFilter,
  InterviewQuestionViewMode,
} from '@/types/adminInterviewQuestions';

interface SelectOption {
  value: string;
  label: string;
}

interface AdminInterviewQuestionsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filters: InterviewQuestionFilterState;
  learningPathOptions: SelectOption[];
  subjectOptions: SelectOption[];
  onCategoryChange: (categoryId: string) => void;
  onLearningPathChange: (learningPathId: string) => void;
  onSubjectChange: (subjectId: string) => void;
  onDifficultyChange: (difficulty: InterviewQuestionDifficultyFilter) => void;
  onStatusChange: (status: InterviewQuestionStatusFilter) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  viewMode: InterviewQuestionViewMode;
  onViewModeChange: (mode: InterviewQuestionViewMode) => void;
}

export function AdminInterviewQuestionsToolbar({
  searchQuery,
  onSearchChange,
  filters,
  learningPathOptions,
  subjectOptions,
  onCategoryChange,
  onLearningPathChange,
  onSubjectChange,
  onDifficultyChange,
  onStatusChange,
  onClearFilters,
  hasActiveFilters,
  viewMode,
  onViewModeChange,
}: AdminInterviewQuestionsToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Wide Search Bar + List/Grid View Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex w-full flex-1 items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="admin-interview-questions-search" className="sr-only">
            Search interview questions
          </label>
          <input
            id="admin-interview-questions-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder='Search interview questions (e.g. "React", "System Design", "Java")...'
            className="min-h-control w-full rounded-control border border-border bg-surface pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear interview question search"
              className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Toggle interview questions view mode"
          className="inline-flex shrink-0 items-center rounded-control border border-border bg-surface p-1 self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-pressed={viewMode === 'list'}
            className={[
              'inline-flex h-9 items-center gap-2 rounded-control px-3 type-caption font-semibold whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              viewMode === 'list'
                ? 'bg-brand text-brand-foreground shadow-header'
                : 'text-ink-secondary hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <List className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>List View</span>
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-pressed={viewMode === 'grid'}
            className={[
              'inline-flex h-9 items-center gap-2 rounded-control px-3 type-caption font-semibold whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              viewMode === 'grid'
                ? 'bg-brand text-brand-foreground shadow-header'
                : 'text-ink-secondary hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <LayoutGrid
              className="h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Grid View</span>
          </button>
        </div>
      </div>

      {/* Row 2: Five Cascading Filters + Clear Filters Button */}
      <div
        aria-label="Interview questions filters"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 xl:items-end"
      >
        {/* 1. Category */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-interviews-category-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Category
          </label>
          <SelectDropdown
            id="admin-interviews-category-filter"
            value={filters.categoryId}
            options={ADMIN_INTERVIEW_CATEGORY_FILTER_OPTIONS}
            onChange={onCategoryChange}
            ariaLabel="Filter interview questions by category"
            align="left"
            className="w-full"
            triggerClassName="bg-surface"
          />
        </div>

        {/* 2. Learning Path */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-interviews-learning-path-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Learning Path
          </label>
          <SelectDropdown
            id="admin-interviews-learning-path-filter"
            value={filters.learningPathId}
            options={learningPathOptions}
            onChange={onLearningPathChange}
            ariaLabel="Filter interview questions by learning path"
            align="left"
            className="w-full"
            triggerClassName="bg-surface"
          />
        </div>

        {/* 3. Subject */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-interviews-subject-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Subject
          </label>
          <SelectDropdown
            id="admin-interviews-subject-filter"
            value={filters.subjectId}
            options={subjectOptions}
            onChange={onSubjectChange}
            ariaLabel="Filter interview questions by subject"
            align="left"
            className="w-full"
            triggerClassName="bg-surface"
          />
        </div>

        {/* 4. Difficulty */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-interviews-difficulty-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Difficulty
          </label>
          <SelectDropdown
            id="admin-interviews-difficulty-filter"
            value={filters.difficulty}
            options={ADMIN_INTERVIEW_DIFFICULTY_FILTER_OPTIONS}
            onChange={onDifficultyChange}
            ariaLabel="Filter interview questions by difficulty"
            align="left"
            className="w-full"
            triggerClassName="bg-surface"
          />
        </div>

        {/* 5. Status */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-interviews-status-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Status
          </label>
          <SelectDropdown
            id="admin-interviews-status-filter"
            value={filters.status}
            options={ADMIN_INTERVIEW_STATUS_FILTER_OPTIONS}
            onChange={onStatusChange}
            ariaLabel="Filter interview questions by status"
            align="right"
            className="w-full"
            triggerClassName="bg-surface"
          />
        </div>

        {/* Clear Filters Button */}
        <div className="flex flex-col justify-end">
          <button
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className={[
              'inline-flex min-h-control w-full items-center justify-center gap-2 rounded-control border px-3 type-caption font-semibold whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              hasActiveFilters
                ? 'border-brand/30 bg-brand-soft/60 text-brand hover:bg-brand-soft cursor-pointer'
                : 'border-border bg-surface/60 text-ink-muted cursor-not-allowed opacity-70',
            ].join(' ')}
          >
            <RotateCcw
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}
