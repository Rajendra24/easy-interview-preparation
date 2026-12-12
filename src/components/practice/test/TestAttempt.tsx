'use client';

import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  LayoutGrid,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {getTotalMarks, isQuestionAnswered} from '@/lib/practiceScoring';
import type {
  PracticeTestDefinition,
  QuestionAnswerValue,
  TestAttempt,
} from '@/types/practice';
import {ConfirmationDialog} from './ConfirmationDialog';
import {QuestionPalette} from './QuestionPalette';
import {getQuestionTypeLabel, QuestionRenderer} from './QuestionRenderer';
import {TestBreadcrumbHeader} from './TestBreadcrumbHeader';
import {TestDetails} from './TestDetails';
import {TestProgress} from './TestProgress';
import {TestTimer} from './TestTimer';

interface TestAttemptProps {
  test: PracticeTestDefinition;
  initialAttempt: TestAttempt;
  onSaveAttempt: (attempt: TestAttempt) => void;
  onSubmitAttempt: (attempt: TestAttempt) => void;
}

export function TestAttempt({
  test,
  initialAttempt,
  onSaveAttempt,
  onSubmitAttempt,
}: TestAttemptProps) {
  const [attempt, setAttempt] = useState<TestAttempt>(initialAttempt);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [autoSavedLabel, setAutoSavedLabel] = useState<string>('Auto-saved');

  const attemptRef = useRef<TestAttempt>(attempt);
  const hasAutoSubmittedRef = useRef(false);

  useEffect(() => {
    attemptRef.current = attempt;
  }, [attempt]);

  // Countdown timer synced every second + auto-submit when timer expires
  useEffect(() => {
    const interval = window.setInterval(() => {
      setAttempt((prev) => {
        if (prev.remainingSeconds <= 1) {
          const finished: TestAttempt = {...prev, remainingSeconds: 0};
          if (!hasAutoSubmittedRef.current) {
            hasAutoSubmittedRef.current = true;
            window.setTimeout(() => onSubmitAttempt(finished), 0);
          }
          return finished;
        }
        return {...prev, remainingSeconds: prev.remainingSeconds - 1};
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [onSubmitAttempt]);

  // Periodically persist remaining timer and always save on unmount
  useEffect(() => {
    const persistInterval = window.setInterval(() => {
      onSaveAttempt(attemptRef.current);
    }, 5000);

    return () => {
      window.clearInterval(persistInterval);
      if (!hasAutoSubmittedRef.current) {
        onSaveAttempt(attemptRef.current);
      }
    };
  }, [onSaveAttempt]);

  // Close mobile palette drawer with Escape
  useEffect(() => {
    if (!mobilePaletteOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobilePaletteOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobilePaletteOpen]);

  const totalQuestions = test.questions.length;
  const totalMarks = getTotalMarks(test);
  const safeIndex = Math.max(
    0,
    Math.min(attempt.currentQuestionIndex, totalQuestions - 1),
  );
  const currentQuestion = test.questions[safeIndex];
  const answeredCount = test.questions.filter((q) =>
    isQuestionAnswered(attempt.answers[q.id]),
  ).length;
  const currentQuestionAnswered = currentQuestion
    ? isQuestionAnswered(attempt.answers[currentQuestion.id])
    : false;
  const progressPercent =
    totalQuestions > 0 ? Math.round(((safeIndex + 1) / totalQuestions) * 100) : 0;

  function updateAttemptAndSave(updater: (prev: TestAttempt) => TestAttempt) {
    const next = updater(attemptRef.current);
    attemptRef.current = next;
    setAttempt(next);
    onSaveAttempt(next);
  }

  function handleAnswerChange(nextValue: QuestionAnswerValue) {
    if (!currentQuestion) return;
    setAutoSavedLabel('Answer auto-saved');
    updateAttemptAndSave((prev) => {
      const nextCodingPassed = prev.codingPassed
        ? {...prev.codingPassed}
        : undefined;
      if (nextCodingPassed) {
        delete nextCodingPassed[currentQuestion.id];
      }
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [currentQuestion.id]: nextValue,
        },
        codingPassed: nextCodingPassed,
      };
    });
  }

  function handleCodingVerification(passed: boolean) {
    if (!currentQuestion) return;
    setAutoSavedLabel(
      passed ? 'All test cases passed & saved' : 'Test run checked & saved',
    );
    updateAttemptAndSave((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQuestion.id]:
          prev.answers[currentQuestion.id] ??
          currentQuestion.codeChallenge?.starterCode ??
          '',
      },
      codingPassed: {
        ...(prev.codingPassed ?? {}),
        [currentQuestion.id]: passed,
      },
    }));
  }

  function handleClearAnswer() {
    if (!currentQuestion) return;
    updateAttemptAndSave((prev) => {
      const nextAnswers = {...prev.answers};
      delete nextAnswers[currentQuestion.id];
      const nextCodingPassed = prev.codingPassed
        ? {...prev.codingPassed}
        : undefined;
      if (nextCodingPassed) {
        delete nextCodingPassed[currentQuestion.id];
      }
      return {...prev, answers: nextAnswers, codingPassed: nextCodingPassed};
    });
    setAutoSavedLabel('Answer cleared');
  }

  function handleSelectQuestion(index: number) {
    const clamped = Math.max(0, Math.min(index, totalQuestions - 1));
    updateAttemptAndSave((prev) => ({
      ...prev,
      currentQuestionIndex: clamped,
    }));
    setMobilePaletteOpen(false);
  }

  function handleConfirmSubmit() {
    hasAutoSubmittedRef.current = true;
    setConfirmOpen(false);
    onSubmitAttempt(attemptRef.current);
  }

  const isFirstQuestion = safeIndex === 0;
  const isLastQuestion = safeIndex === totalQuestions - 1;

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb */}
      <TestBreadcrumbHeader
        subjectName={test.subjectName}
        testTitle={test.title}
      />

      {/* Top Sticky-Friendly Test Header Bar */}
      <header className="flex flex-col gap-4 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet lg:px-card-desktop">
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-small font-bold text-warning-text"
          >
            {test.subjectCode}
          </span>
          <div className="min-w-0">
            <h1 className="type-h3 text-ink truncate">{test.title}</h1>
            <p className="mt-0.5 type-small text-ink-secondary tabular-nums">
              Question {safeIndex + 1} of {totalQuestions}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          <TestTimer remainingSeconds={attempt.remainingSeconds} />

          {/* Mobile/Tablet Palette Drawer Trigger */}
          <Button
            variant="secondary"
            size="md"
            onClick={() => setMobilePaletteOpen(true)}
            leftIcon={<LayoutGrid className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />}
            className="lg:hidden"
          >
            Palette ({answeredCount}/{totalQuestions})
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={() => setConfirmOpen(true)}
            leftIcon={<ClipboardCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            Submit Test
          </Button>
        </div>
      </header>

      {/* Main Responsive Workspace: Primary Question Column + Desktop Right Rail */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        {/* Primary Question Card */}
        <section
          aria-label={`Question ${safeIndex + 1} of ${totalQuestions}`}
          className="flex min-w-0 flex-1 flex-col gap-field-gap rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
        >
          {/* Question Number + Type & Marks Meta */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <p className="type-h4 text-ink tabular-nums">
                  Question {safeIndex + 1} of {totalQuestions}
                </p>
                <span className="type-caption text-ink-muted">
                  &bull; {currentQuestion.topic}
                </span>
              </div>

              <span className="inline-flex items-center rounded-control bg-brand-soft px-3 py-1 type-caption font-semibold text-brand whitespace-nowrap">
                {getQuestionTypeLabel(currentQuestion.type)} &bull;{' '}
                {currentQuestion.marks} Marks
              </span>
            </div>

            <ProgressBar
              value={progressPercent}
              tone="secondary"
              showValue={false}
            />
          </div>

          {/* Interactive Question Content */}
          {currentQuestion && (
            <QuestionRenderer
              question={currentQuestion}
              value={attempt.answers[currentQuestion.id]}
              onChange={handleAnswerChange}
              onCodingVerification={handleCodingVerification}
            />
          )}

          {/* Auto-Save Status + Clear Answer */}
          <div className="flex flex-wrap items-center justify-between gap-2 type-caption text-ink-muted">
            <span className="inline-flex items-center gap-1.5 text-success-text">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{autoSavedLabel}</span>
            </span>

            {currentQuestionAnswered && (
              <button
                type="button"
                onClick={handleClearAnswer}
                className="rounded-control px-2 py-1 font-semibold text-ink-secondary hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Clear Answer
              </button>
            )}
          </div>

          {/* Previous / Next Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <Button
              variant="secondary"
              size="md"
              disabled={isFirstQuestion}
              onClick={() => handleSelectQuestion(safeIndex - 1)}
              leftIcon={<ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            >
              Previous
            </Button>

            {isLastQuestion ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setConfirmOpen(true)}
                rightIcon={<ClipboardCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
              >
                Finish &amp; Submit
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => handleSelectQuestion(safeIndex + 1)}
                rightIcon={<ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
              >
                Next Question
              </Button>
            )}
          </div>
        </section>

        {/* Desktop Right Side Panel */}
        <aside
          aria-label="Question palette and test summary"
          className="hidden lg:flex lg:w-80 lg:shrink-0 lg:flex-col lg:gap-field-gap"
        >
          <QuestionPalette
            questions={test.questions}
            currentIndex={safeIndex}
            answers={attempt.answers}
            onSelectQuestion={handleSelectQuestion}
          />

          <TestProgress
            answeredCount={answeredCount}
            totalQuestions={totalQuestions}
          />

          <TestDetails
            mode="attempt"
            totalQuestions={totalQuestions}
            totalMarks={totalMarks}
            durationMinutes={test.durationMinutes}
            remainingSeconds={attempt.remainingSeconds}
            attemptNumber={attempt.attemptNumber}
          />
        </aside>
      </div>

      {/* Mobile & Tablet Collapsible Question Palette Drawer */}
      {mobilePaletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Question palette drawer"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setMobilePaletteOpen(false)}
            aria-hidden="true"
          />

          <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-l border-border bg-canvas p-card-mobile shadow-card sm:p-card-tablet">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="type-h4 text-ink">Question Palette</h2>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                aria-label="Close question palette"
                className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-1 flex-col gap-field-gap overflow-y-auto pb-4">
              <div className="rounded-card border border-border bg-surface p-card-mobile shadow-card">
                <QuestionPalette
                  questions={test.questions}
                  currentIndex={safeIndex}
                  answers={attempt.answers}
                  onSelectQuestion={handleSelectQuestion}
                  embedded
                />
              </div>

              <TestProgress
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
              />

              <TestDetails
                mode="attempt"
                totalQuestions={totalQuestions}
                totalMarks={totalMarks}
                durationMinutes={test.durationMinutes}
                remainingSeconds={attempt.remainingSeconds}
                attemptNumber={attempt.attemptNumber}
              />
            </div>
          </aside>
        </div>
      )}

      {/* Submit Test Confirmation Modal */}
      <ConfirmationDialog
        open={confirmOpen}
        title="Submit Practice Test?"
        description="Once submitted, you can review your score, topic breakdown, and detailed explanations."
        answeredCount={answeredCount}
        totalQuestions={totalQuestions}
        remainingSeconds={attempt.remainingSeconds}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
