'use client';

import Link from 'next/link';
import {useEffect, useRef} from 'react';
import {
  Archive,
  CheckCircle2,
  Eye,
  FileEdit,
  MoreVertical,
  Pencil,
  RotateCcw,
  Send,
} from 'lucide-react';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {ResolvedInterviewQuestion} from '@/types/adminInterviewQuestions';

interface AdminInterviewQuestionActionMenuProps {
  question: ResolvedInterviewQuestion;
  isOpen: boolean;
  onToggleOpen: (questionId: string | null) => void;
  openUpward?: boolean;
  onViewDetails: (question: ResolvedInterviewQuestion) => void;
  onChangeStatus: (
    question: ResolvedInterviewQuestion,
    nextStatus: ContentStatus,
  ) => void;
  onRequestArchiveToggle: (question: ResolvedInterviewQuestion) => void;
}

export function AdminInterviewQuestionActionMenu({
  question,
  isOpen,
  onToggleOpen,
  openUpward = false,
  onViewDetails,
  onChangeStatus,
  onRequestArchiveToggle,
}: AdminInterviewQuestionActionMenuProps) {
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

  const editHref = `/admin/interviews/${question.id}`;
  const isArchived = question.status === 'archived';

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-1"
    >
      <Link
        href={editHref}
        aria-label={`Edit interview question ${question.id}`}
        title="Edit Question"
        className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-transparent text-ink-secondary transition-colors duration-150 ease-out hover:border-border hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Pencil className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
      </Link>

      <button
        type="button"
        onClick={() => onToggleOpen(isOpen ? null : question.id)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`More actions for interview question ${question.id}`}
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
          aria-label={`Actions for interview question ${question.id}`}
          className={[
            'absolute right-0 z-30 w-56 rounded-card-compact border border-border bg-surface p-1.5 shadow-card',
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          ].join(' ')}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onViewDetails(question);
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <Eye className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>View Details</span>
          </button>

          <Link
            href={editHref}
            role="menuitem"
            onClick={() => onToggleOpen(null)}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Pencil className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>Edit Question</span>
          </Link>

          <div className="my-1 border-t border-border" />

          <p className="px-3 py-1 type-caption font-semibold text-ink-muted">
            Change Status (UI Only)
          </p>

          {question.status !== 'published' && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleOpen(null);
                onChangeStatus(question, 'published');
              }}
              className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-success-bg hover:text-success-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Mark as Published</span>
            </button>
          )}

          {question.status !== 'draft' && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleOpen(null);
                onChangeStatus(question, 'draft');
              }}
              className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <FileEdit
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Mark as Draft</span>
            </button>
          )}

          {question.status !== 'in_review' && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleOpen(null);
                onChangeStatus(question, 'in_review');
              }}
              className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-warning-soft hover:text-warning-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Send
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>Send for Review</span>
            </button>
          )}

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleOpen(null);
              onRequestArchiveToggle(question);
            }}
            className={[
              'flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small font-medium transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              isArchived
                ? 'text-brand hover:bg-brand-soft'
                : 'text-warning-text hover:bg-warning-soft',
            ].join(' ')}
          >
            {isArchived ? (
              <RotateCcw
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            ) : (
              <Archive
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            )}
            <span>{isArchived ? 'Restore Question' : 'Archive Question'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
