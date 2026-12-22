'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  FolderSearch,
  Home,
  X,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {Button} from '@/components/ui/Button';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  filterAndSortReviewQueue,
  isValidReviewCustomDateRange,
} from '@/data/adminReview';
import type {
  ReviewContentTypeFilter,
  ReviewDateRangeFilter,
  ReviewPriority,
  ReviewPriorityFilter,
  ReviewQueueRecord,
  ReviewSortField,
  ReviewStatusFilter,
} from '@/types/adminReview';
import {
  AdminReviewGuidelinesModal,
  AdminReviewStartReviewModal,
  AdminReviewSubmissionInfoModal,
} from './AdminReviewModals';
import {AdminReviewPagination} from './AdminReviewPagination';
import {AdminReviewSidePanels} from './AdminReviewSidePanels';
import {AdminReviewSummaryCards} from './AdminReviewSummaryCards';
import {AdminReviewTable} from './AdminReviewTable';
import {AdminReviewToolbar} from './AdminReviewToolbar';

interface AdminReviewViewProps {
  initialRecords: ReviewQueueRecord[];
}

export function AdminReviewView({initialRecords}: AdminReviewViewProps) {
  const {
    notify,
    reviewRecords,
    reviewQueueFilters,
    setReviewQueueFilters,
    resetReviewQueueFilters,
    startReview,
    changeReviewPriority,
  } = useAdminWorkspace();

  const records =
    initialRecords.length === 0 ? initialRecords : reviewRecords;

  const {
    searchQuery,
    contentType,
    reviewStatus,
    priority,
    dateRange,
    customStartDate,
    customEndDate,
    sortField,
    sortDirection,
    pageSize,
  } = reviewQueueFilters;

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);
  const [submissionInfoRecord, setSubmissionInfoRecord] =
    useState<ReviewQueueRecord | null>(null);
  const [pendingStartReviewRecord, setPendingStartReviewRecord] =
    useState<ReviewQueueRecord | null>(null);

  const customDateValidation = useMemo(
    () =>
      dateRange === 'custom'
        ? isValidReviewCustomDateRange(customStartDate, customEndDate)
        : {valid: true, error: null},
    [dateRange, customStartDate, customEndDate],
  );

  const filteredAndSortedRecords = useMemo(() => {
    if (!customDateValidation.valid) {
      return [];
    }
    return filterAndSortReviewQueue({
      records,
      searchQuery,
      contentType,
      reviewStatus,
      priority,
      dateRange,
      customStartDate,
      customEndDate,
      sortField,
      sortDirection,
    });
  }, [
    records,
    searchQuery,
    contentType,
    reviewStatus,
    priority,
    dateRange,
    customStartDate,
    customEndDate,
    customDateValidation.valid,
    sortField,
    sortDirection,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedRecords.length / pageSize),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedRecords = useMemo(
    () => filteredAndSortedRecords.slice(startIndex, startIndex + pageSize),
    [filteredAndSortedRecords, startIndex, pageSize],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    contentType !== 'all' ||
    reviewStatus !== 'all' ||
    priority !== 'all' ||
    dateRange !== 'all';

  function handleSearchChange(value: string) {
    setReviewQueueFilters((prev) => ({...prev, searchQuery: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleContentTypeChange(value: ReviewContentTypeFilter) {
    setReviewQueueFilters((prev) => ({...prev, contentType: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleReviewStatusChange(value: ReviewStatusFilter) {
    setReviewQueueFilters((prev) => ({...prev, reviewStatus: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handlePriorityChange(value: ReviewPriorityFilter) {
    setReviewQueueFilters((prev) => ({...prev, priority: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleDateRangeChange(value: ReviewDateRangeFilter) {
    setReviewQueueFilters((prev) => ({...prev, dateRange: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleCustomStartDateChange(value: string) {
    setReviewQueueFilters((prev) => ({...prev, customStartDate: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleCustomEndDateChange(value: string) {
    setReviewQueueFilters((prev) => ({...prev, customEndDate: value}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleClearFilters() {
    resetReviewQueueFilters();
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleSortChange(field: ReviewSortField) {
    setReviewQueueFilters((prev) => {
      if (prev.sortField === field) {
        return {
          ...prev,
          sortDirection: prev.sortDirection === 'asc' ? 'desc' : 'asc',
        };
      }
      return {
        ...prev,
        sortField: field,
        sortDirection: field === 'submittedAt' ? 'desc' : 'asc',
      };
    });
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleToggleRowSelection(contentId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(contentId)) {
        next.delete(contentId);
      } else {
        next.add(contentId);
      }
      return next;
    });
  }

  function handleToggleSelectAllVisible(
    visibleIds: string[],
    selectAll: boolean,
  ) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (selectAll) {
        visibleIds.forEach((id) => next.add(id));
      } else {
        visibleIds.forEach((id) => next.delete(id));
      }
      return next;
    });
  }

  function handleConfirmStartReview(record: ReviewQueueRecord) {
    const moved = startReview(record.contentId);
    setPendingStartReviewRecord(null);
    if (moved) {
      notify(
        `UI Demo Only: ${record.contentId} moved from Pending to In Review in local state.`,
      );
    }
  }

  function handleChangeRecordPriority(
    record: ReviewQueueRecord,
    nextPriority: ReviewPriority,
  ) {
    changeReviewPriority(record.contentId, nextPriority);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Heading Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-1.5 type-small"
          >
            <Home
              className="h-3.5 w-3.5 shrink-0 text-ink-muted"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <Link
              href="/admin/review"
              className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Review &amp; Publish
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink" aria-current="page">
              Review Queue
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Review Queue</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Review, approve and manage submitted learning content.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={() => setIsGuidelinesOpen(true)}
          leftIcon={
            <BookOpen
              className="h-icon-sm w-icon-sm text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
          className="self-start sm:self-auto"
        >
          Review Guidelines
        </Button>
      </div>

      {/* 5 Summary Statistics Cards */}
      <AdminReviewSummaryCards records={records} />

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Search/Filters, Table & Pagination */}
        <div className="flex flex-col gap-4 lg:col-span-8 xl:col-span-9">
          <AdminReviewToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            contentType={contentType}
            onContentTypeChange={handleContentTypeChange}
            reviewStatus={reviewStatus}
            onReviewStatusChange={handleReviewStatusChange}
            priority={priority}
            onPriorityChange={handlePriorityChange}
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
            customStartDate={customStartDate}
            customEndDate={customEndDate}
            onCustomStartDateChange={handleCustomStartDateChange}
            onCustomEndDateChange={handleCustomEndDateChange}
            customDateError={customDateValidation.error}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />

          {/* Selection Counter Bar */}
          {selectedIds.size > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-control border border-brand/25 bg-brand-soft px-4 py-2.5">
              <p className="type-small font-semibold text-brand tabular-nums">
                {selectedIds.size.toLocaleString('en-US')}{' '}
                {selectedIds.size === 1 ? 'review' : 'reviews'} selected
              </p>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setSelectedIds(new Set())}
                leftIcon={
                  <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                }
              >
                Clear Selection
              </Button>
            </div>
          )}

          {/* Table or Empty States */}
          {records.length === 0 ? (
            <EmptyStateCard
              variant="card"
              icon={
                <ClipboardCheck className="h-icon-md w-icon-md" strokeWidth={1.75} />
              }
              title="No Reviews Yet"
              description="Submitted learning content will appear here for review."
              actionLabel="Review Guidelines"
              onAction={() => setIsGuidelinesOpen(true)}
            />
          ) : filteredAndSortedRecords.length === 0 ? (
            <EmptyStateCard
              variant="card"
              icon={
                <FolderSearch
                  className="h-icon-md w-icon-md"
                  strokeWidth={1.75}
                />
              }
              title="No Reviews Found"
              description={
                customDateValidation.error ??
                'Try adjusting your search or filters.'
              }
              actionLabel="Clear Filters"
              onAction={handleClearFilters}
            />
          ) : (
            <>
              <AdminReviewTable
                records={paginatedRecords}
                selectedIds={selectedIds}
                onToggleRowSelection={handleToggleRowSelection}
                onToggleSelectAllVisible={handleToggleSelectAllVisible}
                sortField={sortField}
                sortDirection={sortDirection}
                onSortChange={handleSortChange}
                openMenuId={openMenuId}
                onOpenMenuChange={setOpenMenuId}
                onViewSubmissionInfo={setSubmissionInfoRecord}
                onRequestStartReview={setPendingStartReviewRecord}
                onChangePriority={handleChangeRecordPriority}
              />

              <AdminReviewPagination
                totalItems={filteredAndSortedRecords.length}
                currentPage={safeCurrentPage}
                pageSize={pageSize}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  setOpenMenuId(null);
                }}
                onPageSizeChange={(nextSize) => {
                  setReviewQueueFilters((prev) => ({
                    ...prev,
                    pageSize: nextSize,
                  }));
                  setCurrentPage(1);
                  setOpenMenuId(null);
                }}
              />
            </>
          )}
        </div>

        {/* Right Column: Review Overview Donut Chart & Review Workflow */}
        <aside
          aria-label="Review overview chart and workflow steps"
          className="lg:col-span-4 xl:col-span-3"
        >
          <AdminReviewSidePanels records={records} />
        </aside>
      </div>

      {/* Modals */}
      <AdminReviewGuidelinesModal
        isOpen={isGuidelinesOpen}
        onClose={() => setIsGuidelinesOpen(false)}
      />

      <AdminReviewStartReviewModal
        record={pendingStartReviewRecord}
        onConfirm={handleConfirmStartReview}
        onClose={() => setPendingStartReviewRecord(null)}
      />

      <AdminReviewSubmissionInfoModal
        record={submissionInfoRecord}
        onClose={() => setSubmissionInfoRecord(null)}
      />
    </div>
  );
}
