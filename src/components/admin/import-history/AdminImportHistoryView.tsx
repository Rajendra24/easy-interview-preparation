'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {
  ChevronRight,
  FolderSearch,
  History,
  Home,
  Plus,
  X,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  filterAndSortImportHistory,
  isValidCustomDateRange,
} from '@/data/adminImportHistory';
import type {
  ImportHistoryContentTypeFilter,
  ImportHistoryDateRangeFilter,
  ImportHistoryRecord,
  ImportHistorySortDirection,
  ImportHistorySortField,
  ImportHistoryStatusFilter,
} from '@/types/adminImportHistory';
import {AdminImportHistoryDetailsModal} from './AdminImportHistoryDetailsModal';
import {AdminImportHistoryPagination} from './AdminImportHistoryPagination';
import {AdminImportHistorySidePanels} from './AdminImportHistorySidePanels';
import {AdminImportHistorySummaryCards} from './AdminImportHistorySummaryCards';
import {AdminImportHistoryTable} from './AdminImportHistoryTable';
import {AdminImportHistoryToolbar} from './AdminImportHistoryToolbar';

interface AdminImportHistoryViewProps {
  initialRecords: ImportHistoryRecord[];
}

export function AdminImportHistoryView({
  initialRecords,
}: AdminImportHistoryViewProps) {
  const {notify} = useAdminWorkspace();

  const [records] = useState<ImportHistoryRecord[]>(initialRecords);
  const [searchQuery, setSearchQuery] = useState('');
  const [contentType, setContentType] =
    useState<ImportHistoryContentTypeFilter>('all');
  const [status, setStatus] = useState<ImportHistoryStatusFilter>('all');
  const [dateRange, setDateRange] =
    useState<ImportHistoryDateRangeFilter>('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [sortField, setSortField] =
    useState<ImportHistorySortField>('startedAt');
  const [sortDirection, setSortDirection] =
    useState<ImportHistorySortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [detailModalState, setDetailModalState] = useState<{
    record: ImportHistoryRecord;
    tab: 'overview' | 'validation';
  } | null>(null);

  const customDateValidation = useMemo(
    () =>
      dateRange === 'custom'
        ? isValidCustomDateRange(customStartDate, customEndDate)
        : {valid: true, error: null},
    [dateRange, customStartDate, customEndDate],
  );

  const filteredAndSortedRecords = useMemo(() => {
    if (!customDateValidation.valid) {
      return [];
    }
    return filterAndSortImportHistory({
      records,
      searchQuery,
      contentType,
      status,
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
    status,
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
    status !== 'all' ||
    dateRange !== 'all';

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleContentTypeChange(value: ImportHistoryContentTypeFilter) {
    setContentType(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleStatusChange(value: ImportHistoryStatusFilter) {
    setStatus(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleDateRangeChange(value: ImportHistoryDateRangeFilter) {
    setDateRange(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleCustomStartDateChange(value: string) {
    setCustomStartDate(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleCustomEndDateChange(value: string) {
    setCustomEndDate(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleClearFilters() {
    setSearchQuery('');
    setContentType('all');
    setStatus('all');
    setDateRange('all');
    setCustomStartDate('');
    setCustomEndDate('');
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleSortChange(field: ImportHistorySortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'startedAt' ? 'desc' : 'asc');
    }
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleToggleRowSelection(recordId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(recordId)) {
        next.delete(recordId);
      } else {
        next.add(recordId);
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

  function handleViewDetails(
    record: ImportHistoryRecord,
    tab: 'overview' | 'validation' = 'overview',
  ) {
    setDetailModalState({record, tab});
  }

  function handleRetryDemo(record: ImportHistoryRecord) {
    notify(
      `UI Demo Only: Simulated retry requested for ${record.id} (${record.fileName}). No backend job was started.`,
    );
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
              href="/admin/import"
              className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Import Content
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink" aria-current="page">
              Import History
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Import History</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Track previous content imports, review results and troubleshoot
            issues.
          </p>
        </div>

        <ButtonLink
          href="/admin/import"
          variant="primary"
          size="md"
          leftIcon={<Plus className="h-icon-sm w-icon-sm" strokeWidth={2.2} aria-hidden="true" />}
          className="self-start sm:self-auto"
        >
          New Import
        </ButtonLink>
      </div>

      {/* 5 Summary Statistics Cards */}
      <AdminImportHistorySummaryCards records={records} />

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Search/Filters, Table & Pagination */}
        <div className="flex flex-col gap-4 lg:col-span-8 xl:col-span-9">
          <AdminImportHistoryToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            contentType={contentType}
            onContentTypeChange={handleContentTypeChange}
            status={status}
            onStatusChange={handleStatusChange}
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
                {selectedIds.size === 1 ? 'import' : 'imports'} selected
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
              icon={<History className="h-icon-md w-icon-md" strokeWidth={1.75} />}
              title="No Import History Yet"
              description="Your previous content imports will appear here."
              actionLabel="New Import"
              actionHref="/admin/import"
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
              title="No Imports Found"
              description={
                customDateValidation.error ??
                'Try adjusting your search or filters.'
              }
              actionLabel="Clear Filters"
              onAction={handleClearFilters}
            />
          ) : (
            <>
              <AdminImportHistoryTable
                records={paginatedRecords}
                selectedIds={selectedIds}
                onToggleRowSelection={handleToggleRowSelection}
                onToggleSelectAllVisible={handleToggleSelectAllVisible}
                sortField={sortField}
                sortDirection={sortDirection}
                onSortChange={handleSortChange}
                openMenuId={openMenuId}
                onOpenMenuChange={setOpenMenuId}
                onViewDetails={handleViewDetails}
                onRetryDemo={handleRetryDemo}
              />

              <AdminImportHistoryPagination
                totalItems={filteredAndSortedRecords.length}
                currentPage={safeCurrentPage}
                pageSize={pageSize}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  setOpenMenuId(null);
                }}
                onPageSizeChange={(nextSize) => {
                  setPageSize(nextSize);
                  setCurrentPage(1);
                  setOpenMenuId(null);
                }}
              />
            </>
          )}
        </div>

        {/* Right Column: Import Overview Donut Chart & Status Guide */}
        <aside
          aria-label="Import overview chart and status guide"
          className="lg:col-span-4 xl:col-span-3"
        >
          <AdminImportHistorySidePanels records={records} />
        </aside>
      </div>

      {/* Read-Only Import Details Modal */}
      <AdminImportHistoryDetailsModal
        record={detailModalState?.record ?? null}
        initialTab={detailModalState?.tab ?? 'overview'}
        onClose={() => setDetailModalState(null)}
      />
    </div>
  );
}
