'use client';

import Link from 'next/link';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  Play,
} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {resolveHistoryActionHref} from '@/data/progressHistory';
import type {
  HistoryDateRangeId,
  TestHistoryFilterType,
  TestHistoryRecord,
  TestHistoryType,
} from '@/types/progress';
import {DateRangeFilter} from './DateRangeFilter';
import {PaginationControls} from './PaginationControls';
import {TestTypeFilter} from './TestTypeFilter';

interface TestHistoryTableProps {
  records: TestHistoryRecord[];
  hasAnyRecords?: boolean;
  totalFilteredCount: number;
  typeFilter: TestHistoryFilterType;
  dateRange: HistoryDateRangeId;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onTypeFilterChange: (next: TestHistoryFilterType) => void;
  onDateRangeChange: (next: HistoryDateRangeId) => void;
  onPageChange: (page: number) => void;
  onResetFilters: () => void;
}

const TYPE_META: Record<
  TestHistoryType,
  {label: string; badgeClass: string}
> = {
  mock: {
    label: 'Mock Test',
    badgeClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  topic: {
    label: 'Topic Test',
    badgeClass: 'border-info/25 bg-info-bg text-info-text',
  },
  interview: {
    label: 'Interview',
    badgeClass: 'border-brand-accent/25 bg-accent-soft text-brand-accent-text',
  },
};

function ScoreBadge({score}: {score: number | null}) {
  if (score === null) {
    return (
      <span className="inline-flex min-w-14 items-center justify-center rounded-control border border-border bg-subtle px-2.5 py-1 font-mono type-caption font-semibold text-ink-muted tabular-nums">
        &mdash;
      </span>
    );
  }

  const toneClass =
    score >= 75
      ? 'border-success/25 bg-success-bg text-success-text'
      : score >= 60
        ? 'border-warning/30 bg-warning-bg text-warning-text'
        : 'border-error/25 bg-error-bg text-error-text';

  return (
    <span
      className={`inline-flex min-w-14 items-center justify-center rounded-control border px-2.5 py-1 font-mono type-caption font-bold tabular-nums ${toneClass}`}
    >
      {score}%
    </span>
  );
}

function StatusBadge({status}: {status: TestHistoryRecord['status']}) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-control border border-success/25 bg-success-bg px-2.5 py-1 type-caption font-semibold text-success-text whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-control border border-warning/30 bg-warning-bg px-2.5 py-1 type-caption font-semibold text-warning-text whitespace-nowrap">
      <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>In Progress</span>
    </span>
  );
}

export function TestHistoryTable({
  records,
  hasAnyRecords = true,
  totalFilteredCount,
  typeFilter,
  dateRange,
  currentPage,
  totalPages,
  pageSize,
  onTypeFilterChange,
  onDateRangeChange,
  onPageChange,
  onResetFilters,
}: TestHistoryTableProps) {
  const startOffset = (currentPage - 1) * pageSize;
  const startIndex = totalFilteredCount === 0 ? 0 : startOffset + 1;
  const endIndex = Math.min(startOffset + records.length, totalFilteredCount);

  return (
    <section
      id="section-test-history"
      aria-labelledby="test-history-table-heading"
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Card Header + Filters */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList
            className="h-icon-md w-icon-md shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="test-history-table-heading" className="type-h4 text-ink">
            Test History
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <TestTypeFilter value={typeFilter} onChange={onTypeFilterChange} />
          <DateRangeFilter
            id="table-date-range"
            label="Test history date range"
            value={dateRange}
            onChange={onDateRangeChange}
          />
        </div>
      </div>

      {records.length === 0 ? (
        !hasAnyRecords ? (
          <EmptyStateCard
            icon={<ClipboardList className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="No test history yet"
            description="Your completed mock tests, topic quizzes, and interview sessions will be logged here."
            actionLabel="Go to Practice Tests"
            actionHref="/practice"
          />
        ) : (
          <div className="rounded-card-compact border border-border bg-canvas/60 p-8 text-center">
            <p className="type-small font-semibold text-ink">
              No test attempts match your current filters.
            </p>
            <p className="mt-1 type-caption text-ink-secondary">
              Try expanding the date range or selecting &ldquo;All Tests&rdquo;.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Reset Filters
            </button>
          </div>
        )
      ) : (
        <>
          {/* Desktop / Tablet Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border type-caption text-ink-muted">
                  <th className="py-2.5 pr-3 font-semibold">#</th>
                  <th className="py-2.5 pr-4 font-semibold">Test / Topic</th>
                  <th className="py-2.5 pr-4 font-semibold">Type</th>
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 pr-4 font-semibold">Score</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {records.map((record, index) => {
                  const rowNum = startOffset + index + 1;
                  const typeMeta = TYPE_META[record.type];
                  const actionHref = resolveHistoryActionHref(record);

                  return (
                    <tr
                      key={record.id}
                      className="transition-colors duration-200 hover:bg-canvas/70"
                    >
                      <td className="py-3.5 pr-3 font-mono type-small font-semibold text-ink-muted tabular-nums">
                        {rowNum}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="type-small font-semibold text-ink">
                          {record.title}
                        </p>
                        <p className="type-caption text-ink-secondary">
                          {record.topic}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex items-center rounded-control border px-2.5 py-0.5 type-caption font-semibold whitespace-nowrap ${typeMeta.badgeClass}`}
                        >
                          {typeMeta.label}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 type-small text-ink-secondary whitespace-nowrap">
                        {record.dateLabel}
                      </td>
                      <td className="py-3.5 pr-4">
                        <ScoreBadge score={record.scorePercent} />
                      </td>
                      <td className="py-3.5 pr-4">
                        <StatusBadge status={record.status} />
                      </td>
                      <td className="py-3.5 text-right">
                        <Link
                          href={actionHref}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                          {record.status === 'completed' ? (
                            <>
                              <Eye
                                className="h-3.5 w-3.5 text-brand"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              <span>View</span>
                            </>
                          ) : (
                            <>
                              <Play
                                className="h-3.5 w-3.5 text-brand"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              <span>Resume</span>
                            </>
                          )}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <ul className="flex flex-col gap-3 md:hidden">
            {records.map((record, index) => {
              const rowNum = startOffset + index + 1;
              const typeMeta = TYPE_META[record.type];
              const actionHref = resolveHistoryActionHref(record);

              return (
                <li
                  key={record.id}
                  className="flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/50 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="type-small font-semibold text-ink">
                        <span className="mr-1.5 font-mono text-ink-muted tabular-nums">
                          {rowNum}.
                        </span>
                        {record.title}
                      </p>
                      <p className="mt-0.5 type-caption text-ink-secondary">
                        {record.topic} &middot; {record.dateLabel}
                      </p>
                    </div>
                    <ScoreBadge score={record.scorePercent} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-control border px-2 py-0.5 type-caption font-semibold whitespace-nowrap ${typeMeta.badgeClass}`}
                      >
                        {typeMeta.label}
                      </span>
                      <StatusBadge status={record.status} />
                    </div>

                    <Link
                      href={actionHref}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200"
                    >
                      {record.status === 'completed' ? (
                        <>
                          <Eye className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
                          <span>View</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
                          <span>Resume</span>
                        </>
                      )}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={totalFilteredCount}
            onPageChange={onPageChange}
          />
        </>
      )}
    </section>
  );
}
