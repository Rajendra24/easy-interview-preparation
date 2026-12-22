'use client';

import {
  BookOpen,
  CircleDot,
  Clock,
  MessageSquareText,
  PlayCircle,
} from 'lucide-react';
import {
  ReviewPriorityBadge,
  ReviewStatusBadge,
} from '@/components/admin/review/AdminReviewBadges';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  REVIEW_CONTENT_TYPE_LABELS,
  formatReviewTimestamp,
} from '@/data/adminReview';
import type {ReviewContentType, ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewContentSummaryCardProps {
  record: ReviewQueueRecord;
  onRequestStartReview: () => void;
}

const CONTENT_TYPE_ICON_CONFIG: Record<
  ReviewContentType,
  {
    Icon: typeof BookOpen;
    tileClass: string;
  }
> = {
  lesson: {
    Icon: BookOpen,
    tileClass:
      'border-purple-500/25 bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300',
  },
  practice_question: {
    Icon: CircleDot,
    tileClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  interview_question: {
    Icon: MessageSquareText,
    tileClass:
      'border-indigo-500/25 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
};

export function AdminReviewContentSummaryCard({
  record,
  onRequestStartReview,
}: AdminReviewContentSummaryCardProps) {
  const {Icon, tileClass} = CONTENT_TYPE_ICON_CONFIG[record.contentType];
  const formattedSubmitted = formatReviewTimestamp(record.submittedAt);

  return (
    <DashboardCard>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <span
            aria-hidden="true"
            className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-card border ${tileClass}`}
          >
            <Icon className="h-7 w-7" strokeWidth={1.85} />
          </span>

          <div className="min-w-0">
            <h3 className="type-h2 font-bold text-ink">{record.contentTitle}</h3>

            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 type-small text-ink-secondary">
              <span className="font-mono font-semibold tabular-nums text-ink">
                {record.contentId}
              </span>
              <span aria-hidden="true" className="text-ink-muted">
                |
              </span>
              <span>{REVIEW_CONTENT_TYPE_LABELS[record.contentType]}</span>
              <span aria-hidden="true" className="text-ink-muted">
                |
              </span>
              <span>Submitted by {record.submittedByName}</span>
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <ReviewPriorityBadge priority={record.priority} />
              <ReviewStatusBadge status={record.reviewStatus} />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col sm:items-end">
          <span className="type-caption font-medium text-ink-muted">
            Submitted On
          </span>
          <span className="mt-0.5 font-mono type-small font-semibold tabular-nums text-ink">
            {formattedSubmitted.full}
          </span>
        </div>
      </div>

      {/* Workflow Step Cue when record is still Pending */}
      {record.reviewStatus === 'pending' && (
        <div className="mt-4 flex flex-col gap-3 rounded-control border border-warning/30 bg-warning-soft px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-warning-text"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p className="type-caption leading-relaxed text-ink">
              <strong className="font-semibold">Pending Review:</strong> Start
              review to transition this item to{' '}
              <span className="font-semibold text-brand">In Review</span> before
              taking a final Approve or Reject decision.
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onRequestStartReview}
            leftIcon={
              <PlayCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            }
            className="self-start sm:self-auto"
          >
            Start Review
          </Button>
        </div>
      )}
    </DashboardCard>
  );
}
