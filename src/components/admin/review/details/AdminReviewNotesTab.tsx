import {MessageSquare} from 'lucide-react';
import {SubmitterAvatar} from '@/components/admin/review/AdminReviewBadges';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {formatReviewTimestamp} from '@/data/adminReview';
import {REVIEW_EVENT_LABELS} from '@/data/adminReviewDetails';
import type {ReviewAction, ReviewNote} from '@/types/adminReview';

interface AdminReviewNotesTabProps {
  notes: ReviewNote[];
}

const ACTION_BADGE_CLASSES: Record<ReviewAction, string> = {
  start_review: 'border-brand/25 bg-brand-soft text-brand',
  request_changes: 'border-warning/30 bg-warning-soft text-warning-text',
  approve: 'border-success/25 bg-success-bg text-success-text',
  reject: 'border-error/25 bg-error-bg text-error-text',
};

export function AdminReviewNotesTab({notes}: AdminReviewNotesTabProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
          <h4 className="type-small font-bold text-ink">
            Review Notes ({notes.length})
          </h4>
        </div>
        <span className="type-caption text-ink-muted">
          Client-side session notes
        </span>
      </div>

      {notes.length === 0 ? (
        <EmptyStateCard
          variant="inline"
          icon={<MessageSquare className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No Review Notes Yet"
          description="Review comments and feedback will appear here."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {notes.map((note) => {
            const formattedDate = formatReviewTimestamp(note.createdAt);
            return (
              <li
                key={note.id}
                className="rounded-card-compact border border-border bg-canvas/55 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <SubmitterAvatar name={note.reviewerName} />
                    <div>
                      <p className="type-small font-semibold text-ink">
                        {note.reviewerName}
                      </p>
                      <p className="font-mono type-caption text-ink-muted">
                        {note.id} · {formattedDate.full}
                      </p>
                    </div>
                  </div>

                  {note.action && (
                    <span
                      className={`inline-flex items-center rounded-pill border px-2.5 py-0.5 type-caption font-semibold ${ACTION_BADGE_CLASSES[note.action]}`}
                    >
                      {REVIEW_EVENT_LABELS[note.action]}
                    </span>
                  )}
                </div>

                <p className="mt-3 whitespace-pre-line type-small leading-relaxed text-ink">
                  {note.text}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
