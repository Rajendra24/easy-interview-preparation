'use client';

import {
  Activity,
  AlertCircle,
  Calendar,
  Filter,
  Layers,
  Search,
  X,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  IMPORT_HISTORY_CONTENT_TYPE_OPTIONS,
  IMPORT_HISTORY_DATE_RANGE_OPTIONS,
  IMPORT_HISTORY_STATUS_OPTIONS,
} from '@/data/adminImportHistory';
import type {
  ImportHistoryContentTypeFilter,
  ImportHistoryDateRangeFilter,
  ImportHistoryStatusFilter,
} from '@/types/adminImportHistory';

interface AdminImportHistoryToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  contentType: ImportHistoryContentTypeFilter;
  onContentTypeChange: (value: ImportHistoryContentTypeFilter) => void;
  status: ImportHistoryStatusFilter;
  onStatusChange: (value: ImportHistoryStatusFilter) => void;
  dateRange: ImportHistoryDateRangeFilter;
  onDateRangeChange: (value: ImportHistoryDateRangeFilter) => void;
  customStartDate: string;
  customEndDate: string;
  onCustomStartDateChange: (value: string) => void;
  onCustomEndDateChange: (value: string) => void;
  customDateError: string | null;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function AdminImportHistoryToolbar({
  searchQuery,
  onSearchChange,
  contentType,
  onContentTypeChange,
  status,
  onStatusChange,
  dateRange,
  onDateRangeChange,
  customStartDate,
  customEndDate,
  onCustomStartDateChange,
  onCustomEndDateChange,
  customDateError,
  hasActiveFilters,
  onClearFilters,
}: AdminImportHistoryToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-card">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
        {/* Search Input */}
        <div className="w-full xl:min-w-56 xl:flex-1">
          <label htmlFor="admin-import-history-search" className="sr-only">
            Search by file name or import ID
          </label>
          <div className="relative flex w-full items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="admin-import-history-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by file name or import ID..."
              className="min-h-control w-full rounded-control border border-border bg-canvas/70 pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear import history search"
                className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-control text-ink-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Filters + Clear Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 xl:flex xl:shrink-0 xl:items-end">
          {/* Content Type Filter */}
          <div className="flex flex-col gap-1 xl:w-44">
            <label
              htmlFor="admin-import-history-content-type"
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
              <SelectDropdown<ImportHistoryContentTypeFilter>
                id="admin-import-history-content-type"
                value={contentType}
                options={IMPORT_HISTORY_CONTENT_TYPE_OPTIONS}
                onChange={onContentTypeChange}
                ariaLabel="Filter import history by content type"
                align="left"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>

          {/* Import Status Filter */}
          <div className="flex flex-col gap-1 xl:w-40">
            <label
              htmlFor="admin-import-history-status"
              className="type-caption font-semibold text-ink-secondary"
            >
              Import Status
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
              >
                <Activity className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown<ImportHistoryStatusFilter>
                id="admin-import-history-status"
                value={status}
                options={IMPORT_HISTORY_STATUS_OPTIONS}
                onChange={onStatusChange}
                ariaLabel="Filter import history by status"
                align="left"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="flex flex-col gap-1 xl:w-36">
            <label
              htmlFor="admin-import-history-date-range"
              className="type-caption font-semibold text-ink-secondary"
            >
              Date Range
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown<ImportHistoryDateRangeFilter>
                id="admin-import-history-date-range"
                value={dateRange}
                options={IMPORT_HISTORY_DATE_RANGE_OPTIONS}
                onChange={onDateRangeChange}
                ariaLabel="Filter import history by date range"
                align="left"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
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
      </div>

      {/* Custom Date Range Pickers */}
      {dateRange === 'custom' && (
        <div className="flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="admin-import-history-custom-start"
              className="type-caption font-semibold text-ink-secondary"
            >
              Start Date
            </label>
            <input
              id="admin-import-history-custom-start"
              type="date"
              value={customStartDate}
              onChange={(event) => onCustomStartDateChange(event.target.value)}
              className="min-h-control rounded-control border border-border bg-canvas px-3 type-small text-ink transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="admin-import-history-custom-end"
              className="type-caption font-semibold text-ink-secondary"
            >
              End Date
            </label>
            <input
              id="admin-import-history-custom-end"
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
