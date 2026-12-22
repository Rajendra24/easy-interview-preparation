import {
  CheckCircle2,
  Clock,
  Layers,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {computeReviewQueueStats} from '@/data/adminReview';
import type {ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewSummaryCardsProps {
  records: ReviewQueueRecord[];
}

export function AdminReviewSummaryCards({
  records,
}: AdminReviewSummaryCardsProps) {
  const stats = computeReviewQueueStats(records);

  const cards = [
    {
      id: 'total',
      label: 'Total Reviews',
      value: stats.totalReviews,
      Icon: Layers,
      cardClass: 'border-brand/20 bg-brand-soft',
      iconClass: 'bg-brand/15 text-brand',
      valueClass: 'text-brand',
    },
    {
      id: 'pending',
      label: 'Pending',
      value: stats.pendingCount,
      Icon: Clock,
      cardClass: 'border-warning/25 bg-warning-soft',
      iconClass: 'bg-warning/15 text-warning-text',
      valueClass: 'text-warning-text',
    },
    {
      id: 'in-review',
      label: 'In Review',
      value: stats.inReviewCount,
      Icon: RefreshCw,
      cardClass: 'border-brand/20 bg-brand-soft',
      iconClass: 'bg-brand/15 text-brand',
      valueClass: 'text-brand',
    },
    {
      id: 'approved',
      label: 'Approved',
      value: stats.approvedCount,
      Icon: CheckCircle2,
      cardClass: 'border-success/20 bg-success-bg',
      iconClass: 'bg-success/15 text-success-text',
      valueClass: 'text-success-text',
    },
    {
      id: 'rejected',
      label: 'Rejected',
      value: stats.rejectedCount,
      Icon: XCircle,
      cardClass: 'border-error/20 bg-error-bg',
      iconClass: 'bg-error/15 text-error-text',
      valueClass: 'text-error-text',
    },
  ] as const;

  return (
    <section aria-label="Review queue summary statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {cards.map(({id, label, value, Icon, cardClass, iconClass, valueClass}) => (
          <div
            key={id}
            className={`flex items-center gap-3.5 rounded-card border p-4 shadow-card transition-colors duration-200 ease-out sm:p-5 ${cardClass}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-pill ${iconClass}`}
            >
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.9} />
            </span>

            <div className="min-w-0">
              <p className="type-caption font-semibold text-ink-secondary">
                {label}
              </p>
              <p
                className={`mt-1 type-h2 font-bold leading-none tabular-nums ${valueClass}`}
              >
                {value.toLocaleString('en-US')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
