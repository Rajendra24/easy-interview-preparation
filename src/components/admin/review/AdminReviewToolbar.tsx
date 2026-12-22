'use client';

import {
  Activity,
  AlertCircle,
  Calendar,
  Filter,
  Flag,
  Layers,
  Search,
  X,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  REVIEW_CONTENT_TYPE_FILTER_OPTIONS,
  REVIEW_DATE_RANGE_OPTIONS,
  REVIEW_PRIORITY_FILTER_OPTIONS,
  REVIEW_STATUS_FILTER_OPTIONS,
} from '@/data/adminReview';
import type {
  ReviewContentTypeFilter,
  ReviewDateRangeFilter,
  ReviewPriorityFilter,
  ReviewStatusFilter,
} from '@/types/adminReview';

interface AdminReviewToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  contentType: ReviewContentTypeFilter;
  onContentTypeChange: (value: ReviewContentTypeFilter) => void;
  reviewStatus: ReviewStatusFilter;
  onReviewStatusChange: (value: ReviewStatusFilter) => void;
  priority: ReviewPriorityFilter;
  onPriorityChange: (value: ReviewPriorityFilter) => void;
  dateRange: ReviewDateRangeFilter;
  onDateRangeChange: (value: ReviewDateRangeFilter) => void;
  customStartDate: string;
  customEndDate: string;
  onCustomStartDateChange: (value: string) => void;
  onCustomEndDateChange: (value: string) => void;
  customDateError: string | null;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function AdminReviewToolbar({
  searchQuery,
  onSearchChange,
  contentType,
  onContentTypeChange,
  reviewStatus,
  onReviewStatusChange,
  priority,
  onPriorityChange,
  dateRange,
  onDateRangeChange,
  customStartDate,
  customEndDate,
  onCustomStartDateChange,
  onCustomEndDateChange,
  customDateError,
  hasActiveFilters,
  onClearFilters,
}: AdminReviewToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-card">
      {/* Search Row */}
      <div className="w-full">
        <label htmlFor="admin-review-queue-search" className="sr-only">
          Search by title, content ID or submitted by
        </label>
        <div className="relative flex w-full items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            id="admin-review-queue-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by title, content ID or submitted by..."
            className="min-h-control w-full rounded-control border border-border bg-canvas/70 pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear review queue search"
              className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:flex xl:items-end">
        {/* Content Type */}
        <div className="flex flex-col gap-1 xl:min-w-0 xl:flex-1">
          <label
            htmlFor="admin-review-content-type"
            className="type-caption font-semibold text-ink-secondary"
          >
            Content Type
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
            >
              <Layers className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <SelectDropdown<ReviewContentTypeFilter>
              id="admin-review-content-type"
              value={contentType}
              options={REVIEW_CONTENT_TYPE_FILTER_OPTIONS}
              onChange={onContentTypeChange}
              ariaLabel="Filter review queue by content type"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* Review Status */}
        <div className="flex flex-col gap-1 xl:min-w-0 xl:flex-1">
          <label
            htmlFor="admin-review-status"
            className="type-caption font-semibold text-ink-secondary"
          >
            Review Status
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
            >
              <Activity className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <SelectDropdown<ReviewStatusFilter>
              id="admin-review-status"
              value={reviewStatus}
              options={REVIEW_STATUS_FILTER_OPTIONS}
              onChange={onReviewStatusChange}
              ariaLabel="Filter review queue by status"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* Priority */}
        <div className="flex flex-col gap-1 xl:min-w-0 xl:flex-1">
          <label
            htmlFor="admin-review-priority"
            className="type-caption font-semibold text-ink-secondary"
          >
            Priority
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
            >
              <Flag className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <SelectDropdown<ReviewPriorityFilter>
              id="admin-review-priority"
              value={priority}
              options={REVIEW_PRIORITY_FILTER_OPTIONS}
              onChange={onPriorityChange}
              ariaLabel="Filter review queue by priority"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* Submitted Date */}
        <div className="flex flex-col gap-1 xl:min-w-0 xl:flex-1">
          <label
            htmlFor="admin-review-submitted-date"
            className="type-caption font-semibold text-ink-secondary"
          >
            Submitted Date
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <SelectDropdown<ReviewDateRangeFilter>
              id="admin-review-submitted-date"
              value={dateRange}
              options={REVIEW_DATE_RANGE_OPTIONS}
              onChange={onDateRangeChange}
              ariaLabel="Filter review queue by submitted date"
              align="left"
              className="w-full"
              triggerClassName="bg-surface pl-9"
            />
          </div>
        </div>

        {/* Clear Filters */}
        <div className="flex items-end sm:col-span-2 lg:col-span-4 xl:col-span-1 xl:shrink-0">
          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={onClearFilters}
            className="inline-flex min-h-control w-full shrink-0 items-center justify-center gap-1.5 rounded-control border border-border bg-surface px-3.5 type-small font-semibold whitespace-nowrap text-brand transition-colors duration-150 ease-out hover:border-brand/40 hover:bg-brand-soft disabled:cursor-not-allowed disabled:text-ink-muted disabled:opacity-60 disabled:hover:border-border disabled:hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer xl:w-auto"
          >
            <Filter className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>

      {/* Custom Date Range Pickers */}
      {dateRange === 'custom' && (
        <div className="flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="admin-review-custom-start"
              className="type-caption font-semibold text-ink-secondary"
            >
              Start Date
            </label>
            <input
              id="admin-review-custom-start"
              type="date"
              value={customStartDate}
              onChange={(event) => onCustomStartDateChange(event.target.value)}
              className="min-h-control rounded-control border border-border bg-canvas px-3 type-small text-ink transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="admin-review-custom-end"
              className="type-caption font-semibold text-ink-secondary"
            >
              End Date
            </label>
            <input
              id="admin-review-custom-end"
              type="date"
              value={customEndDate}
              onChange={(event) => onCustomEndDateChange(event.target.value)}
              className="min-h-control rounded-control border border-border bg-canvas px-3 type-small text-ink transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
          </div>

          {customDateError && (
            <p
              role="alert"
              className="inline-flex items-center gap-1.5 pb-2 type-caption font-medium text-error-text"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{customDateError}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
