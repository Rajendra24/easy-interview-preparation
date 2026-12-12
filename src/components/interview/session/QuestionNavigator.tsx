'use client';

import {Check, List} from 'lucide-react';
import type {InterviewAnswer, SelfAssessment} from '@/types/interview';

interface QuestionNavigatorProps {
  questionIds: string[];
  currentIndex: number;
  visitedQuestionIds: string[];
  answers: Record<string, InterviewAnswer>;
  assessments: Record<string, SelfAssessment>;
  onSelectQuestion: (index: number) => void;
  embedded?: boolean;
}

export function QuestionNavigator({
  questionIds,
  currentIndex,
  visitedQuestionIds,
  answers,
  assessments,
  onSelectQuestion,
  embedded = false,
}: QuestionNavigatorProps) {
  const content = (
    <>
      {!embedded && (
        <div className="flex items-center gap-2">
          <List
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="question-navigator-heading" className="type-h4 text-ink">
            Question Navigator
          </h2>
        </div>
      )}

      <div
        role="group"
        aria-label="Navigate interview questions"
        className={['grid grid-cols-5 gap-2.5', embedded ? '' : 'mt-4'].join(' ')}
      >
        {questionIds.map((questionId, index) => {
          const isCurrent = index === currentIndex;
          const isAnswered =
            (answers[questionId]?.text.trim().length ?? 0) > 0;
          const isVisited = visitedQuestionIds.includes(questionId);
          const isMarkedForRevision =
            assessments[questionId]?.markedForRevision ?? false;

          const toneClasses = isCurrent
            ? 'border-2 border-brand bg-brand-soft text-brand font-bold shadow-header'
            : isAnswered
              ? 'border border-success/40 bg-success-bg text-success-text font-semibold hover:border-success'
              : isVisited
                ? 'border border-border bg-subtle/60 text-ink font-medium hover:border-brand/40'
                : 'border border-border bg-canvas text-ink-secondary font-medium hover:border-brand/40 hover:text-ink';

          const stateDescription = isCurrent
            ? 'current'
            : isAnswered
              ? 'answered'
              : isVisited
                ? 'visited'
                : 'not visited';

          return (
            <button
              key={questionId}
              type="button"
              onClick={() => onSelectQuestion(index)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Question ${index + 1} (${stateDescription}${isMarkedForRevision ? ', marked for revision' : ''})`}
              className={`relative inline-flex h-11 w-full items-center justify-center rounded-control font-mono type-small tabular-nums transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${toneClasses}`}
            >
              <span>{index + 1}</span>

              {isAnswered && !isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-pill bg-success text-brand-accent-foreground"
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              )}

              {isMarkedForRevision && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-pill bg-warning"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3.5 type-caption text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-pill bg-success"
          />
          <span>Answered</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-pill border-2 border-brand bg-brand-soft"
          />
          <span>Current</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-pill border border-border bg-canvas"
          />
          <span>Not Visited</span>
        </span>
      </div>
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section
      aria-labelledby="question-navigator-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {content}
    </section>
  );
}
