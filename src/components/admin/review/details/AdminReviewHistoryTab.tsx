import {
  CheckCircle2,
  History,
  MessageSquare,
  PlayCircle,
  RotateCcw,
  Upload,
  XCircle,
} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {formatReviewTimestamp} from '@/data/adminReview';
import {REVIEW_EVENT_LABELS} from '@/data/adminReviewDetails';
import type {ReviewHistoryEvent} from '@/types/adminReview';

interface AdminReviewHistoryTabProps {
  events: ReviewHistoryEvent[];
}

const EVENT_ICON_STYLES: Record<
  ReviewHistoryEvent['action'],
  {
    Icon: typeof Upload;
    circleClass: string;
  }
> = {
  submitted: {
    Icon: Upload,
    circleClass: 'border-border bg-subtle text-ink-secondary',
  },
  start_review: {
    Icon: PlayCircle,
    circleClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  note_added: {
    Icon: MessageSquare,
    circleClass: 'border-info/25 bg-info-bg text-info-text',
  },
  request_changes: {
    Icon: RotateCcw,
    circleClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  approve: {
    Icon: CheckCircle2,
    circleClass: 'border-success/25 bg-success-bg text-success-text',
  },
  reject: {
    Icon: XCircle,
    circleClass: 'border-error/25 bg-error-bg text-error-text',
  },
};

export function AdminReviewHistoryTab({events}: AdminReviewHistoryTabProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
          <h4 className="type-small font-bold text-ink">
            Review Activity Timeline ({events.length})
          </h4>
        </div>
        <span className="type-caption text-ink-muted">
          Mock client-side timeline (not persisted to backend)
        </span>
      </div>

      {events.length === 0 ? (
        <EmptyStateCard
          variant="inline"
          icon={<History className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No History Recorded"
          description="Submission and review workflow events will appear here."
        />
      ) : (
        <ol className="flex flex-col">
          {events.map((event, idx) => {
            const {Icon, circleClass} = EVENT_ICON_STYLES[event.action];
            const isLast = idx === events.length - 1;
            const formatted = formatReviewTimestamp(event.createdAt);

            return (
              <li
                key={event.id}
                className={`relative flex items-start gap-3.5 ${isLast ? '' : 'pb-5'}`}
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-9 bottom-0 left-4.5 w-px bg-border"
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border ${circleClass}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </span>

                <div className="min-w-0 flex-1 rounded-control border border-border bg-canvas/55 px-3.5 py-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="type-small font-semibold text-ink">
                      {REVIEW_EVENT_LABELS[event.action]}
                    </p>
                    <span className="font-mono type-caption tabular-nums text-ink-muted">
                      {formatted.full}
                    </span>
                  </div>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    Actor: <strong className="text-ink">{event.actorName}</strong>
                  </p>
                  {event.description && (
                    <p className="mt-1.5 whitespace-pre-line type-small text-ink">
                      {event.description}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
