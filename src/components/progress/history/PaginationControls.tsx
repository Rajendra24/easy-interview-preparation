'use client';

import {ChevronLeft, ChevronRight} from 'lucide-react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
}: PaginationControlsProps) {
  if (totalItems === 0) return null;

  const pages = Array.from({length: totalPages}, (_, idx) => idx + 1);

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="type-caption text-ink-secondary tabular-nums">
        Showing <strong className="font-mono text-ink">{startIndex}</strong>
        &ndash;
        <strong className="font-mono text-ink">{endIndex}</strong> of{' '}
        <strong className="font-mono text-ink">{totalItems}</strong> tests
      </p>

      <nav aria-label="Test history pagination" className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-45 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onPageChange(page)}
              className={[
                'inline-flex h-9 min-w-9 items-center justify-center rounded-control border px-2 font-mono type-caption font-bold tabular-nums transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isCurrent
                  ? 'border-brand bg-brand text-brand-foreground'
                  : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle',
              ].join(' ')}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-45 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
