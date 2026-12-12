'use client';

import {useMemo, useState} from 'react';
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  MinusCircle,
  Target,
  XCircle,
} from 'lucide-react';
import type {
  EvaluatedQuestionResult,
  PracticeQuestion,
} from '@/types/practice';
import {CodeSnippetBox} from './CodeSnippetBox';

type ReviewFilter = 'all' | 'correct' | 'incorrect';

interface AnswerReviewProps {
  questions: PracticeQuestion[];
  questionResults: EvaluatedQuestionResult[];
}

export function AnswerReview({
  questions,
  questionResults,
}: AnswerReviewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const questionMap = useMemo(() => {
    const map = new Map<string, PracticeQuestion>();
    for (const q of questions) {
      map.set(q.id, q);
    }
    return map;
  }, [questions]);

  const correctItems = useMemo(
    () => questionResults.filter((item) => item.status === 'correct'),
    [questionResults],
  );
  const incorrectItems = useMemo(
    () => questionResults.filter((item) => item.status !== 'correct'),
    [questionResults],
  );

  const filteredResults = useMemo(() => {
    if (filter === 'correct') return correctItems;
    if (filter === 'incorrect') return incorrectItems;
    return questionResults;
  }, [filter, correctItems, incorrectItems, questionResults]);

  // Default to the first incorrect question when available so learners immediately see actionable feedback
  const initialSelectedId =
    incorrectItems[0]?.questionId ?? questionResults[0]?.questionId ?? '';
  const [selectedQuestionId, setSelectedQuestionId] =
    useState<string>(initialSelectedId);

  const activeResult =
    filteredResults.find((item) => item.questionId === selectedQuestionId) ??
    filteredResults[0] ??
    null;
  const activeQuestion = activeResult
    ? questionMap.get(activeResult.questionId) ?? null
    : null;

  function handleChangeFilter(nextFilter: ReviewFilter) {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'correct'
        ? correctItems
        : nextFilter === 'incorrect'
          ? incorrectItems
          : questionResults;
    if (
      nextList.length > 0 &&
      !nextList.some((item) => item.questionId === selectedQuestionId)
    ) {
      setSelectedQuestionId(nextList[0].questionId);
    }
  }

  return (
    <section
      aria-labelledby="question-review-heading"
      className="flex flex-col gap-field-gap rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <FileText
            className="h-icon-md w-icon-md shrink-0 text-brand"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <h2 id="question-review-heading" className="type-h3 text-ink">
            Question Review &amp; Explanations
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter reviewed questions"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleChangeFilter('all')}
            aria-pressed={filter === 'all'}
            className={[
              'inline-flex min-h-control items-center gap-1.5 rounded-control border px-3.5 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              filter === 'all'
                ? 'border-brand bg-brand text-brand-foreground shadow-header'
                : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:text-ink',
            ].join(' ')}
          >
            <span>All Questions ({questionResults.length})</span>
          </button>

          <button
            type="button"
            onClick={() => handleChangeFilter('correct')}
            aria-pressed={filter === 'correct'}
            className={[
              'inline-flex min-h-control items-center gap-1.5 rounded-control border px-3.5 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              filter === 'correct'
                ? 'border-success bg-success-bg text-success-text'
                : 'border-border bg-surface text-ink-secondary hover:border-success/40 hover:text-success-text',
            ].join(' ')}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-success" strokeWidth={2} aria-hidden="true" />
            <span>Correct ({correctItems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => handleChangeFilter('incorrect')}
            aria-pressed={filter === 'incorrect'}
            className={[
              'inline-flex min-h-control items-center gap-1.5 rounded-control border px-3.5 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              filter === 'incorrect'
                ? 'border-error bg-error-bg text-error-text'
                : 'border-border bg-surface text-ink-secondary hover:border-error/40 hover:text-error-text',
            ].join(' ')}
          >
            <XCircle className="h-4 w-4 shrink-0 text-error" strokeWidth={2} aria-hidden="true" />
            <span>Incorrect ({incorrectItems.length})</span>
          </button>
        </div>
      </div>

      {filteredResults.length === 0 || !activeResult || !activeQuestion ? (
        <div className="rounded-card-compact border border-border bg-canvas p-6 text-center">
          <p className="type-small font-semibold text-ink">
            No questions match this filter.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Switch back to All Questions to inspect every explanation.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-field-gap lg:grid-cols-12">
          {/* Left: Question Selector List */}
          <div
            role="listbox"
            aria-label="Reviewed questions list"
            className="flex flex-col gap-2 lg:col-span-4 lg:max-h-96 lg:overflow-y-auto lg:pr-1"
          >
            {filteredResults.map((item) => {
              const isSelected = item.questionId === activeResult.questionId;
              const isCorrect = item.status === 'correct';
              const isSkipped = item.status === 'skipped';

              return (
                <button
                  key={item.questionId}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedQuestionId(item.questionId)}
                  className={[
                    'flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                    isSelected
                      ? 'border-brand bg-brand-soft/75 ring-1 ring-brand/25'
                      : 'border-border bg-surface hover:border-brand/40 hover:bg-canvas',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono type-small font-bold text-ink tabular-nums">
                      Q{item.order}
                    </span>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 type-small font-semibold text-success-text">
                        <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Correct</span>
                      </span>
                    ) : isSkipped ? (
                      <span className="inline-flex items-center gap-1.5 type-small font-semibold text-warning-text">
                        <MinusCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Skipped</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 type-small font-semibold text-error-text">
                        <XCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>

                  <ChevronRight
                    className={[
                      'h-4 w-4 shrink-0',
                      isSelected ? 'text-brand' : 'text-ink-muted',
                    ].join(' ')}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Question Review Detail + Explanation */}
          <div className="flex flex-col gap-4 lg:col-span-8">
            {/* Status-Tinted Prompt Header */}
            <div
              className={[
                'flex flex-wrap items-center justify-between gap-2 rounded-card-compact border px-4 py-3',
                activeResult.status === 'correct'
                  ? 'border-success/25 bg-success-bg'
                  : activeResult.status === 'skipped'
                    ? 'border-warning/30 bg-warning-bg'
                    : 'border-error/25 bg-error-bg',
              ].join(' ')}
            >
              <h3 className="type-small font-bold text-ink">
                Q{activeQuestion.order}. {activeQuestion.prompt}
              </h3>

              <span
                className={[
                  'inline-flex items-center rounded-control px-2.5 py-0.5 type-caption font-semibold whitespace-nowrap',
                  activeResult.status === 'correct'
                    ? 'bg-surface text-success-text'
                    : activeResult.status === 'skipped'
                      ? 'bg-surface text-warning-text'
                      : 'bg-surface text-error-text',
                ].join(' ')}
              >
                {activeResult.status === 'correct'
                  ? 'Correct'
                  : activeResult.status === 'skipped'
                    ? 'Skipped'
                    : 'Incorrect'}
              </span>
            </div>

            {/* Code + Options / Text Comparison + Explanation */}
            <div className="grid grid-cols-1 gap-field-gap xl:grid-cols-12">
              {/* Left Detail Column: Code + User Answer vs Correct */}
              <div className="flex flex-col gap-3.5 xl:col-span-7">
                {activeQuestion.codeSnippet && (
                  <CodeSnippetBox
                    code={activeQuestion.codeSnippet}
                    language={activeQuestion.codeLanguage}
                  />
                )}

                {activeQuestion.options ? (
                  <ul className="flex flex-col gap-2">
                    {activeQuestion.options.map((option) => {
                      const expectedIds =
                        activeQuestion.type === 'multiple-select'
                          ? activeQuestion.correctOptionIds ?? []
                          : activeQuestion.correctOptionId
                            ? [activeQuestion.correctOptionId]
                            : [];
                      const selectedIds = Array.isArray(activeResult.userAnswer)
                        ? activeResult.userAnswer
                        : typeof activeResult.userAnswer === 'string'
                          ? [activeResult.userAnswer]
                          : [];

                      const isCorrectOpt = expectedIds.includes(option.id);
                      const isUserPicked = selectedIds.includes(option.id);
                      const isWrongPick = isUserPicked && !isCorrectOpt;

                      return (
                        <li
                          key={option.id}
                          className={[
                            'flex items-center justify-between gap-3 rounded-control border px-3.5 py-2.5 type-small',
                            isCorrectOpt
                              ? 'border-success/40 bg-success-bg font-semibold text-ink'
                              : isWrongPick
                                ? 'border-error/40 bg-error-bg font-semibold text-ink'
                                : 'border-border bg-surface text-ink-secondary',
                          ].join(' ')}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-border bg-surface font-mono type-caption font-bold text-ink">
                              {option.label}
                            </span>
                            <span className="truncate">{option.text}</span>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            {isUserPicked && (
                              <span className="type-caption font-medium text-ink-muted">
                                Your pick
                              </span>
                            )}
                            {isCorrectOpt && (
                              <CheckCircle2
                                className="h-4 w-4 text-success"
                                strokeWidth={2.25}
                                aria-label="Correct option"
                              />
                            )}
                            {isWrongPick && (
                              <XCircle
                                className="h-4 w-4 text-error"
                                strokeWidth={2.25}
                                aria-label="Incorrect selection"
                              />
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="rounded-card-compact border border-border bg-canvas p-3.5">
                      <p className="type-caption font-semibold text-ink-secondary">
                        Your Submitted Answer
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap font-mono type-small text-ink">
                        {activeResult.userAnswerDisplay}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Detail Column: Explanation Box */}
              <div className="flex flex-col justify-between gap-4 rounded-card-compact border border-border bg-brand-soft/45 p-4 xl:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-brand">
                    <Target className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <h4 className="type-small font-bold text-ink">
                      Explanation
                    </h4>
                  </div>

                  <p className="mt-2.5 type-small text-ink-secondary leading-relaxed">
                    {activeQuestion.explanation}
                  </p>
                </div>

                <div className="rounded-control border border-success/30 bg-success-bg px-3.5 py-2.5">
                  <p className="flex items-start gap-2 type-caption font-semibold text-success-text">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>
                      Correct Answer:{' '}
                      <span className="text-ink">
                        {activeResult.correctAnswerDisplay}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
