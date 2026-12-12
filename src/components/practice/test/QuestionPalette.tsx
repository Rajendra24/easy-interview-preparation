'use client';

import {Check, LayoutGrid} from 'lucide-react';
import {isQuestionAnswered} from '@/lib/practiceScoring';
import type {PracticeQuestion, QuestionAnswerValue} from '@/types/practice';

interface QuestionPaletteProps {
  questions: PracticeQuestion[];
  currentIndex: number;
  answers: Record<string, QuestionAnswerValue>;
  onSelectQuestion: (index: number) => void;
  embedded?: boolean;
}

export function QuestionPalette({
  questions,
  currentIndex,
  answers,
  onSelectQuestion,
  embedded = false,
}: QuestionPaletteProps) {
  const content = (
    <>
      {!embedded && (
        <div className="flex items-center gap-2">
          <LayoutGrid
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <h2 id="question-palette-heading" className="type-h4 text-ink">
            Question Palette
          </h2>
        </div>
      )}

      <div
        role="group"
        aria-label="Jump to question"
        className={[
          'grid grid-cols-5 gap-2.5',
          embedded ? '' : 'mt-4',
        ].join(' ')}
      >
        {questions.map((question, index) => {
          const isCurrent = index === currentIndex;
          const isAnswered = isQuestionAnswered(answers[question.id]);

          const buttonTone = isCurrent
            ? 'border-2 border-brand bg-brand-soft text-brand font-bold shadow-header'
            : isAnswered
              ? 'border border-success/40 bg-success-bg text-success-text font-semibold hover:border-success'
              : 'border border-border bg-canvas text-ink-secondary font-medium hover:border-brand/40 hover:text-ink';

          return (
            <button
              key={question.id}
              type="button"
              onClick={() => onSelectQuestion(index)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Question ${question.order}${isCurrent ? ' (current)' : isAnswered ? ' (answered)' : ' (not answered)'}`}
              className={`relative inline-flex h-11 w-full items-center justify-center rounded-control font-mono type-small tabular-nums transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${buttonTone}`}
            >
              <span>{question.order}</span>
              {isAnswered && !isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -bottom-1 inline-flex h-4 w-4 items-center justify-center rounded-pill bg-success text-brand-accent-foreground"
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Palette Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3.5 type-caption text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-sm border border-success/50 bg-success"
          />
          <span>Answered</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-sm border-2 border-brand bg-brand-soft"
          />
          <span>Current</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-sm border border-border bg-canvas"
          />
          <span>Not Answered</span>
        </span>
      </div>
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section
      aria-labelledby="question-palette-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {content}
    </section>
  );
}
