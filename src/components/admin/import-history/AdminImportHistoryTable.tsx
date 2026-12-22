'use client';

import {useEffect, useRef} from 'react';
import {ArrowDown, ArrowUp, ArrowUpDown} from 'lucide-react';
import {
  formatImportHistoryFileSize,
  formatImportHistoryTimestamp,
} from '@/data/adminImportHistory';
import type {
  ImportHistoryRecord,
  ImportHistorySortDirection,
  ImportHistorySortField,
} from '@/types/adminImportHistory';
import {AdminImportHistoryActionMenu} from './AdminImportHistoryActionMenu';
import {
  ImportContentTypeBadge,
  ImportFileTypeIcon,
  ImportStatusBadge,
} from './AdminImportHistoryBadges';

interface AdminImportHistoryTableProps {
  records: ImportHistoryRecord[];
  selectedIds: Set<string>;
  onToggleRowSelection: (recordId: string) => void;
  onToggleSelectAllVisible: (visibleIds: string[], selectAll: boolean) => void;
  sortField: ImportHistorySortField;
  sortDirection: ImportHistorySortDirection;
  onSortChange: (field: ImportHistorySortField) => void;
  openMenuId: string | null;
  onOpenMenuChange: (recordId: string | null) => void;
  onViewDetails: (
    record: ImportHistoryRecord,
    initialTab?: 'overview' | 'validation',
  ) => void;
  onRetryDemo: (record: ImportHistoryRecord) => void;
}

export function AdminImportHistoryTable({
  records,
  selectedIds,
  onToggleRowSelection,
  onToggleSelectAllVisible,
  sortField,
  sortDirection,
  onSortChange,
  openMenuId,
  onOpenMenuChange,
  onViewDetails,
  onRetryDemo,
}: AdminImportHistoryTableProps) {
  const selectAllCheckboxRef = useRef<HTMLInputElement>(null);

  const visibleIds = records.map((item) => item.id);
  const selectedVisibleCount = visibleIds.filter((id) =>
    selectedIds.has(id),
  ).length;
  const allVisibleSelected =
    visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const someVisibleSelected =
    selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

  useEffect(() => {
    if (selectAllCheckboxRef.current) {
      selectAllCheckboxRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected]);

  function renderSortIcon(field: ImportHistorySortField) {
    if (sortField !== field) {
      return (
        <ArrowUpDown
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      );
    }
    return sortDirection === 'asc' ? (
      <ArrowUp
        className="h-3.5 w-3.5 shrink-0 text-brand"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    ) : (
      <ArrowDown
        className="h-3.5 w-3.5 shrink-0 text-brand"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }

  function getAriaSort(
    field: ImportHistorySortField,
  ): 'ascending' | 'descending' | 'none' {
    if (sortField !== field) return 'none';
    return sortDirection === 'asc' ? 'ascending' : 'descending';
  }

  return (
    <div className="rounded-card border border-border bg-surface shadow-card transition-colors duration-200 ease-out">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-4xl border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-canvas/75 dark:bg-subtle/35">
              <th scope="col" className="w-11 py-3.5 pr-1.5 pl-4 text-center">
                <input
                  ref={selectAllCheckboxRef}
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={() =>
                    onToggleSelectAllVisible(visibleIds, !allVisibleSelected)
                  }
                  aria-label={
                    allVisibleSelected
                      ? 'Deselect all visible import records on this page'
                      : 'Select all visible import records on this page'
                  }
                  className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                />
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('id')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('id')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Import ID</span>
                  {renderSortIcon('id')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('fileName')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('fileName')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>File Name</span>
                  {renderSortIcon('fileName')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('contentType')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('contentType')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Content Type</span>
                  {renderSortIcon('contentType')}
                </button>
              </th>

              <th
                scope="col"
                className="px-2.5 py-2.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <span className="block leading-tight">Records</span>
                <span className="block type-caption font-normal text-ink-muted">
                  (Total / Imported / Failed)
                </span>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('status')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('status')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Status</span>
                  {renderSortIcon('status')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('importedBy')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('importedBy')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Imported By</span>
                  {renderSortIcon('importedBy')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('startedAt')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('startedAt')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Date &amp; Time</span>
                  {renderSortIcon('startedAt')}
                </button>
              </th>

              <th
                scope="col"
                className="py-3.5 pr-4 pl-2 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {records.map((record, index) => {
              const isSelected = selectedIds.has(record.id);
              const openUpward =
                records.length >= 4 && index >= records.length - 2;
              const formattedTime = formatImportHistoryTimestamp(
                record.startedAt,
              );
              const outcomeBreakdown = [
                `Total: ${record.totalRecords}`,
                `Imported: ${record.importedRecords}`,
                `Failed: ${record.failedRecords}`,
                record.skippedRecords > 0
                  ? `Skipped: ${record.skippedRecords}`
                  : null,
                record.pendingRecords > 0
                  ? `Pending: ${record.pendingRecords}`
                  : null,
              ]
                .filter(Boolean)
                .join(' · ');

              return (
                <tr
                  key={record.id}
                  className={[
                    'transition-colors duration-150 ease-out',
                    isSelected
                      ? 'bg-brand-soft/45'
                      : 'hover:bg-canvas/55 dark:hover:bg-subtle/25',
                  ].join(' ')}
                >
                  <td className="py-3.5 pr-1.5 pl-4 text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleRowSelection(record.id)}
                      aria-label={`Select import ${record.id}: ${record.fileName}`}
                      className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                    />
                  </td>

                  <td className="px-2.5 py-3.5 font-mono type-small font-semibold tabular-nums whitespace-nowrap text-ink">
                    {record.id}
                  </td>

                  <td className="max-w-52 px-2.5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <ImportFileTypeIcon format={record.fileType} />
                      <div className="min-w-0">
                        <p
                          title={record.fileName}
                          className="truncate type-small font-medium text-ink"
                        >
                          {record.fileName}
                        </p>
                        <p className="font-mono type-caption tabular-nums text-ink-muted">
                          {formatImportHistoryFileSize(record.fileSizeBytes)}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <ImportContentTypeBadge type={record.contentType} />
                  </td>

                  <td className="px-2.5 py-3.5 font-mono type-small tabular-nums whitespace-nowrap text-ink">
                    <span title={outcomeBreakdown}>
                      {record.totalRecords} / {record.importedRecords} /{' '}
                      {record.failedRecords}
                    </span>
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <ImportStatusBadge status={record.status} />
                  </td>

                  <td className="px-2.5 py-3.5 type-small whitespace-nowrap text-ink-secondary">
                    {record.importedBy}
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <p className="font-mono type-caption font-medium tabular-nums text-ink">
                      {formattedTime.dateLine}
                    </p>
                    <p className="font-mono type-caption tabular-nums text-ink-muted">
                      {formattedTime.timeLine}
                    </p>
                  </td>

                  <td className="py-3.5 pr-4 pl-2 text-center whitespace-nowrap">
                    <AdminImportHistoryActionMenu
                      record={record}
                      isOpen={openMenuId === record.id}
                      onToggleOpen={onOpenMenuChange}
                      openUpward={openUpward}
                      onViewDetails={onViewDetails}
                      onRetryDemo={onRetryDemo}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
