'use client';

import {ArrowRight, CheckCircle2, Clock, Code2, HelpCircle} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {InterviewQuestionPreview} from '@/types/interview';

interface InterviewQuestionsPreviewCardProps {
  title: string;
  areaId: 'interview-questions' | 'coding-practice';
  questions: InterviewQuestionPreview[];
  searchQuery: string;
  onSelectQuestion: (item: InterviewQuestionPreview) => void;
  onClearSearch: () => void;
}

export function InterviewQuestionsPreviewCard({
  title,
  areaId,
  questions,
  searchQuery,
  onSelectQuestion,
  onClearSearch,
}: InterviewQuestionsPreviewCardProps) {
  const HeaderIcon = areaId === 'coding-practice' ? Code2 : HelpCircle;

  return (
    <DashboardCard
      id="interview-questions-list"
      title={title}
      icon={<HeaderIcon className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      {questions.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {questions.map((item) => {
            const actionLabel =
              item.status === 'practiced'
                ? 'Review'
                : item.status === 'in-progress'
                  ? 'Continue'
                  : 'Start';

            return (
              <li
                key={item.id}
                className="flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/50 p-4 transition-colors duration-200 ease-out hover:border-brand/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <p className="type-small font-semibold text-ink">
                    {item.question}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 type-caption text-ink-muted">
                    <span>{item.topicTag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.levelLabel}</span>
                    {item.status === 'practiced' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-success-text">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span>Practiced</span>
                        </span>
                      </>
                    )}
                    {item.status === 'in-progress' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-brand">
                          <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span>In Progress</span>
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectQuestion(item)}
                  className="inline-flex min-h-control w-fit shrink-0 items-center gap-1.5 rounded-control border border-border bg-surface px-3.5 type-caption font-semibold text-brand hover:border-brand/50 hover:bg-brand-soft whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <span>{actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No interview questions matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for hoisting, closures, promises, arrays, or scope.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      )}
    </DashboardCard>
  );
}
