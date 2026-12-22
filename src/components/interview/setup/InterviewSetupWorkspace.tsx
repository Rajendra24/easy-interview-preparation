'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {
  ArrowLeft,
  Briefcase,
  ChevronRight,
  Home,
  Play,
} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {
  calculateInterviewSessionMetrics,
  INTERVIEW_DIFFICULTY_OPTIONS,
} from '@/data/interviewSetup';
import type {
  InterviewDifficultyId,
  InterviewSessionSetupConfig,
  SessionConfiguration,
} from '@/types/interview';
import {DifficultySelector} from './DifficultySelector';
import {PreparationBenefits} from './PreparationBenefits';
import {SelectedPreparationCard} from './SelectedPreparationCard';
import {SessionMetrics} from './SessionMetrics';
import {SessionSummary} from './SessionSummary';
import {TopicSelector} from './TopicSelector';

interface InterviewSetupWorkspaceProps {
  config: InterviewSessionSetupConfig;
  hasActiveSession?: boolean;
  hasCompletedSession?: boolean;
  noticeMessage?: string | null;
  onStartSession: (sessionConfig: SessionConfiguration) => void;
  onResumeSession?: () => void;
  onViewResult?: () => void;
}

export function InterviewSetupWorkspace({
  config,
  hasActiveSession = false,
  hasCompletedSession = false,
  noticeMessage = null,
  onStartSession,
  onResumeSession,
  onViewResult,
}: InterviewSetupWorkspaceProps) {
  const [difficulty, setDifficulty] = useState<InterviewDifficultyId>(
    config.defaultDifficulty,
  );
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(
    config.defaultSelectedTopicIds,
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const difficultyOption = useMemo(
    () =>
      INTERVIEW_DIFFICULTY_OPTIONS.find((item) => item.id === difficulty) ??
      INTERVIEW_DIFFICULTY_OPTIONS[1],
    [difficulty],
  );

  const metrics = useMemo(
    () =>
      calculateInterviewSessionMetrics({
        availableTopics: config.availableTopics,
        selectedTopicIds,
        difficulty,
        maxAvailableQuestions: config.availableQuestionCount,
      }),
    [
      config.availableTopics,
      config.availableQuestionCount,
      selectedTopicIds,
      difficulty,
    ],
  );

  function handleSelectDifficulty(nextDifficulty: InterviewDifficultyId) {
    setDifficulty(nextDifficulty);
    setValidationError(null);
  }

  function handleToggleTopic(topicId: string) {
    setValidationError(null);
    setSelectedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId],
    );
  }

  function handleSelectAllTopics() {
    setValidationError(null);
    setSelectedTopicIds(config.availableTopics.map((topic) => topic.id));
  }

  function handleClearAllTopics() {
    setSelectedTopicIds([]);
  }

  function handleStartPreparation() {
    if (!difficulty) {
      setValidationError('Please choose a difficulty level to continue.');
      return;
    }

    if (selectedTopicIds.length === 0) {
      setValidationError(
        'Please select at least one topic before starting your interview preparation.',
      );
      return;
    }

    if (
      typeof config.availableQuestionCount === 'number' &&
      config.availableQuestionCount <= 0
    ) {
      setValidationError(
        `No published interview questions are available for ${config.subjectName} yet. Please select another subject on Interview Preparation.`,
      );
      return;
    }

    setValidationError(null);

    const selectedTopicLabels = config.availableTopics
      .filter((topic) => selectedTopicIds.includes(topic.id))
      .map((topic) => topic.label);

    const payload: SessionConfiguration = {
      sessionId: config.sessionId,
      learningPathId: config.learningPathId,
      learningPathName: config.learningPathName,
      adminSubjectId: config.adminSubjectId,
      subjectId: config.subjectId,
      subjectName: config.subjectName,
      subjectCode: config.subjectCode,
      areaId: config.areaId,
      preparationType: config.preparationType,
      difficulty,
      difficultyLabel: difficultyOption.label,
      selectedTopicIds,
      selectedTopicLabels,
      totalQuestions: metrics.totalQuestions,
      estimatedMinutes: metrics.estimatedMinutes,
      formatLabel: config.formatLabel,
      preparedAt: new Date().toISOString(),
    };

    onStartSession(payload);
  }

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Interview setup breadcrumb"
        className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
      >
        <Link
          href="/dashboard"
          aria-label="Dashboard home"
          className="inline-flex items-center rounded-control p-0.5 text-ink-muted hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <Link
          href="/interview"
          className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
        >
          Interview Preparation
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          Interview Setup
        </span>
      </nav>

      {/* Optional Guard Notice */}
      {noticeMessage && <AlertBanner tone="info" message={noticeMessage} />}

      {/* Page Heading & Description */}
      <header className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
        >
          <Briefcase className="h-6 w-6" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <h1 className="type-h1 text-ink">Interview Setup</h1>
          <p className="mt-1 type-small text-ink-secondary">
            Configure your interview preparation session as per your requirement.
          </p>
        </div>
      </header>

      {/* Main Two-Column Setup Layout */}
      <div className="grid grid-cols-1 items-start gap-field-gap lg:grid-cols-12">
        {/* Left: Configuration Card */}
        <section
          aria-label="Interview session configuration"
          className="flex flex-col gap-6 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:col-span-8 lg:p-card-desktop"
        >
          <SelectedPreparationCard
            areaId={config.areaId}
            preparationType={config.preparationType}
            description={config.preparationDescription}
            subjectName={config.subjectName}
            subjectCode={config.subjectCode}
            tone={config.tone}
          />

          <DifficultySelector
            options={INTERVIEW_DIFFICULTY_OPTIONS}
            selectedDifficulty={difficulty}
            onSelectDifficulty={handleSelectDifficulty}
          />

          <TopicSelector
            topics={config.availableTopics}
            selectedTopicIds={selectedTopicIds}
            onToggleTopic={handleToggleTopic}
            onSelectAll={handleSelectAllTopics}
            onClearAll={handleClearAllTopics}
            hasError={Boolean(validationError)}
          />

          {validationError && (
            <AlertBanner tone="error" message={validationError} />
          )}

          <SessionMetrics
            totalQuestions={metrics.totalQuestions}
            estimatedMinutes={metrics.estimatedMinutes}
            formatLabel={config.formatLabel}
          />

          {/* Footer Action Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/interview"
              className="inline-flex min-h-control items-center justify-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Back to Interview Prep</span>
            </Link>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              {hasActiveSession && onResumeSession && (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={onResumeSession}
                >
                  Resume Preparation
                </Button>
              )}

              {!hasActiveSession && hasCompletedSession && onViewResult && (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={onViewResult}
                >
                  View Last Result
                </Button>
              )}

              <Button
                variant="primary"
                size="lg"
                onClick={handleStartPreparation}
                leftIcon={
                  <Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                }
                className="sm:min-w-52"
              >
                Start Preparation
              </Button>
            </div>
          </div>
        </section>

        {/* Right: What You'll Get & Dynamic Session Summary */}
        <aside
          aria-label="Preparation benefits and session summary"
          className="flex flex-col gap-field-gap lg:col-span-4"
        >
          <PreparationBenefits benefits={config.benefits} />

          <SessionSummary
            subjectName={config.subjectName}
            preparationType={config.preparationType}
            difficultyLabel={difficultyOption.label}
            topicsSelectedCount={selectedTopicIds.length}
            totalQuestions={metrics.totalQuestions}
            estimatedMinutes={metrics.estimatedMinutes}
          />
        </aside>
      </div>
    </div>
  );
}
