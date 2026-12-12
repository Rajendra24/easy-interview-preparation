'use client';

import {CheckCircle2, Layers, Lightbulb, XCircle} from 'lucide-react';
import {CodeSnippetBox} from '@/components/practice/test/CodeSnippetBox';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {
  WeakAreaPracticeAnswer,
  WeakPracticeQuestion,
} from '@/types/revision';
import {AnswerOptions} from './AnswerOptions';
import {QuestionNavigation} from './QuestionNavigation';

interface PracticeQuestionCardProps {
  activeTitle: string;
  question: WeakPracticeQuestion;
  questionIndex: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  savedAnswer: WeakAreaPracticeAnswer | null;
  showExplanation: boolean;
  isMarkedForRevision: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleExplanation: () => void;
  onToggleMarkForRevision: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function PracticeQuestionCard({
  activeTitle,
  question,
  questionIndex,
  totalQuestions,
  attemptedCount,
  correctCount,
  savedAnswer,
  showExplanation,
  isMarkedForRevision,
  onSelectOption,
  onToggleExplanation,
  onToggleMarkForRevision,
  onPrevious,
  onNext,
}: PracticeQuestionCardProps) {
  const isSubmitted = Boolean(savedAnswer);
  const progressPercent =
    totalQuestions > 0 ? Math.round((attemptedCount / totalQuestions) * 100) : 0;

  return (
    <section
      aria-labelledby="practice-questions-heading"
      className="flex flex-col gap-5 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-3 border-b border-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Layers
              className="h-icon-sm w-icon-sm shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h2
              id="practice-questions-heading"
              className="truncate type-h4 text-ink"
            >
              Practice Questions &ndash; {activeTitle}
            </h2>
          </div>

          <span className="rounded-control border border-brand/25 bg-brand-soft px-3 py-1 font-mono type-caption font-bold text-brand tabular-nums whitespace-nowrap">
            Q {questionIndex + 1} of {totalQuestions}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 type-caption text-ink-secondary">
          <span>
            Progress:{' '}
            <strong className="font-mono text-ink tabular-nums">
              {attemptedCount}/{totalQuestions}
            </strong>{' '}
            answered
            {attemptedCount > 0 && (
              <>
                {' '}
                &middot;{' '}
                <strong className="font-mono text-success-text tabular-nums">
                  {correctCount} correct
                </strong>
              </>
            )}
          </span>
          <span className="font-medium text-brand">
            {question.weakTopicTitle}
          </span>
        </div>

        <ProgressBar value={progressPercent} tone="secondary" showValue={false} />
      </div>

      {/* Question Prompt */}
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-soft font-mono type-small font-bold text-brand tabular-nums"
        >
          Q{questionIndex + 1}
        </span>
        <p className="pt-1 type-h4 text-ink">{question.question}</p>
      </div>

      {/* Optional Code Snippet */}
      {question.codeSnippet && (
        <CodeSnippetBox code={question.codeSnippet} language="javascript" />
      )}

      {/* Multiple Choice Options */}
      <AnswerOptions
        questionId={question.id}
        options={question.options}
        selectedOptionId={savedAnswer?.selectedOptionId ?? null}
        correctOptionId={question.correctOptionId}
        isSubmitted={isSubmitted}
        onSelectOption={onSelectOption}
      />

      {/* Immediate Answer Result Feedback */}
      {savedAnswer && (
        <div
          role="status"
          className={[
            'flex items-start gap-2.5 rounded-card-compact border p-3.5 type-small',
            savedAnswer.isCorrect
              ? 'border-success/30 bg-success-bg text-success-text'
              : 'border-error/30 bg-error-bg text-error-text',
          ].join(' ')}
        >
          {savedAnswer.isCorrect ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          )}
          <span className="font-semibold">
            {savedAnswer.isCorrect
              ? 'Correct answer! Great job reinforcing this concept.'
              : `Not quite right — Option ${question.correctOptionId.toUpperCase()} is the correct answer.`}
          </span>
        </div>
      )}

      {/* Expandable Explanation Panel */}
      {showExplanation && (
        <div className="flex items-start gap-3 rounded-card-compact border border-brand/25 bg-brand-soft/50 p-4">
          <Lightbulb
            className="mt-0.5 h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="type-small font-bold text-ink">
              Explanation (Correct: Option{' '}
              {question.correctOptionId.toUpperCase()})
            </p>
            <p className="mt-1 type-small text-ink-secondary">
              {question.explanation}
            </p>
          </div>
        </div>
      )}

      {/* Bottom Controls */}
      <QuestionNavigation
        showExplanation={showExplanation}
        isMarkedForRevision={isMarkedForRevision}
        isFirst={questionIndex === 0}
        isLast={questionIndex === totalQuestions - 1}
        onToggleExplanation={onToggleExplanation}
        onToggleMarkForRevision={onToggleMarkForRevision}
        onPrevious={onPrevious}
        onNext={onNext}
      />
    </section>
  );
}
