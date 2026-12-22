'use client';

import {useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Clock,
  Code2,
  HelpCircle,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {InterviewQuestionPreview} from '@/types/interview';

interface InterviewQuestionsPreviewCardProps {
  title: string;
  areaId: 'interview-questions' | 'coding-practice';
  questions: InterviewQuestionPreview[];
  searchQuery: string;
  onSelectQuestion: (item: InterviewQuestionPreview) => void;
  onClearSearch: () => void;
}

const INITIAL_VISIBLE_COUNT = 4;

export function InterviewQuestionsPreviewCard({
  title,
  areaId,
  questions,
  searchQuery,
  onSelectQuestion,
  onClearSearch,
}: InterviewQuestionsPreviewCardProps) {
  const [showAll, setShowAll] = useState(false);
  const HeaderIcon = areaId === 'coding-practice' ? Code2 : HelpCircle;
  const hasSearch = searchQuery.trim().length > 0;

  const displayedQuestions =
    hasSearch || showAll
      ? questions
      : questions.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = !hasSearch && questions.length > INITIAL_VISIBLE_COUNT;

  return (
    <DashboardCard
      id="interview-questions-list"
      title={title}
      icon={<HeaderIcon className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        hasMore ? (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-caption font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>
              {showAll
                ? 'Show less'
                : `View all (${questions.length})`}
            </span>
            {showAll ? (
              <ChevronUp className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        ) : undefined
      }
    >
      {displayedQuestions.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {displayedQuestions.map((item) => {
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
                    <span aria-hidden="true">·</span>
                    {item.status === 'practiced' && (
                      <span className="inline-flex items-center gap-1 font-medium text-success-text">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Practiced</span>
                      </span>
                    )}
                    {item.status === 'in-progress' && (
                      <span className="inline-flex items-center gap-1 font-medium text-brand">
                        <CircleDot className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>In Progress</span>
                      </span>
                    )}
                    {item.status === 'not-started' && (
                      <span className="inline-flex items-center gap-1 font-medium text-ink-muted">
                        <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Not Started</span>
                      </span>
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
      ) : hasSearch ? (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No interview questions matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for another keyword or clear your search query.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      ) : (
        <EmptyStateCard
          icon={<HeaderIcon className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No interview questions available for the selected subject."
          description={
            areaId === 'coding-practice'
              ? 'Coding practice problems for this subject will appear here once published.'
              : 'Published interview questions for this subject will appear here once available.'
          }
        />
      )}
    </DashboardCard>
  );
}

