'use client';

import {useEffect, useRef} from 'react';
import {
  ClipboardCheck,
  Eye,
  MoreVertical,
  RotateCw,
} from 'lucide-react';
import type {ImportHistoryRecord} from '@/types/adminImportHistory';

interface AdminImportHistoryActionMenuProps {
  record: ImportHistoryRecord;
  isOpen: boolean;
  onToggleOpen: (recordId: string | null) => void;
  openUpward?: boolean;
  onViewDetails: (record: ImportHistoryRecord, initialTab?: 'overview' | 'validation') => void;
  onRetryDemo: (record: ImportHistoryRecord) => void;
}

export function AdminImportHistoryActionMenu({
  record,
  isOpen,
  onToggleOpen,
  openUpward = false,
  onViewDetails,
  onRetryDemo,
}: AdminImportHistoryActionMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onToggleOpen(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onToggleOpen(null);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onToggleOpen]);

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-1"
    >
      <button
        type="button"
        onClick={() => {
          onToggleOpen(null);
          onViewDetails(record, 'overview');
        }}
        aria-label={`View details for import ${record.id}`}
        title="View Import Details"
        className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-border/70 bg-brand-soft/45 text-brand transition-colors duration-150 ease-out hover:border-brand/40 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
      >
        <Eye className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => onToggleOpen(isOpen ? null : record.id)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`More actions for import ${record.id}`}
        title="More actions"
        className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-transparent text-ink-secondary transition-colors duration-150 ease-out hover:border-border hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
      >
        <MoreVertical
          className="h-4 w-4"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label={`Actions for import ${record.id}`}
          className={[
            'absolute right-0 z-30 w-60 rounded-card-compact border border-border bg-surface p-1.5 shadow-card',
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          ].join(' ')}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onViewDetails(record, 'overview');
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <Eye className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>View Details</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onViewDetails(record, 'validation');
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <ClipboardCheck
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>View Validation Summary</span>
          </button>

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onRetryDemo(record);
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small font-medium text-brand transition-colors duration-150 ease-out hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <RotateCw
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>Retry Import (UI Demo Only)</span>
          </button>
        </div>
      )}
    </div>
  );
}
