'use client';

import {
  BarChart3,
  BookOpen,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_QUESTION_CATEGORY_FILTER_OPTIONS,
  ADMIN_QUESTION_DIFFICULTY_FILTER_OPTIONS,
  ADMIN_QUESTION_STATUS_FILTER_OPTIONS,
  ADMIN_QUESTION_TYPE_FILTER_OPTIONS,
} from '@/data/adminPracticeQuestions';
import type {
  PracticeQuestionDifficultyFilter,
  PracticeQuestionFilterState,
  PracticeQuestionStatusFilter,
  PracticeQuestionTypeFilter,
  PracticeQuestionViewMode,
} from '@/types/adminPracticeQuestions';

interface SelectOption {
  value: string;
  label: string;
}

interface AdminPracticeQuestionsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filters: PracticeQuestionFilterState;
  learningPathOptions: SelectOption[];
  subjectOptions: SelectOption[];
  onCategoryChange: (categoryId: string) => void;
  onLearningPathChange: (learningPathId: string) => void;
  onSubjectChange: (subjectId: string) => void;
  onQuestionTypeChange: (type: PracticeQuestionTypeFilter) => void;
  onDifficultyChange: (difficulty: PracticeQuestionDifficultyFilter) => void;
  onStatusChange: (status: PracticeQuestionStatusFilter) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  viewMode: PracticeQuestionViewMode;
  onViewModeChange: (mode: PracticeQuestionViewMode) => void;
}

export function AdminPracticeQuestionsToolbar({
  searchQuery,
  onSearchChange,
  filters,
  learningPathOptions,
  subjectOptions,
  onCategoryChange,
  onLearningPathChange,
  onSubjectChange,
  onQuestionTypeChange,
  onDifficultyChange,
  onStatusChange,
  onClearFilters,
  hasActiveFilters,
  viewMode,
  onViewModeChange,
}: AdminPracticeQuestionsToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Wide Search Input + List/Grid View Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex w-full flex-1 items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="admin-practice-questions-search" className="sr-only">
            Search practice questions
          </label>
          <input
            id="admin-practice-questions-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder='Search questions (e.g. "JavaScript", "React", "Arrays")...'
            className="min-h-control w-full rounded-control border border-border bg-surface pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear question search"
              className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Toggle practice questions view mode"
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

      {/* Row 2: 6 Labeled Cascading Filters + Clear Filters Button */}
      <div
        aria-label="Practice questions filters"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 xl:items-end"
      >
        {/* 1. Category */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-category-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Category
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
            >
              <GraduationCap className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-category-filter"
              value={filters.categoryId}
              options={ADMIN_QUESTION_CATEGORY_FILTER_OPTIONS}
              onChange={onCategoryChange}
              ariaLabel="Filter questions by category"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* 2. Learning Path */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-learning-path-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Learning Path
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
            >
              <Layers className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-learning-path-filter"
              value={filters.learningPathId}
              options={learningPathOptions}
              onChange={onLearningPathChange}
              ariaLabel="Filter questions by learning path"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* 3. Subject */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-subject-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Subject
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-subject-filter"
              value={filters.subjectId}
              options={subjectOptions}
              onChange={onSubjectChange}
              ariaLabel="Filter questions by subject"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* 4. Question Type */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-type-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Question Type
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
            >
              <HelpCircle className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-type-filter"
              value={filters.questionType}
              options={ADMIN_QUESTION_TYPE_FILTER_OPTIONS}
              onChange={onQuestionTypeChange}
              ariaLabel="Filter questions by question type"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* 5. Difficulty */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-difficulty-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Difficulty
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand-secondary-text"
            >
              <BarChart3 className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-difficulty-filter"
              value={filters.difficulty}
              options={ADMIN_QUESTION_DIFFICULTY_FILTER_OPTIONS}
              onChange={onDifficultyChange}
              ariaLabel="Filter questions by difficulty"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* 6. Status */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="admin-questions-status-filter"
            className="type-caption font-semibold text-ink-secondary"
          >
            Status
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
            >
              <Tag className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id="admin-questions-status-filter"
              value={filters.status}
              options={ADMIN_QUESTION_STATUS_FILTER_OPTIONS}
              onChange={onStatusChange}
              ariaLabel="Filter questions by status"
              align="right"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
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
                ? 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle hover:text-brand cursor-pointer'
                : 'border-border bg-surface/60 text-ink-muted cursor-not-allowed opacity-70',
            ].join(' ')}
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}
