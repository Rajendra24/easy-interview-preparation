'use client';

import {useEffect} from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Eye,
  FolderTree,
  Info,
  PlayCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {
  REVIEW_GUIDELINES_ITEMS,
  formatReviewTimestamp,
} from '@/data/adminReview';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {ReviewQueueRecord} from '@/types/adminReview';
import {
  ReviewContentTypeBadge,
  ReviewPriorityBadge,
  ReviewStatusBadge,
  SubmitterAvatar,
} from './AdminReviewBadges';

interface AdminReviewGuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminReviewGuidelinesModal({
  isOpen,
  onClose,
}: AdminReviewGuidelinesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-guidelines-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-3 py-1 type-caption font-semibold text-brand">
            <BookOpen className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Editorial &amp; QA Standards</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review guidelines dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3 id="review-guidelines-title" className="type-h3 font-bold text-ink">
          Review Guidelines
        </h3>
        <p className="mt-1 type-small text-ink-secondary">
          Apply these quality checks before moving submitted content from review
          to approval. Approval records editorial sign-off separately from final
          learner publication.
        </p>

        <ul className="mt-5 flex flex-col gap-3">
          {REVIEW_GUIDELINES_ITEMS.map((item, idx) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-control border border-border bg-canvas/55 p-3.5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/25 bg-brand-soft font-mono type-caption font-bold text-brand"
              >
                {idx + 1}
              </span>
              <div className="min-w-0">
                <p className="type-small font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 type-caption leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <Button type="button" variant="primary" size="md" onClick={onClose}>
            Got It
          </Button>
        </div>
      </div>
    </div>
  );
}

interface AdminReviewStartReviewModalProps {
  record: ReviewQueueRecord | null;
  onConfirm: (record: ReviewQueueRecord) => void;
  onClose: () => void;
}

export function AdminReviewStartReviewModal({
  record,
  onConfirm,
  onClose,
}: AdminReviewStartReviewModalProps) {
  useEffect(() => {
    if (!record) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-review-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-3 py-1 type-caption font-semibold text-brand">
            <PlayCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>UI Simulation Only</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close start review confirmation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3
          id="start-review-confirm-title"
          className="type-h3 font-bold text-ink"
        >
          Start Review for {record.contentId}?
        </h3>
        <p className="mt-2 type-small text-ink-secondary">
          This will change the review status of{' '}
          <span className="font-semibold text-ink">{record.contentTitle}</span>{' '}
          from <span className="font-semibold text-warning-text">Pending</span>{' '}
          to <span className="font-semibold text-brand">In Review</span> in local
          UI state only. No backend record is modified.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            leftIcon={
              <PlayCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            }
            onClick={() => onConfirm(record)}
          >
            Confirm Start Review
          </Button>
        </div>
      </div>
    </div>
  );
}

const PUBLICATION_STATUS_LABELS: Record<
  ContentStatus,
  {label: string; badgeClass: string}
> = {
  draft: {
    label: 'Draft',
    badgeClass: 'border-border bg-subtle text-ink-secondary',
  },
  in_review: {
    label: 'In Review',
    badgeClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  published: {
    label: 'Published',
    badgeClass: 'border-success/25 bg-success-bg text-success-text',
  },
  archived: {
    label: 'Archived',
    badgeClass: 'border-border bg-canvas text-ink-muted',
  },
};

interface AdminReviewSubmissionInfoModalProps {
  record: ReviewQueueRecord | null;
  onClose: () => void;
}

export function AdminReviewSubmissionInfoModal({
  record,
  onClose,
}: AdminReviewSubmissionInfoModalProps) {
  useEffect(() => {
    if (!record) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  const submittedFormatted = formatReviewTimestamp(record.submittedAt);
  const reviewedFormatted = record.reviewedAt
    ? formatReviewTimestamp(record.reviewedAt)
    : null;
  const pubMeta = PUBLICATION_STATUS_LABELS[record.publicationStatus];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-info/25 bg-info-bg px-3 py-1 type-caption font-semibold text-info-text">
            <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Submission Information (Read-Only)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close submission information dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono type-small font-bold tabular-nums text-brand">
            {record.contentId}
          </span>
          <ReviewContentTypeBadge type={record.contentType} />
          <ReviewPriorityBadge priority={record.priority} />
          <ReviewStatusBadge status={record.reviewStatus} />
        </div>

        <h3
          id="submission-info-modal-title"
          className="mt-2 type-h3 font-bold text-ink"
        >
          {record.contentTitle}
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-control border border-border bg-canvas/55 p-3">
            <p className="type-caption font-semibold text-ink-muted">
              Submitted By
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <SubmitterAvatar name={record.submittedByName} />
              <span className="type-small font-medium text-ink">
                {record.submittedByName}
              </span>
            </div>
          </div>

          <div className="rounded-control border border-border bg-canvas/55 p-3">
            <p className="type-caption font-semibold text-ink-muted">
              Submitted On
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono type-small text-ink">
              <Calendar
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{submittedFormatted.full}</span>
            </p>
          </div>

          <div className="rounded-control border border-border bg-canvas/55 p-3">
            <p className="type-caption font-semibold text-ink-muted">
              Submission Source
            </p>
            <p className="mt-1.5 type-small font-medium text-ink">
              {record.source === 'bulk_import'
                ? 'Bulk Content Import'
                : 'Manual Author Submission'}
            </p>
          </div>

          <div className="rounded-control border border-border bg-canvas/55 p-3">
            <p className="type-caption font-semibold text-ink-muted">
              Publication Status (Separate from Review)
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-pill border px-2.5 py-0.5 type-caption font-semibold ${pubMeta.badgeClass}`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{pubMeta.label}</span>
              </span>
            </div>
          </div>
        </div>

        {record.targetHierarchy && (
          <div className="mt-3 rounded-control border border-border bg-canvas/55 p-3">
            <p className="flex items-center gap-1.5 type-caption font-semibold text-ink-muted">
              <FolderTree className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              <span>Target Curriculum Hierarchy</span>
            </p>
            <p className="mt-1 type-small leading-relaxed text-ink">
              {record.targetHierarchy}
            </p>
          </div>
        )}

        {(record.reviewerName || reviewedFormatted || record.reviewNotes) && (
          <div className="mt-3 rounded-control border border-border bg-canvas/55 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 type-caption font-semibold text-ink-muted">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                <span>Reviewer Notes</span>
              </span>
              {record.reviewerName && (
                <span className="type-caption text-ink-secondary">
                  Reviewer: <strong className="text-ink">{record.reviewerName}</strong>
                  {reviewedFormatted ? ` · ${reviewedFormatted.full}` : ''}
                </span>
              )}
            </div>
            {record.reviewNotes && (
              <p className="mt-1.5 type-small text-ink-secondary">
                {record.reviewNotes}
              </p>
            )}
          </div>
        )}

        {record.rejectionReason && (
          <div className="mt-3 rounded-control border border-error/25 bg-error-bg p-3">
            <p className="flex items-center gap-1.5 type-caption font-semibold text-error-text">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Rejection Feedback</span>
            </p>
            <p className="mt-1 type-small text-error-text">
              {record.rejectionReason}
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Close
          </Button>
          <ButtonLink
            href={`/admin/review/${record.contentId}`}
            variant="primary"
            size="md"
            leftIcon={<Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            Open Review Detail
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
