'use client';

import {ChevronLeft, ChevronRight} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ADMIN_INTERVIEW_PAGE_SIZE_OPTIONS} from '@/data/adminInterviewQuestions';

interface AdminInterviewQuestionsPaginationProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

type PageToken = number | 'ellipsis-left' | 'ellipsis-right';

function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({length: totalPages}, (_, idx) => idx + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-right', totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'ellipsis-left',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    'ellipsis-left',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis-right',
    totalPages,
  ];
}

export function AdminInterviewQuestionsPagination({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: AdminInterviewQuestionsPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);
  const pageTokens = buildPageTokens(safePage, totalPages);

  return (
    <div className="flex flex-col gap-3 rounded-card border border-border bg-surface px-4 py-3.5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="type-small text-ink-secondary tabular-nums">
        {totalItems === 0
          ? 'Showing 0 of 0 questions'
          : `Showing ${startItem.toLocaleString('en-US')} to ${endItem.toLocaleString('en-US')} of ${totalItems.toLocaleString('en-US')} questions`}
      </p>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <span className="type-small text-ink-secondary whitespace-nowrap">
            Rows per page:
          </span>
          <SelectDropdown
            id="admin-interview-questions-page-size"
            value={String(pageSize)}
            options={[...ADMIN_INTERVIEW_PAGE_SIZE_OPTIONS]}
            onChange={(value) => onPageSizeChange(Number(value))}
            ariaLabel="Rows per page"
            align="right"
            className="w-20"
            triggerClassName="bg-surface px-3 py-1.5"
          />
        </div>

        <nav
          aria-label="Interview questions pagination"
          className="inline-flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
            className="inline-flex h-control items-center gap-1 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Previous</span>
          </button>

          {pageTokens.map((token) => {
            if (typeof token !== 'number') {
              return (
                <span
                  key={token}
                  aria-hidden="true"
                  className="inline-flex h-control min-w-7 items-center justify-center font-mono type-small text-ink-muted select-none"
                >
                  &hellip;
                </span>
              );
            }

            const isCurrent = token === safePage;
            return (
              <button
                key={token}
                type="button"
                onClick={() => onPageChange(token)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${token}`}
                className={[
                  'inline-flex h-control min-w-control items-center justify-center rounded-control px-3 font-mono type-small font-semibold tabular-nums transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                  isCurrent
                    ? 'bg-brand text-brand-foreground shadow-header'
                    : 'border border-border bg-surface text-ink-secondary hover:border-brand/50 hover:bg-subtle hover:text-ink',
                ].join(' ')}
              >
                {token}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
            className="inline-flex h-control items-center gap-1 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  );
}
