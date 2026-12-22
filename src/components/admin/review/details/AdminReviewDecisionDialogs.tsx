'use client';

import {useEffect, useState} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewRequestChangesDialogProps {
  record: ReviewQueueRecord | null;
  initialFeedback: string;
  onConfirm: (feedback: string) => void;
  onClose: () => void;
}

export function AdminReviewRequestChangesDialog({
  record,
  initialFeedback,
  onConfirm,
  onClose,
}: AdminReviewRequestChangesDialogProps) {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFeedback(initialFeedback);
    setError(null);
  }, [record?.contentId, initialFeedback]);

  useEffect(() => {
    if (!record) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  function handleSubmit() {
    const trimmed = feedback.trim();
    if (trimmed.length < 5) {
      setError(
        'Please enter meaningful reviewer feedback (at least 5 characters) before requesting changes.',
      );
      return;
    }
    onConfirm(trimmed);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-changes-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-3 py-1 type-caption font-semibold text-brand">
            <MessageSquare className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Request Changes (UI Simulation)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close request changes dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3
          id="request-changes-dialog-title"
          className="type-h3 font-bold text-ink"
        >
          Request Changes for {record.contentId}
        </h3>
        <p className="mt-1 type-small font-medium text-ink-secondary">
          {record.contentTitle}
        </p>

        <p className="mt-2.5 type-caption leading-relaxed text-ink-secondary">
          This records a review feedback entry and timeline event in local mock
          state without changing the core review workflow statuses or persisting
          to a backend database.
        </p>

        <div className="mt-4">
          <label
            htmlFor="request-changes-feedback-input"
            className="block type-caption font-semibold text-ink"
          >
            Feedback Summary <span className="text-error-text">*</span>
          </label>
          <textarea
            id="request-changes-feedback-input"
            rows={4}
            maxLength={500}
            value={feedback}
            onChange={(event) => {
              setFeedback(event.target.value);
              if (error) setError(null);
            }}
            placeholder="Describe the edits or clarifications required from the author..."
            className="mt-1.5 w-full resize-y rounded-control border border-border bg-canvas/60 p-3 type-small text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {error && (
            <p
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 type-caption font-medium text-error-text"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleSubmit}
            leftIcon={
              <MessageSquare className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            }
          >
            Confirm Request
          </Button>
        </div>
      </div>
    </div>
  );
}

interface AdminReviewRejectDialogProps {
  record: ReviewQueueRecord | null;
  initialReason: string;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}

export function AdminReviewRejectDialog({
  record,
  initialReason,
  onConfirm,
  onClose,
}: AdminReviewRejectDialogProps) {
  const [reason, setReason] = useState(initialReason);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setReason(initialReason);
    setError(null);
  }, [record?.contentId, initialReason]);

  useEffect(() => {
    if (!record) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  function handleSubmit() {
    const trimmed = reason.trim();
    if (trimmed.length < 5) {
      setError(
        'Please provide a clear rejection reason (at least 5 characters) before rejecting.',
      );
      return;
    }
    onConfirm(trimmed);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reject-review-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-error/25 bg-error-bg px-3 py-1 type-caption font-semibold text-error-text">
            <XCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Reject Submission (UI Simulation)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reject confirmation dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3
          id="reject-review-dialog-title"
          className="type-h3 font-bold text-ink"
        >
          Reject {record.contentId}?
        </h3>
        <p className="mt-1 type-small font-medium text-ink-secondary">
          {record.contentTitle}
        </p>

        <p className="mt-2.5 type-caption leading-relaxed text-ink-secondary">
          Confirming rejection moves this item from{' '}
          <span className="font-semibold text-brand">In Review</span> to{' '}
          <span className="font-semibold text-error-text">Rejected</span> in
          client-side mock state and logs your rejection reason in Review Notes
          and History. No backend content is modified.
        </p>

        <div className="mt-4">
          <label
            htmlFor="reject-review-reason-input"
            className="block type-caption font-semibold text-ink"
          >
            Rejection Reason <span className="text-error-text">*</span>
          </label>
          <textarea
            id="reject-review-reason-input"
            rows={4}
            maxLength={500}
            value={reason}
            onChange={(event) => {
              setReason(event.target.value);
              if (error) setError(null);
            }}
            placeholder="Explain why this submission is being rejected..."
            className="mt-1.5 w-full resize-y rounded-control border border-border bg-canvas/60 p-3 type-small text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          {error && (
            <p
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 type-caption font-medium text-error-text"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-red-600 px-btn-x type-small font-semibold text-white transition-colors duration-200 ease-out hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <XCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Confirm Rejection</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface AdminReviewApproveDialogProps {
  record: ReviewQueueRecord | null;
  completedChecklistCount: number;
  totalChecklistCount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export function AdminReviewApproveDialog({
  record,
  completedChecklistCount,
  totalChecklistCount,
  onConfirm,
  onClose,
}: AdminReviewApproveDialogProps) {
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
      aria-labelledby="approve-review-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-success/25 bg-success-bg px-3 py-1 type-caption font-semibold text-success-text">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Approve Content (UI Simulation)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close approve confirmation dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3
          id="approve-review-dialog-title"
          className="type-h3 font-bold text-ink"
        >
          Approve {record.contentId}?
        </h3>
        <p className="mt-1 type-small font-medium text-ink-secondary">
          {record.contentTitle}
        </p>

        <div className="mt-3.5 flex items-center gap-2 rounded-control border border-success/25 bg-success-bg px-3.5 py-2.5 type-small text-success-text">
          <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="font-semibold">
            Checklist Confirmation: {completedChecklistCount} /{' '}
            {totalChecklistCount} quality checks verified
          </span>
        </div>

        <p className="mt-3 type-caption leading-relaxed text-ink-secondary">
          Confirming approval updates the mock review status to{' '}
          <span className="font-semibold text-success-text">Approved</span> in
          client-side state. Approval does not automatically publish content or
          modify learner-facing visibility.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-emerald-600 px-btn-x type-small font-semibold text-white transition-colors duration-200 ease-out hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Confirm Approval</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface AdminReviewUnsavedChangesDialogProps {
  isOpen: boolean;
  onContinueReviewing: () => void;
  onDiscardChanges: () => void;
}

export function AdminReviewUnsavedChangesDialog({
  isOpen,
  onContinueReviewing,
  onDiscardChanges,
}: AdminReviewUnsavedChangesDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onContinueReviewing();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onContinueReviewing]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="unsaved-review-changes-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onContinueReviewing}
    >
      <div
        className="w-full max-w-md rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-warning/30 bg-warning-soft px-3 py-1 type-caption font-semibold text-warning-text">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Unsaved Review Work</span>
          </span>

          <button
            type="button"
            onClick={onContinueReviewing}
            aria-label="Close unsaved changes warning"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <h3
          id="unsaved-review-changes-title"
          className="type-h3 font-bold text-ink"
        >
          Leave Review Details?
        </h3>
        <p className="mt-2 type-small text-ink-secondary">
          You have unsaved checklist updates or draft review notes that have not
          been saved yet.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border pt-4">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onContinueReviewing}
          >
            Continue Reviewing
          </Button>
          <button
            type="button"
            onClick={onDiscardChanges}
            className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-red-600 px-btn-x type-small font-semibold text-white transition-colors duration-200 ease-out hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <span>Discard Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
