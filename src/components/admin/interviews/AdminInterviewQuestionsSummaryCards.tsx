import {
  Archive,
  CheckCircle2,
  Eye,
  FileText,
  MessageSquareText,
} from 'lucide-react';
import type {InterviewQuestion} from '@/types/adminInterviewQuestions';

interface AdminInterviewQuestionsSummaryCardsProps {
  questions: InterviewQuestion[];
}

function formatShareOfTotal(count: number, total: number): string {
  if (total === 0) return '0.0% of total';
  return `${((count / total) * 100).toFixed(1)}% of total`;
}

export function AdminInterviewQuestionsSummaryCards({
  questions,
}: AdminInterviewQuestionsSummaryCardsProps) {
  const totalCount = questions.length;
  const publishedCount = questions.filter(
    (item) => item.status === 'published',
  ).length;
  const draftCount = questions.filter((item) => item.status === 'draft').length;
  const inReviewCount = questions.filter(
    (item) => item.status === 'in_review',
  ).length;
  const archivedCount = questions.filter(
    (item) => item.status === 'archived',
  ).length;

  const cards = [
    {
      id: 'total',
      label: 'Total Questions',
      value: totalCount,
      subtitle: 'All interview questions',
      Icon: MessageSquareText,
      cardClass: 'border-brand/20 bg-brand-soft',
      iconClass: 'bg-brand/15 text-brand',
    },
    {
      id: 'published',
      label: 'Published',
      value: publishedCount,
      subtitle: formatShareOfTotal(publishedCount, totalCount),
      Icon: CheckCircle2,
      cardClass: 'border-success/20 bg-success-bg',
      iconClass: 'bg-success/15 text-success-text',
    },
    {
      id: 'draft',
      label: 'Draft',
      value: draftCount,
      subtitle: formatShareOfTotal(draftCount, totalCount),
      Icon: FileText,
      cardClass: 'border-warning/25 bg-warning-soft',
      iconClass: 'bg-warning/15 text-warning-text',
    },
    {
      id: 'in-review',
      label: 'In Review',
      value: inReviewCount,
      subtitle: formatShareOfTotal(inReviewCount, totalCount),
      Icon: Eye,
      cardClass: 'border-brand-secondary/25 bg-secondary-soft',
      iconClass: 'bg-brand-secondary/15 text-brand-secondary-text',
    },
    {
      id: 'archived',
      label: 'Archived',
      value: archivedCount,
      subtitle: formatShareOfTotal(archivedCount, totalCount),
      Icon: Archive,
      cardClass: 'border-border bg-subtle/70',
      iconClass: 'bg-surface text-ink-secondary',
    },
  ] as const;

  return (
    <section aria-label="Interview questions summary statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {cards.map(({id, label, value, subtitle, Icon, cardClass, iconClass}) => (
          <div
            key={id}
            className={`flex items-center gap-3.5 rounded-card border p-4 shadow-card transition-colors duration-200 ease-out sm:p-5 ${cardClass}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${iconClass}`}
            >
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.9} />
            </span>

            <div className="min-w-0">
              <p className="truncate type-caption font-semibold text-ink-secondary">
                {label}
              </p>
              <p className="mt-1 type-h2 font-bold leading-none tabular-nums text-ink">
                {value.toLocaleString('en-US')}
              </p>
              <p className="mt-1.5 truncate type-caption text-ink-muted">
                {subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
