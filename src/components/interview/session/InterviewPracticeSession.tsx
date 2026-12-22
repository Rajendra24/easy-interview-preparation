'use client';

import Link from 'next/link';
import {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowLeft, RotateCcw, X} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {getInterviewQuestionByIdUniversal} from '@/lib/interviewQuestionBank';
import type {
  ConfidenceLevel,
  InterviewQuestion,
  InterviewSession,
  SelfAssessment,
} from '@/types/interview';
import {FinishSessionDialog} from './FinishSessionDialog';
import {InterviewQuestionCard} from './InterviewQuestionCard';
import {InterviewSessionHeader} from './InterviewSessionHeader';
import {QuestionNavigator} from './QuestionNavigator';
import {SessionDetails} from './SessionDetails';
import {SessionProgress} from './SessionProgress';
import {SessionTimer} from './SessionTimer';

interface InterviewPracticeSessionProps {
  initialSession: InterviewSession;
  onSaveSession: (session: InterviewSession) => void;
  onCompleteSession: (session: InterviewSession) => InterviewSession;
  onReconfigureSetup: () => void;
  onViewResult?: () => void;
}

const DEFAULT_ASSESSMENT: SelfAssessment = {
  confidence: null,
  markedForRevision: false,
};

export function InterviewPracticeSession({
  initialSession,
  onSaveSession,
  onCompleteSession,
  onReconfigureSetup,
  onViewResult,
}: InterviewPracticeSessionProps) {
  const [session, setSession] = useState<InterviewSession>(initialSession);
  const [revealedModelAnswers, setRevealedModelAnswers] = useState<
    Record<string, boolean>
  >({});
  const [finishDialogOpen, setFinishDialogOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const sessionRef = useRef<InterviewSession>(session);
  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const isCompleted = session.status === 'completed';

  // Countdown timer synced every second while session is in-progress
  useEffect(() => {
    if (isCompleted) return;

    const interval = window.setInterval(() => {
      setSession((prev) => {
        if (prev.status === 'completed' || prev.remainingSeconds <= 0) {
          return prev;
        }
        return {...prev, remainingSeconds: prev.remainingSeconds - 1};
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isCompleted]);

  // Periodically persist remaining timer and save on unmount
  useEffect(() => {
    const persistInterval = window.setInterval(() => {
      onSaveSession(sessionRef.current);
    }, 5000);

    return () => {
      window.clearInterval(persistInterval);
      onSaveSession(sessionRef.current);
    };
  }, [onSaveSession]);

  // Close mobile navigator drawer on Escape
  useEffect(() => {
    if (!mobileNavOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  const resolvedQuestions = useMemo<InterviewQuestion[]>(
    () =>
      session.questionIds
        .map((id) => getInterviewQuestionByIdUniversal(id))
        .filter((item): item is InterviewQuestion => Boolean(item)),
    [session.questionIds],
  );

  const totalQuestions = resolvedQuestions.length;
  const safeIndex = Math.max(
    0,
    Math.min(session.currentQuestionIndex, Math.max(0, totalQuestions - 1)),
  );
  const currentQuestion = resolvedQuestions[safeIndex] ?? null;

  const answeredCount = useMemo(
    () =>
      session.questionIds.filter(
        (id) => (session.answers[id]?.text.trim().length ?? 0) > 0,
      ).length,
    [session.answers, session.questionIds],
  );

  const confidentCount = useMemo(
    () =>
      session.questionIds.filter(
        (id) => session.assessments[id]?.confidence === 'confident',
      ).length,
    [session.assessments, session.questionIds],
  );

  const revisionCount = useMemo(
    () =>
      session.questionIds.filter(
        (id) => session.assessments[id]?.markedForRevision,
      ).length,
    [session.assessments, session.questionIds],
  );

  function updateSessionAndPersist(
    updater: (prev: InterviewSession) => InterviewSession,
  ) {
    const next = updater(sessionRef.current);
    sessionRef.current = next;
    setSession(next);
    onSaveSession(next);
  }

  function handleSelectQuestion(index: number) {
    const clamped = Math.max(0, Math.min(index, totalQuestions - 1));
    const targetQuestionId = session.questionIds[clamped];

    updateSessionAndPersist((prev) => ({
      ...prev,
      currentQuestionIndex: clamped,
      visitedQuestionIds:
        targetQuestionId && !prev.visitedQuestionIds.includes(targetQuestionId)
          ? [...prev.visitedQuestionIds, targetQuestionId]
          : prev.visitedQuestionIds,
    }));
    setMobileNavOpen(false);
  }

  function handleAnswerChange(nextText: string) {
    if (!currentQuestion) return;
    const questionId = currentQuestion.id;

    updateSessionAndPersist((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: {
          questionId,
          text: nextText,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }

  function handleSelectConfidence(level: ConfidenceLevel) {
    if (!currentQuestion) return;
    const questionId = currentQuestion.id;

    updateSessionAndPersist((prev) => {
      const currentAssessment = prev.assessments[questionId] ?? DEFAULT_ASSESSMENT;
      return {
        ...prev,
        assessments: {
          ...prev.assessments,
          [questionId]: {
            ...currentAssessment,
            confidence: level,
          },
        },
      };
    });
  }

  function handleToggleRevisionFlag() {
    if (!currentQuestion) return;
    const questionId = currentQuestion.id;

    updateSessionAndPersist((prev) => {
      const currentAssessment = prev.assessments[questionId] ?? DEFAULT_ASSESSMENT;
      return {
        ...prev,
        assessments: {
          ...prev.assessments,
          [questionId]: {
            ...currentAssessment,
            markedForRevision: !currentAssessment.markedForRevision,
          },
        },
      };
    });
  }

  function handleToggleModelAnswer() {
    if (!currentQuestion) return;
    const questionId = currentQuestion.id;
    setRevealedModelAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  }

  function handleConfirmFinish() {
    setFinishDialogOpen(false);
    const completed = onCompleteSession(sessionRef.current);
    setSession(completed);
  }

  if (!currentQuestion) {
    return (
      <section className="rounded-card border border-border bg-surface p-card-desktop text-center shadow-card">
        <p className="type-h4 text-ink">No questions available for this session.</p>
        <div className="mt-4 flex justify-center">
          <Button variant="primary" onClick={onReconfigureSetup}>
            Return to Interview Setup
          </Button>
        </div>
      </section>
    );
  }

  const currentAnswerText = session.answers[currentQuestion.id]?.text ?? '';
  const currentAssessment =
    session.assessments[currentQuestion.id] ?? DEFAULT_ASSESSMENT;
  const isModelAnswerVisible = Boolean(
    revealedModelAnswers[currentQuestion.id],
  );
  const timerExpired = !isCompleted && session.remainingSeconds <= 0;

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Header: Breadcrumb, Title, Metadata, Finish Preparation */}
      <InterviewSessionHeader
        config={session.config}
        answeredCount={answeredCount}
        totalQuestions={totalQuestions}
        isCompleted={isCompleted}
        onFinishClick={() => setFinishDialogOpen(true)}
        onOpenMobileNavigator={() => setMobileNavOpen(true)}
      />

      {/* Graceful Timer Expiration Notice */}
      {timerExpired && (
        <AlertBanner
          tone="info"
          message="Your estimated session timer has ended. You can review your notes or click Finish Preparation to save this completed session."
        />
      )}

      {/* Completed Session Saved Notice */}
      {isCompleted && (
        <div className="flex flex-col gap-3 rounded-card border border-success/30 bg-success-bg p-card-mobile sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet">
          <div className="min-w-0">
            <p className="type-small font-bold text-success-text">
              Preparation Session Completed &amp; Saved
            </p>
            <p className="mt-0.5 type-small text-ink-secondary">
              Saved {answeredCount} of {totalQuestions} answers, {confidentCount}{' '}
              confident, and {revisionCount} marked for revision.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/interview"
              className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-surface px-3.5 type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Back to Interview Prep</span>
            </Link>
            {onViewResult && (
              <Button variant="primary" size="md" onClick={onViewResult}>
                View Result
              </Button>
            )}
            <Button
              variant="secondary"
              size="md"
              onClick={onReconfigureSetup}
              leftIcon={<RotateCcw className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />}
            >
              New Session
            </Button>
          </div>
        </div>
      )}

      {/* Row 2: Question Progress + Session Timer */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-stretch">
        <SessionProgress
          currentQuestionNumber={safeIndex + 1}
          totalQuestions={totalQuestions}
        />

        <SessionTimer
          remainingSeconds={session.remainingSeconds}
          isCompleted={isCompleted}
        />
      </div>

      {/* Row 3: Two-Column Workspace (Main Question Card + Right Navigator & Details) */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        <InterviewQuestionCard
          question={currentQuestion}
          questionNumber={safeIndex + 1}
          totalQuestions={totalQuestions}
          answerText={currentAnswerText}
          assessment={currentAssessment}
          showModelAnswer={isModelAnswerVisible}
          isFirst={safeIndex === 0}
          isLast={safeIndex === totalQuestions - 1}
          isCompleted={isCompleted}
          onAnswerChange={handleAnswerChange}
          onToggleModelAnswer={handleToggleModelAnswer}
          onToggleRevisionFlag={handleToggleRevisionFlag}
          onSelectConfidence={handleSelectConfidence}
          onPrevious={() => handleSelectQuestion(safeIndex - 1)}
          onNext={() => handleSelectQuestion(safeIndex + 1)}
        />

        {/* Desktop Right Sidebar */}
        <aside
          aria-label="Question navigator and session details"
          className="hidden lg:flex lg:w-80 lg:shrink-0 lg:flex-col lg:gap-field-gap"
        >
          <QuestionNavigator
            questionIds={session.questionIds}
            currentIndex={safeIndex}
            visitedQuestionIds={session.visitedQuestionIds}
            answers={session.answers}
            assessments={session.assessments}
            onSelectQuestion={handleSelectQuestion}
          />

          <SessionDetails
            totalQuestions={totalQuestions}
            topicsCount={session.config.selectedTopicIds.length}
            difficultyLabel={session.config.difficultyLabel}
            estimatedMinutes={session.config.estimatedMinutes}
            remainingSeconds={session.remainingSeconds}
          />
        </aside>
      </div>

      {/* Mobile & Tablet Slide-Over Question Navigator Drawer */}
      {mobileNavOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Question navigator drawer"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />

          <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-l border-border bg-canvas p-card-mobile shadow-card sm:p-card-tablet">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="type-h4 text-ink">Question Navigator</h2>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close question navigator"
                className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-1 flex-col gap-field-gap overflow-y-auto pb-4">
              <div className="rounded-card border border-border bg-surface p-card-mobile shadow-card">
                <QuestionNavigator
                  questionIds={session.questionIds}
                  currentIndex={safeIndex}
                  visitedQuestionIds={session.visitedQuestionIds}
                  answers={session.answers}
                  assessments={session.assessments}
                  onSelectQuestion={handleSelectQuestion}
                  embedded
                />
              </div>

              <SessionDetails
                totalQuestions={totalQuestions}
                topicsCount={session.config.selectedTopicIds.length}
                difficultyLabel={session.config.difficultyLabel}
                estimatedMinutes={session.config.estimatedMinutes}
                remainingSeconds={session.remainingSeconds}
              />
            </div>
          </aside>
        </div>
      )}

      {/* Finish Preparation Confirmation Dialog */}
      <FinishSessionDialog
        open={finishDialogOpen}
        answeredCount={answeredCount}
        totalQuestions={totalQuestions}
        confidentCount={confidentCount}
        revisionCount={revisionCount}
        remainingSeconds={session.remainingSeconds}
        onConfirm={handleConfirmFinish}
        onCancel={() => setFinishDialogOpen(false)}
      />
    </div>
  );
}
