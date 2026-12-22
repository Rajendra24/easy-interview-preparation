'use client';

import Link from 'next/link';
import {useEffect, useRef} from 'react';
import {
  Eye,
  FileText,
  Flag,
  MoreVertical,
  PlayCircle,
} from 'lucide-react';
import {REVIEW_PRIORITY_LABELS} from '@/data/adminReview';
import type {ReviewPriority, ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewActionMenuProps {
  record: ReviewQueueRecord;
  isOpen: boolean;
  onToggleOpen: (recordId: string | null) => void;
  openUpward?: boolean;
  onViewSubmissionInfo: (record: ReviewQueueRecord) => void;
  onRequestStartReview: (record: ReviewQueueRecord) => void;
  onChangePriority: (
    record: ReviewQueueRecord,
    nextPriority: ReviewPriority,
  ) => void;
}

const PRIORITY_OPTIONS: ReviewPriority[] = ['high', 'medium', 'low'];

export function AdminReviewActionMenu({
  record,
  isOpen,
  onToggleOpen,
  openUpward = false,
  onViewSubmissionInfo,
  onRequestStartReview,
  onChangePriority,
}: AdminReviewActionMenuProps) {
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

  const detailHref = `/admin/review/${record.contentId}`;
  const availablePriorities = PRIORITY_OPTIONS.filter(
    (option) => option !== record.priority,
  );

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-1"
    >
      <Link
        href={detailHref}
        aria-label={`View review details for ${record.contentId}`}
        title="View Review Details"
        onClick={() => onToggleOpen(null)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-border/70 bg-brand-soft/45 text-brand transition-colors duration-150 ease-out hover:border-brand/40 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Eye className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
      </Link>

      <button
        type="button"
        onClick={() => onToggleOpen(isOpen ? null : record.id)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`More actions for ${record.contentId}`}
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
          aria-label={`Actions for ${record.contentId}`}
          className={[
            'absolute right-0 z-30 w-64 rounded-card-compact border border-border bg-surface p-1.5 shadow-card text-left',
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          ].join(' ')}
        >
          <Link
            href={detailHref}
            role="menuitem"
            onClick={() => onToggleOpen(null)}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Eye className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>View Details</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onViewSubmissionInfo(record);
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <FileText
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>View Submission Information</span>
          </button>

          {record.reviewStatus === 'pending' && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleOpen(null);
                onRequestStartReview(record);
              }}
              className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small font-medium text-brand transition-colors duration-150 ease-out hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <PlayCircle
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Start Review</span>
            </button>
          )}

          <div className="my-1 border-t border-border" />

          <p className="px-3 py-1 type-caption font-semibold text-ink-muted">
            Change Priority (UI Only)
          </p>

          {availablePriorities.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleOpen(null);
                onChangePriority(record, option);
              }}
              className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Flag
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Set Priority: {REVIEW_PRIORITY_LABELS[option]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
