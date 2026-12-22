import {Archive, BookOpen, FileText, Hourglass, PlayCircle} from 'lucide-react';
import type {Lesson} from '@/types/adminLessons';

interface AdminLessonsSummaryCardsProps {
  lessons: Lesson[];
}

export function AdminLessonsSummaryCards({
  lessons,
}: AdminLessonsSummaryCardsProps) {
  const totalLessons = lessons.length;
  const publishedCount = lessons.filter(
    (lesson) => lesson.status === 'published',
  ).length;
  const inReviewCount = lessons.filter(
    (lesson) => lesson.status === 'in_review',
  ).length;
  const draftCount = lessons.filter(
    (lesson) => lesson.status === 'draft',
  ).length;
  const archivedCount = lessons.filter(
    (lesson) => lesson.status === 'archived',
  ).length;

  const summaryItems = [
    {
      id: 'total-lessons',
      value: totalLessons,
      label: 'Total Lessons',
      Icon: BookOpen,
      cardClass: 'bg-brand-soft border-brand/20',
      iconClass: 'bg-brand/15 text-brand',
    },
    {
      id: 'published',
      value: publishedCount,
      label: 'Published',
      Icon: PlayCircle,
      cardClass: 'bg-success-bg border-success/20',
      iconClass: 'bg-success/15 text-success-text',
    },
    {
      id: 'in-review',
      value: inReviewCount,
      label: 'In Review',
      Icon: Hourglass,
      cardClass: 'bg-warning-soft border-warning/25',
      iconClass: 'bg-warning/15 text-warning-text',
    },
    {
      id: 'draft',
      value: draftCount,
      label: 'Draft',
      Icon: FileText,
      cardClass: 'bg-secondary-soft border-brand-secondary/25',
      iconClass: 'bg-brand-secondary/15 text-brand-secondary-text',
    },
    {
      id: 'archived',
      value: archivedCount,
      label: 'Archived',
      Icon: Archive,
      cardClass: 'bg-error-bg border-error/20',
      iconClass: 'bg-error/15 text-error-text',
    },
  ] as const;

  return (
    <section aria-label="Lessons overview summary">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {summaryItems.map(({id, value, label, Icon, cardClass, iconClass}) => (
          <div
            key={id}
            className={`flex min-h-24 items-center gap-3.5 rounded-card border p-4 shadow-card transition-colors duration-200 ease-out sm:p-5 ${cardClass}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${iconClass}`}
            >
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
            </span>

            <div className="min-w-0">
              <p className="type-h1 font-bold leading-none tabular-nums text-ink">
                {value.toLocaleString('en-US')}
              </p>
              <p className="mt-1.5 truncate type-small font-medium text-ink-secondary">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
