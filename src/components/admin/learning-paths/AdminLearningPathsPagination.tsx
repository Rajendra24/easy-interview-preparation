'use client';

import {ChevronLeft, ChevronRight} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ADMIN_LEARNING_PATH_PAGE_SIZE_OPTIONS} from '@/data/adminLearningPaths';

interface AdminLearningPathsPaginationProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function AdminLearningPathsPagination({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: AdminLearningPathsPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  const pageNumbers = Array.from({length: totalPages}, (_, idx) => idx + 1);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="type-small text-ink-secondary tabular-nums">
        {totalItems === 0
          ? 'Showing 0 of 0 learning paths'
          : `Showing ${startItem} to ${endItem} of ${totalItems} learning paths`}
      </p>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <span className="type-small text-ink-secondary whitespace-nowrap">
            Rows per page:
          </span>
          <SelectDropdown
            id="admin-learning-paths-page-size"
            value={String(pageSize)}
            options={[...ADMIN_LEARNING_PATH_PAGE_SIZE_OPTIONS]}
            onChange={(value) => onPageSizeChange(Number(value))}
            ariaLabel="Rows per page"
            align="right"
            className="w-20"
            triggerClassName="bg-surface px-3 py-1.5"
          />
        </div>

        <nav
          aria-label="Learning paths pagination"
          className="inline-flex items-center gap-1.5"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
            className="inline-flex h-control w-control items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <ChevronLeft
              className="h-4 w-4"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>

          {pageNumbers.map((page) => {
            const isCurrent = page === safePage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${page}`}
                className={[
                  'inline-flex h-control min-w-control items-center justify-center rounded-control px-3 font-mono type-small font-semibold tabular-nums transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                  isCurrent
                    ? 'bg-brand text-brand-foreground shadow-header'
                    : 'border border-border bg-surface text-ink-secondary hover:border-brand/50 hover:bg-subtle hover:text-ink',
                ].join(' ')}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
            className="inline-flex h-control w-control items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <ChevronRight
              className="h-4 w-4"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </nav>
      </div>
    </div>
  );
}
