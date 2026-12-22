'use client';

import Link from 'next/link';
import {useEffect, useRef} from 'react';
import {ArrowDown, ArrowUp, ArrowUpDown} from 'lucide-react';
import {formatReviewTimestamp} from '@/data/adminReview';
import type {
  ReviewPriority,
  ReviewQueueRecord,
  ReviewSortDirection,
  ReviewSortField,
} from '@/types/adminReview';
import {AdminReviewActionMenu} from './AdminReviewActionMenu';
import {
  ReviewContentTypeBadge,
  ReviewPriorityBadge,
  ReviewStatusBadge,
  SubmitterAvatar,
} from './AdminReviewBadges';

interface AdminReviewTableProps {
  records: ReviewQueueRecord[];
  selectedIds: Set<string>;
  onToggleRowSelection: (contentId: string) => void;
  onToggleSelectAllVisible: (visibleIds: string[], selectAll: boolean) => void;
  sortField: ReviewSortField;
  sortDirection: ReviewSortDirection;
  onSortChange: (field: ReviewSortField) => void;
  openMenuId: string | null;
  onOpenMenuChange: (recordId: string | null) => void;
  onViewSubmissionInfo: (record: ReviewQueueRecord) => void;
  onRequestStartReview: (record: ReviewQueueRecord) => void;
  onChangePriority: (
    record: ReviewQueueRecord,
    nextPriority: ReviewPriority,
  ) => void;
}

export function AdminReviewTable({
  records,
  selectedIds,
  onToggleRowSelection,
  onToggleSelectAllVisible,
  sortField,
  sortDirection,
  onSortChange,
  openMenuId,
  onOpenMenuChange,
  onViewSubmissionInfo,
  onRequestStartReview,
  onChangePriority,
}: AdminReviewTableProps) {
  const selectAllCheckboxRef = useRef<HTMLInputElement>(null);

  const visibleIds = records.map((item) => item.contentId);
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

  function renderSortIcon(field: ReviewSortField) {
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
    field: ReviewSortField,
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
                      ? 'Deselect all visible review records on this page'
                      : 'Select all visible review records on this page'
                  }
                  className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                />
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('contentId')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('contentId')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Content ID</span>
                  {renderSortIcon('contentId')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('contentTitle')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('contentTitle')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Content Title</span>
                  {renderSortIcon('contentTitle')}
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
                  <span>Type</span>
                  {renderSortIcon('contentType')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('priority')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('priority')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Priority</span>
                  {renderSortIcon('priority')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('reviewStatus')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('reviewStatus')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Status</span>
                  {renderSortIcon('reviewStatus')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('submittedByName')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('submittedByName')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Submitted By</span>
                  {renderSortIcon('submittedByName')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('submittedAt')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('submittedAt')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Submitted On</span>
                  {renderSortIcon('submittedAt')}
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
              const isSelected = selectedIds.has(record.contentId);
              const openUpward =
                records.length >= 4 && index >= records.length - 2;
              const formattedTime = formatReviewTimestamp(record.submittedAt);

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
                      onChange={() => onToggleRowSelection(record.contentId)}
                      aria-label={`Select review ${record.contentId}: ${record.contentTitle}`}
                      className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                    />
                  </td>

                  <td className="px-2.5 py-3.5 font-mono type-small font-semibold tabular-nums whitespace-nowrap text-ink">
                    {record.contentId}
                  </td>

                  <td className="max-w-52 px-2.5 py-3.5">
                    <Link
                      href={`/admin/review/${record.contentId}`}
                      title={record.contentTitle}
                      className="block truncate type-small font-semibold text-ink transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      {record.contentTitle}
                    </Link>
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <ReviewContentTypeBadge type={record.contentType} />
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <ReviewPriorityBadge priority={record.priority} />
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <ReviewStatusBadge status={record.reviewStatus} />
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <SubmitterAvatar name={record.submittedByName} />
                      <span className="type-small font-medium text-ink">
                        {record.submittedByName}
                      </span>
                    </div>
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
                    <AdminReviewActionMenu
                      record={record}
                      isOpen={openMenuId === record.id}
                      onToggleOpen={onOpenMenuChange}
                      openUpward={openUpward}
                      onViewSubmissionInfo={onViewSubmissionInfo}
                      onRequestStartReview={onRequestStartReview}
                      onChangePriority={onChangePriority}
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
