'use client';

import {
  AlertCircle,
  CheckSquare,
  Info,
  MessageSquare,
  Send,
} from 'lucide-react';
import {
  ReviewContentTypeBadge,
  ReviewPriorityBadge,
  ReviewStatusBadge,
  SubmitterAvatar,
} from '@/components/admin/review/AdminReviewBadges';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {formatReviewTimestamp} from '@/data/adminReview';
import {
  REVIEW_CHECKLIST_ITEMS,
  countCompletedChecklistItems,
  isReviewChecklistComplete,
} from '@/data/adminReviewDetails';
import type {ReviewChecklist, ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewRightPanelsProps {
  record: ReviewQueueRecord;
  checklist: ReviewChecklist;
  onToggleChecklistItem: (key: keyof ReviewChecklist) => void;
  noteInput: string;
  onNoteInputChange: (value: string) => void;
  noteValidationError: string | null;
  onSaveNote: () => void;
}

const MAX_NOTE_LENGTH = 500;

export function AdminReviewRightPanels({
  record,
  checklist,
  onToggleChecklistItem,
  noteInput,
  onNoteInputChange,
  noteValidationError,
  onSaveNote,
}: AdminReviewRightPanelsProps) {
  const formattedSubmitted = formatReviewTimestamp(record.submittedAt);
  const completedCount = countCompletedChecklistItems(checklist);
  const totalChecks = REVIEW_CHECKLIST_ITEMS.length;
  const allComplete = isReviewChecklistComplete(checklist);
  const isTerminal =
    record.reviewStatus === 'approved' || record.reviewStatus === 'rejected';

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Review Summary */}
      <DashboardCard>
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <Info className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 font-bold text-ink">Review Summary</h3>
        </div>

        <dl className="mt-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Content ID</dt>
            <dd className="font-mono type-small font-semibold tabular-nums text-ink">
              {record.contentId}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Content Type</dt>
            <dd>
              <ReviewContentTypeBadge type={record.contentType} />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Priority</dt>
            <dd>
              <ReviewPriorityBadge priority={record.priority} />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Review Status</dt>
            <dd>
              <ReviewStatusBadge status={record.reviewStatus} />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Submitted By</dt>
            <dd className="flex items-center gap-2">
              <SubmitterAvatar name={record.submittedByName} />
              <span className="type-small font-medium text-ink">
                {record.submittedByName}
              </span>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-small text-ink-secondary">Submitted On</dt>
            <dd className="font-mono type-caption font-medium tabular-nums text-ink">
              {formattedSubmitted.full}
            </dd>
          </div>
        </dl>
      </DashboardCard>

      {/* 2. Review Checklist */}
      <DashboardCard>
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
            >
              <CheckSquare className="h-4 w-4" strokeWidth={2} />
            </span>
            <h3 className="type-h4 font-bold text-ink">Review Checklist</h3>
          </div>

          <span
            className={[
              'rounded-pill border px-2 py-0.5 font-mono type-caption font-semibold tabular-nums',
              allComplete
                ? 'border-success/25 bg-success-bg text-success-text'
                : 'border-border bg-canvas text-ink-secondary',
            ].join(' ')}
          >
            {completedCount} / {totalChecks}
          </span>
        </div>

        <ul className="mt-3 divide-y divide-border">
          {REVIEW_CHECKLIST_ITEMS.map((item) => {
            const checked = checklist[item.key];
            const inputId = `review-check-${item.key}`;

            return (
              <li key={item.key} className="py-2.5 first:pt-1 last:pb-1">
                <label
                  htmlFor={inputId}
                  className={[
                    'flex items-start gap-2.5 rounded-control py-0.5 transition-colors',
                    isTerminal ? 'cursor-default' : 'cursor-pointer',
                  ].join(' ')}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={checked}
                    disabled={isTerminal}
                    onChange={() => onToggleChecklistItem(item.key)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-border accent-emerald-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                  />
                  <span
                    className={[
                      'type-small leading-snug',
                      checked ? 'font-medium text-ink' : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    {item.label}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        {!isTerminal && !allComplete && (
          <p className="mt-3 rounded-control border border-border bg-canvas/60 px-3 py-2 type-caption text-ink-secondary">
            Complete all {totalChecks} quality checks before approving this
            submission.
          </p>
        )}
      </DashboardCard>

      {/* 3. Add Review Notes */}
      <DashboardCard>
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 font-bold text-ink">Add Review Notes</h3>
        </div>

        <div className="mt-3.5 flex flex-col gap-2.5">
          <label htmlFor="admin-review-note-textarea" className="sr-only">
            Add review notes
          </label>
          <textarea
            id="admin-review-note-textarea"
            rows={4}
            maxLength={MAX_NOTE_LENGTH}
            value={noteInput}
            onChange={(event) =>
              onNoteInputChange(event.target.value.slice(0, MAX_NOTE_LENGTH))
            }
            placeholder="Add your review comments, feedback or reasons for changes..."
            className="w-full resize-y rounded-control border border-border bg-canvas/60 p-3 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out hover:border-brand/50 focus-visible:border-brand focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />

          {noteValidationError && (
            <p
              role="alert"
              className="inline-flex items-center gap-1.5 type-caption font-medium text-error-text"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{noteValidationError}</span>
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="font-mono type-caption tabular-nums text-ink-muted">
              {noteInput.length} / {MAX_NOTE_LENGTH}
            </span>

            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onSaveNote}
              leftIcon={
                <Send className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
              }
            >
              Save Note
            </Button>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
