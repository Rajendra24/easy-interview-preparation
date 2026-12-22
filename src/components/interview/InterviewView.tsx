'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Compass, Layers, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {LearningContextCard} from '@/components/learn/LearningContextCard';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {buildInterviewSessionId} from '@/data/interviewSetup';
import {
  buildInterviewContextViewData,
  getSubjectShortCode,
} from '@/lib/interviewQuestionBank';
import {
  ensureSeededJsInterviewSession,
  getStoredInterviewSession,
  loadAllInterviewSessions,
} from '@/lib/interviewSessionStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {
  ContinuePreparationItem,
  InterviewPageData,
  InterviewQuestionPreview,
  InterviewSession,
  PreparationAreaId,
  PreparationAreaItem,
  QuickResourceItem,
} from '@/types/interview';
import type {LearningLanguage} from '@/types/learn';
import {ContinuePreparationCard} from './ContinuePreparationCard';
import {InterviewHeaderBar} from './InterviewHeaderBar';
import {InterviewOverviewBanner} from './InterviewOverviewBanner';
import {InterviewProgressCard} from './InterviewProgressCard';
import {InterviewQuestionsPreviewCard} from './InterviewQuestionsPreviewCard';
import {PreparationAreasCard} from './PreparationAreasCard';
import {QuickResourcesCard} from './QuickResourcesCard';

interface InterviewViewProps {
  data: InterviewPageData;
  isMockData?: boolean;
}

export function InterviewView({data, isMockData = true}: InterviewViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();

  const learningPaths = useMemo(
    () => data.learningPaths ?? [],
    [data.learningPaths],
  );
  const subjectCatalog = useMemo(
    () => data.subjectCatalog ?? {},
    [data.subjectCatalog],
  );
  const userContext = data.userContext;

  const {
    enrolledPathIds,
    enrolledPaths,
    activePath,
    mappedSubjects,
    selectedSubjectAdminId,
    selectedSubject,
    displayCategoryName,
    displaySubcategoryName,
    hasEnrolledPaths,
    selectPath,
    selectSubject,
    selectOrEnrollPath,
    unenrollPath,
  } = useSharedLearningContext({
    learningPaths,
    subjectCatalog,
    userContext,
  });

  const [language, setLanguage] = useState<LearningLanguage>(
    data.defaultLanguage ?? 'english',
  );
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [selectedArea, setSelectedArea] =
    useState<PreparationAreaId>('interview-questions');
  const [storedSessions, setStoredSessions] = useState<
    Record<string, InterviewSession>
  >({});

  useEffect(() => {
    setStoredSessions(loadAllInterviewSessions(isMockData));
  }, [isMockData]);

  const activeQuestionArea: 'interview-questions' | 'coding-practice' =
    selectedArea === 'coding-practice'
      ? 'coding-practice'
      : 'interview-questions';

  const contextViewData = useMemo(
    () =>
      buildInterviewContextViewData({
        learningPathId: activePath?.id ?? '',
        adminSubjectId: selectedSubjectAdminId,
        areaId: activeQuestionArea,
        storedSessions,
        isMockData,
      }),
    [
      activePath?.id,
      activeQuestionArea,
      isMockData,
      selectedSubjectAdminId,
      storedSessions,
    ],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleQuestions = useMemo(() => {
    if (!normalizedQuery) return contextViewData.questions;
    return contextViewData.questions.filter(
      (item) =>
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.topicTag.toLowerCase().includes(normalizedQuery) ||
        (item.sectionName ?? '').toLowerCase().includes(normalizedQuery) ||
        item.levelLabel.toLowerCase().includes(normalizedQuery),
    );
  }, [contextViewData.questions, normalizedQuery]);

  const activeSubjectSessions = useMemo(() => {
    const activePathId = activePath?.id ?? 'path-003';
    return Object.values(storedSessions).filter((session) => {
      const sSubjectId =
        session.config.adminSubjectId ??
        (session.config.subjectId === 'javascript' ? 'subject-002' : undefined);
      const sPathId = session.config.learningPathId ?? 'path-003';
      return sSubjectId === selectedSubjectAdminId && sPathId === activePathId;
    });
  }, [activePath?.id, selectedSubjectAdminId, storedSessions]);

  const continuePreparation = useMemo<ContinuePreparationItem | null>(() => {
    const resumable = contextViewData.resumableSession;
    if (resumable) {
      const totalCount = resumable.questionIds.length;
      const completedCount = resumable.questionIds.filter(
        (id) =>
          (resumable.answers[id]?.text.trim().length ?? 0) > 0 ||
          Boolean(resumable.assessments[id]?.confidence),
      ).length;
      const progressPercent =
        totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
      const topicPreview =
        resumable.config.selectedTopicLabels.slice(0, 2).join(', ') ||
        'Selected Topics';

      return {
        id: `resume-${resumable.sessionId}`,
        sessionId: resumable.sessionId,
        status: resumable.status,
        badgeText:
          resumable.config.subjectCode ||
          getSubjectShortCode(
            selectedSubjectAdminId,
            resumable.config.subjectName,
          ),
        title: `${resumable.config.subjectName} – ${resumable.config.preparationType}`,
        subtitle: `${topicPreview} · ${resumable.config.difficultyLabel}`,
        completedCount,
        totalCount,
        progressPercent,
      };
    }

    const isDefaultSeededJs =
      isMockData &&
      activePath?.id === 'path-003' &&
      selectedSubjectAdminId === 'subject-002' &&
      activeSubjectSessions.length === 0;

    if (isDefaultSeededJs && data.continuePreparation) {
      return {
        ...data.continuePreparation,
        sessionId: 'javascript-questions-1',
        status: 'in-progress',
      };
    }

    return null;
  }, [
    activePath?.id,
    activeSubjectSessions.length,
    contextViewData.resumableSession,
    data.continuePreparation,
    isMockData,
    selectedSubjectAdminId,
  ]);

  function handleLanguageChange(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    notify(
      nextLanguage === 'hinglish'
        ? 'Switched interview preparation preview to Hinglish (EN + Hindi).'
        : 'Switched interview preparation preview to English.',
    );
  }

  function handleSelectPath(nextPathId: string) {
    selectPath(nextPathId);
    clearNotice();
  }

  function handleSelectSubject(nextSubjectAdminId: string) {
    selectSubject(nextSubjectAdminId);
    clearNotice();
  }

  function handleSelectOrEnrollPath(pathId: string) {
    const {enrolledNow, path: targetPath} = selectOrEnrollPath(pathId);
    if (!targetPath) return;

    if (enrolledNow) {
      notify(
        `Enrolled in ${targetPath.name} (${targetPath.categoryName} › ${targetPath.subcategoryName}).`,
      );
    } else {
      notify(`Switched active Learning Path to ${targetPath.name}.`);
    }
  }

  function handleUnenrollPath(pathId: string) {
    const targetPath = unenrollPath(pathId);
    if (targetPath) {
      notify(
        `Removed ${targetPath.name} from enrolled paths. Your interview history remains preserved.`,
      );
    }
  }

  function handleSelectArea(area: PreparationAreaItem) {
    if (!area.available) {
      notify(
        `${area.title} is Coming Soon. Choose Interview Questions or Coding Practice to start a preparation session.`,
      );
      return;
    }
    setSelectedArea(area.id);
    clearNotice();
  }

  function buildSetupUrl(
    areaId: PreparationAreaId,
    options?: {topicId?: string; difficulty?: string},
  ): string {
    const sessionId = buildInterviewSessionId(
      selectedSubjectAdminId || 'subject-002',
      areaId,
      activePath?.id,
    );
    const params = new URLSearchParams({
      view: 'setup',
      path: activePath?.id ?? 'path-003',
      subject: selectedSubjectAdminId || 'subject-002',
    });
    if (options?.topicId) {
      params.set('topic', options.topicId);
    }
    if (options?.difficulty) {
      params.set('difficulty', options.difficulty);
    }
    return `/interview/${sessionId}?${params.toString()}`;
  }

  function handleSetupArea(area: PreparationAreaItem) {
    if (!area.available) return;
    router.push(buildSetupUrl(area.id));
  }

  function handleResume(item: ContinuePreparationItem) {
    const targetSessionId =
      item.sessionId ??
      buildInterviewSessionId(
        selectedSubjectAdminId || 'subject-002',
        'interview-questions',
        activePath?.id,
      );
    const existing = getStoredInterviewSession(targetSessionId);

    if (existing && existing.status === 'in-progress') {
      router.push(`/interview/${targetSessionId}?view=session`);
      return;
    }
    if (existing && existing.status === 'completed') {
      router.push(`/interview/${targetSessionId}?view=result`);
      return;
    }

    if (isMockData && item.id === 'continue-js-interview-questions') {
      ensureSeededJsInterviewSession(targetSessionId);
      setStoredSessions(loadAllInterviewSessions(isMockData));
      router.push(`/interview/${targetSessionId}?view=session`);
      return;
    }

    router.push(buildSetupUrl('interview-questions'));
  }

  function handleSelectQuestion(item: InterviewQuestionPreview) {
    const allSubjectSessions = Object.values(storedSessions).filter((s) => {
      const sSubjectId =
        s.config.adminSubjectId ??
        (s.config.subjectId === 'javascript' ? 'subject-002' : undefined);
      return sSubjectId === selectedSubjectAdminId;
    });

    if (item.status === 'practiced') {
      const matchingCompleted = allSubjectSessions
        .filter(
          (s) =>
            s.status === 'completed' && s.questionIds.includes(item.id),
        )
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];

      if (matchingCompleted) {
        router.push(`/interview/${matchingCompleted.sessionId}?view=result`);
        return;
      }
    }

    if (item.status === 'in-progress') {
      const matchingInProgress = allSubjectSessions
        .filter(
          (s) =>
            s.status === 'in-progress' && s.questionIds.includes(item.id),
        )
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];

      if (matchingInProgress) {
        router.push(`/interview/${matchingInProgress.sessionId}?view=session`);
        return;
      }

      if (
        isMockData &&
        selectedSubjectAdminId === 'subject-002' &&
        activePath?.id === 'path-003' &&
        activeQuestionArea === 'interview-questions'
      ) {
        ensureSeededJsInterviewSession('javascript-questions-1', item.id);
        setStoredSessions(loadAllInterviewSessions(isMockData));
        router.push('/interview/javascript-questions-1?view=session');
        return;
      }
    }

    router.push(
      buildSetupUrl(activeQuestionArea, {
        topicId: item.topicId,
        difficulty: item.difficulty,
      }),
    );
  }

  function handleSelectResource(resource: QuickResourceItem) {
    const subjectLabel = selectedSubject?.name ?? 'JavaScript';
    notify(
      `${resource.title} (${resource.subtitle}) for ${subjectLabel} will open once the Revision & Resources module is connected.`,
    );
  }

  const subjectDisplayName = selectedSubject?.name ?? 'Subject';
  const questionsCardTitle =
    activeQuestionArea === 'coding-practice'
      ? `${subjectDisplayName} – Coding Practice`
      : `${subjectDisplayName} – Interview Questions`;

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs, Page Heading & Language Toggle */}
      <InterviewHeaderBar
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      {/* Dismissible Status Notice */}
      {statusMessage && (
        <div className="relative">
          <AlertBanner tone="info" message={statusMessage} />
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss notification"
            className="absolute top-1.5 right-2 inline-flex h-8 w-8 items-center justify-center rounded-control text-info-text hover:bg-surface/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Row 2: Shared Learning Context Selector */}
      <LearningContextCard
        categoryName={displayCategoryName}
        subcategoryName={displaySubcategoryName}
        enrolledPaths={enrolledPaths}
        activePathId={activePath?.id ?? ''}
        mappedSubjects={mappedSubjects}
        selectedSubjectAdminId={selectedSubjectAdminId}
        language={language}
        onSelectPath={handleSelectPath}
        onSelectSubject={handleSelectSubject}
        onOpenExplorePaths={() => setIsExploreOpen(true)}
      />

      {/* Empty States when no Learning Path or no Subject is mapped */}
      {!hasEnrolledPaths ? (
        <section
          aria-labelledby="interview-empty-path-title"
          className="rounded-card border border-border bg-surface p-8 text-center shadow-card sm:p-10"
        >
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Compass className="h-6 w-6" strokeWidth={1.85} />
          </span>
          <h2
            id="interview-empty-path-title"
            className="mt-4 type-h3 font-bold text-ink"
          >
            Choose a Learning Path to begin interview preparation.
          </h2>
          <p className="mx-auto mt-1.5 max-w-md type-small text-ink-secondary">
            Enroll in a Learning Path to unlock subject-wise interview questions, coding practice, progress tracking, and revision resources.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="primary"
              size="md"
              leftIcon={<Compass className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
              onClick={() => setIsExploreOpen(true)}
            >
              Explore Learning Paths
            </Button>
          </div>
        </section>
      ) : mappedSubjects.length === 0 ? (
        <section className="rounded-card border border-border bg-surface p-8 text-center shadow-card">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Layers className="h-6 w-6" strokeWidth={1.85} />
          </span>
          <h2 className="mt-4 type-h3 font-bold text-ink">
            No subjects are available for this Learning Path.
          </h2>
          <p className="mx-auto mt-1.5 max-w-md type-small text-ink-secondary">
            Switch to another enrolled path or explore other Learning Paths to access subject interview preparation.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsExploreOpen(true)}
            >
              Explore Learning Paths
            </Button>
          </div>
        </section>
      ) : (
        <>
          {/* Row 3: Complete Interview Readiness Overview Banner */}
          <InterviewOverviewBanner
            title={data.bannerTitle}
            subtitle={data.bannerSubtitle}
            pillars={data.pillars}
            language={language}
          />

          {/* Row 4: Two-Column Split (Left: Progress, Preparation Areas, Continue, Questions | Right: Quick Resources) */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
              <InterviewProgressCard progress={contextViewData.progress} />

              <PreparationAreasCard
                areas={data.preparationAreas}
                selectedArea={selectedArea}
                language={language}
                onSelectArea={handleSelectArea}
                onSetupArea={handleSetupArea}
              />

              <ContinuePreparationCard
                item={continuePreparation}
                onResume={handleResume}
              />

              <InterviewQuestionsPreviewCard
                key={`${activePath?.id}-${selectedSubjectAdminId}-${activeQuestionArea}`}
                title={questionsCardTitle}
                areaId={activeQuestionArea}
                questions={visibleQuestions}
                searchQuery={searchQuery}
                onSelectQuestion={handleSelectQuestion}
                onClearSearch={() => setSearchQuery('')}
              />
            </div>

            <aside
              aria-label="Interview quick resources"
              className="flex flex-col gap-5 lg:col-span-4 lg:gap-6"
            >
              <QuickResourcesCard
                resources={data.quickResources}
                onSelectResource={handleSelectResource}
              />
            </aside>
          </div>
        </>
      )}

      {/* Shared Explore Learning Paths Modal */}
      <ExplorePathsModal
        isOpen={isExploreOpen}
        onClose={() => setIsExploreOpen(false)}
        signupCategoryId={userContext?.signupCategoryId ?? 'cat-003'}
        categories={data.categoriesMaster}
        subcategories={data.subcategoriesMaster}
        learningPaths={learningPaths}
        subjectCatalog={subjectCatalog}
        enrolledPathIds={enrolledPathIds}
        activePathId={activePath?.id ?? ''}
        onSelectOrEnrollPath={handleSelectOrEnrollPath}
        onUnenrollPath={handleUnenrollPath}
      />
    </div>
  );
}

