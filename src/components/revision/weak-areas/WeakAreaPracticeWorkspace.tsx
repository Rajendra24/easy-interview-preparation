'use client';

import Link from 'next/link';
import {useRouter, useSearchParams} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  LayoutGrid,
  Play,
  RefreshCw,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {
  getAllWeakPracticeQuestions,
  resolveWeakAreaSlug,
  WEAK_AREA_IMPROVEMENT_PLAN,
  WEAK_AREA_MOCK_BASELINE,
  WEAK_AREA_TOPICS,
} from '@/data/revisionWeakAreas';
import {
  getWeakAreaPracticeState,
  recordWeakAreaAnswer,
  saveWeakAreaPracticeState,
} from '@/lib/revisionStorage';
import type {
  WeakAreaPracticeState,
  WeakPracticeQuestion,
} from '@/types/revision';
import {RevisionBreadcrumb} from '../shared/RevisionBreadcrumb';
import {ImprovementPlan} from './ImprovementPlan';
import {PerformanceOverview} from './PerformanceOverview';
import {PracticeQuestionCard} from './PracticeQuestionCard';
import {WeakAreaMetrics} from './WeakAreaMetrics';
import {WeakTopicList} from './WeakTopicList';

export function WeakAreaPracticeWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTopicParam = searchParams.get('topic');

  const resolvedParam = resolveWeakAreaSlug(rawTopicParam);
  const selectedTopicSlug = resolvedParam ?? WEAK_AREA_TOPICS[0].slug;

  const [practiceState, setPracticeState] = useState<WeakAreaPracticeState>(() =>
    getWeakAreaPracticeState(),
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [revealedExplanations, setRevealedExplanations] = useState<
    Record<string, boolean>
  >({});
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Hydrate persisted practice progress from localStorage
  useEffect(() => {
    setPracticeState(getWeakAreaPracticeState());
  }, []);

  // Reset question cursor when active topic filter changes
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setRevealedExplanations({});
  }, [selectedTopicSlug]);

  useEffect(() => {
    if (!mobilePanelOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobilePanelOpen(false);
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobilePanelOpen]);

  const activeTopicDetail = useMemo(
    () =>
      selectedTopicSlug === 'all'
        ? null
        : WEAK_AREA_TOPICS.find((item) => item.slug === selectedTopicSlug) ??
          WEAK_AREA_TOPICS[0],
    [selectedTopicSlug],
  );

  const activeQuestions: WeakPracticeQuestion[] = useMemo(() => {
    if (selectedTopicSlug === 'all') {
      return getAllWeakPracticeQuestions();
    }
    return activeTopicDetail?.questions ?? [];
  }, [activeTopicDetail, selectedTopicSlug]);

  const safeIndex = Math.max(
    0,
    Math.min(currentQuestionIndex, Math.max(0, activeQuestions.length - 1)),
  );
  const currentQuestion = activeQuestions[safeIndex] ?? null;

  const totalAllQuestions = useMemo(
    () => WEAK_AREA_TOPICS.reduce((sum, topic) => sum + topic.questions.length, 0),
    [],
  );

  const totalEstimatedMinutes = useMemo(
    () => WEAK_AREA_TOPICS.reduce((sum, topic) => sum + topic.estimatedMinutes, 0),
    [],
  );

  const averageBaselineScore = useMemo(() => {
    const sum = WEAK_AREA_TOPICS.reduce(
      (acc, topic) => acc + topic.previousScorePercent,
      0,
    );
    return Math.round(sum / WEAK_AREA_TOPICS.length);
  }, []);

  const activeAttemptedCount = useMemo(
    () =>
      activeQuestions.filter((q) => Boolean(practiceState.answers[q.id])).length,
    [activeQuestions, practiceState.answers],
  );

  const activeCorrectCount = useMemo(
    () =>
      activeQuestions.filter((q) => practiceState.answers[q.id]?.isCorrect)
        .length,
    [activeQuestions, practiceState.answers],
  );

  const overallAttemptedCount = useMemo(
    () => Object.keys(practiceState.answers).length,
    [practiceState.answers],
  );

  const overallCorrectCount = useMemo(
    () =>
      Object.values(practiceState.answers).filter((item) => item.isCorrect)
        .length,
    [practiceState.answers],
  );

  function handleSelectTopic(slug: string) {
    setStatusNotice(null);
    const updated = saveWeakAreaPracticeState({
      ...practiceState,
      lastPracticedTopic: slug,
    });
    setPracticeState(updated);
    router.push(`/revision/weak-areas?topic=${slug}`, {scroll: false});

    window.setTimeout(() => {
      document
        .getElementById('practice-questions-heading')
        ?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 50);
  }

  function handleSelectOption(optionId: string) {
    if (!currentQuestion) return;
    const isCorrect = optionId === currentQuestion.correctOptionId;
    const nextState = recordWeakAreaAnswer(practiceState, {
      questionId: currentQuestion.id,
      selectedOptionId: optionId,
      isCorrect,
      answeredAt: new Date().toISOString(),
    });

    // Automatically check off the "Practice 20+ questions" plan step if reached
    const answeredTotal = Object.keys(nextState.answers).length;
    if (
      answeredTotal >= 20 &&
      !nextState.completedPlanIds.includes('plan-practice-20')
    ) {
      setPracticeState(
        saveWeakAreaPracticeState({
          ...nextState,
          lastPracticedTopic: selectedTopicSlug,
          completedPlanIds: [...nextState.completedPlanIds, 'plan-practice-20'],
        }),
      );
    } else {
      setPracticeState(
        saveWeakAreaPracticeState({
          ...nextState,
          lastPracticedTopic: selectedTopicSlug,
        }),
      );
    }

    // Automatically reveal explanation after answering so learners can reinforce immediately
    setRevealedExplanations((prev) => ({
      ...prev,
      [currentQuestion.id]: true,
    }));
  }

  function handleToggleExplanation() {
    if (!currentQuestion) return;
    setRevealedExplanations((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  }

  function handleToggleMarkForRevision() {
    if (!currentQuestion) return;
    const exists = practiceState.markedQuestionIds.includes(currentQuestion.id);
    const nextMarked = exists
      ? practiceState.markedQuestionIds.filter((id) => id !== currentQuestion.id)
      : [...practiceState.markedQuestionIds, currentQuestion.id];

    setPracticeState(
      saveWeakAreaPracticeState({
        ...practiceState,
        markedQuestionIds: nextMarked,
      }),
    );
  }

  function handlePracticeAllWeakTopics() {
    setMobilePanelOpen(false);
    setStatusNotice(
      `Loaded all ${totalAllQuestions} questions across all ${WEAK_AREA_TOPICS.length} weak topics.`,
    );
    router.push('/revision/weak-areas?topic=all', {scroll: false});
  }

  function handleRetakePreviousPractice() {
    const idsToReset = new Set(activeQuestions.map((q) => q.id));
    const remainingAnswers = Object.fromEntries(
      Object.entries(practiceState.answers).filter(
        ([questionId]) => !idsToReset.has(questionId),
      ),
    );
    const updated = saveWeakAreaPracticeState({
      ...practiceState,
      answers: remainingAnswers,
    });
    setPracticeState(updated);
    setCurrentQuestionIndex(0);
    setRevealedExplanations({});
    setMobilePanelOpen(false);
    setStatusNotice(
      `Restarted practice session for ${activeTopicDetail ? activeTopicDetail.title : 'All Weak Topics'}.`,
    );
  }

  function handleTogglePlanStep(stepId: string) {
    const exists = practiceState.completedPlanIds.includes(stepId);
    const nextPlanIds = exists
      ? practiceState.completedPlanIds.filter((id) => id !== stepId)
      : [...practiceState.completedPlanIds, stepId];

    setPracticeState(
      saveWeakAreaPracticeState({
        ...practiceState,
        completedPlanIds: nextPlanIds,
      }),
    );
  }

  const reviewConceptSlug =
    activeTopicDetail?.linkedRevisionTopicSlug ??
    WEAK_AREA_TOPICS[0].linkedRevisionTopicSlug;

  const sidebarContent = (
    <>
      <PerformanceOverview
        weakTopicsCount={WEAK_AREA_TOPICS.length}
        weakTopicsAvgPercent={averageBaselineScore}
        practiceAttemptedCount={overallAttemptedCount}
        practiceCorrectCount={overallCorrectCount}
      />

      {/* Quick Actions Card */}
      <section
        aria-labelledby="weak-quick-actions-heading"
        className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
      >
        <div className="flex items-center gap-2">
          <Zap
            className="h-icon-sm w-icon-sm shrink-0 text-warning-text"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="weak-quick-actions-heading" className="type-h4 text-ink">
            Quick Actions
          </h2>
        </div>

        <div className="mt-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={handlePracticeAllWeakTopics}
            className="flex min-h-control w-full items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 text-left type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <Play className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Practice All Weak Topics</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleRetakePreviousPractice}
            className="flex min-h-control w-full items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 text-left type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <RefreshCw className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Retake Previous Practice</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <Link
            href={`/revision/${reviewConceptSlug}`}
            onClick={() => setMobilePanelOpen(false)}
            className="flex min-h-control items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Review Concepts First</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ImprovementPlan
        steps={WEAK_AREA_IMPROVEMENT_PLAN}
        completedIds={practiceState.completedPlanIds}
        onToggleStep={handleTogglePlanStep}
      />
    </>
  );

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb */}
      <RevisionBreadcrumb
        segments={[
          {label: 'Revision', href: '/revision'},
          {label: 'Weak Area Practice'},
        ]}
      />

      {/* Page Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-brand/25 bg-brand-soft text-brand"
          >
            <Target className="h-6 w-6" strokeWidth={2} />
          </span>

          <div className="min-w-0">
            <h1 className="type-h1 text-ink">Weak Area Practice</h1>
            <p className="mt-1 type-small text-ink-secondary">
              Focus on the topics where you need more improvement. Practice
              targeted questions and strengthen your concepts.
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={() => setMobilePanelOpen(true)}
          leftIcon={
            <LayoutGrid className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
          }
          className="self-start sm:shrink-0 lg:hidden"
        >
          Performance &amp; Plan
        </Button>
      </header>

      {/* Optional Status Notice */}
      {statusNotice && (
        <div className="relative">
          <AlertBanner tone="info" message={statusNotice} />
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss notice"
            className="absolute top-1.5 right-2 inline-flex h-8 w-8 items-center justify-center rounded-control text-info-text hover:bg-surface/60 cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 5 Overview Metric Cards */}
      <WeakAreaMetrics
        totalWeakTopics={WEAK_AREA_TOPICS.length}
        totalQuestions={totalAllQuestions}
        estimatedMinutes={totalEstimatedMinutes}
        averageScorePercent={averageBaselineScore}
        estimatedPotentialGain={
          WEAK_AREA_MOCK_BASELINE.estimatedPotentialGainPercent
        }
      />

      {/* Main Two-Column Layout */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        {/* Left Primary Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-field-gap">
          <WeakTopicList
            topics={WEAK_AREA_TOPICS}
            selectedTopicSlug={selectedTopicSlug}
            answers={practiceState.answers}
            onSelectTopic={handleSelectTopic}
          />

          {currentQuestion && (
            <PracticeQuestionCard
              activeTitle={
                activeTopicDetail ? activeTopicDetail.title : 'All Weak Topics'
              }
              question={currentQuestion}
              questionIndex={safeIndex}
              totalQuestions={activeQuestions.length}
              attemptedCount={activeAttemptedCount}
              correctCount={activeCorrectCount}
              savedAnswer={practiceState.answers[currentQuestion.id] ?? null}
              showExplanation={Boolean(revealedExplanations[currentQuestion.id])}
              isMarkedForRevision={practiceState.markedQuestionIds.includes(
                currentQuestion.id,
              )}
              onSelectOption={handleSelectOption}
              onToggleExplanation={handleToggleExplanation}
              onToggleMarkForRevision={handleToggleMarkForRevision}
              onPrevious={() =>
                setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))
              }
              onNext={() =>
                setCurrentQuestionIndex((prev) =>
                  Math.min(activeQuestions.length - 1, prev + 1),
                )
              }
            />
          )}

          <div>
            <Link
              href="/revision"
              className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Back to Revision</span>
            </Link>
          </div>
        </div>

        {/* Desktop Right Sidebar */}
        <aside
          aria-label="Weak area performance, quick actions, and improvement plan"
          className="hidden lg:flex lg:w-80 lg:shrink-0 lg:flex-col lg:gap-field-gap"
        >
          {sidebarContent}
        </aside>
      </div>

      {/* Mobile & Tablet Collapsible Sidebar Drawer */}
      {mobilePanelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Weak area performance and improvement plan"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setMobilePanelOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-l border-border bg-canvas p-card-mobile shadow-card sm:p-card-tablet">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="type-h4 text-ink">Performance &amp; Plan</h2>
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                aria-label="Close performance panel"
                className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 flex flex-1 flex-col gap-field-gap overflow-y-auto pb-4">
              {sidebarContent}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
