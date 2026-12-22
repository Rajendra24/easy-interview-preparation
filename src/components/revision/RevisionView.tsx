'use client';

import {useRouter} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';
import {Compass, Layers, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {LearningContextCard} from '@/components/learn/LearningContextCard';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {loadAllInterviewSessions} from '@/lib/interviewSessionStorage';
import {loadPracticeState} from '@/lib/practiceStorage';
import {buildRevisionContextViewData} from '@/lib/revisionContext';
import {
  getAllTopicRevisionProgress,
  getLastActiveRevisionTopicSlugForSubject,
  getWeakAreaPracticeState,
} from '@/lib/revisionStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {InterviewSession} from '@/types/interview';
import type {LearningLanguage} from '@/types/learn';
import type {StoredTestRecord} from '@/types/practice';
import type {
  ContinueRevisionItem,
  QuickRevisionToolItem,
  RevisionPageData,
  RevisionResourceItem,
  RevisionTopicItem,
  TopicRevisionProgressRecord,
  WeakAreaItem,
  WeakAreaPracticeState,
} from '@/types/revision';
import {ContinueRevisionCard} from './ContinueRevisionCard';
import {QuickRevisionToolsCard} from './QuickRevisionToolsCard';
import {RevisionHeaderBar} from './RevisionHeaderBar';
import {RevisionOverviewBanner} from './RevisionOverviewBanner';
import {RevisionResourcesCard} from './RevisionResourcesCard';
import {RevisionStatsCard} from './RevisionStatsCard';
import {RevisionTopicsCard} from './RevisionTopicsCard';
import {WeakAreasCard} from './WeakAreasCard';

interface RevisionViewProps {
  data: RevisionPageData;
  isMockData?: boolean;
}

const LANGUAGE_STORAGE_KEY = 'eip_learn_language_v1';

export function RevisionView({data, isMockData = true}: RevisionViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();

  const [language, setLanguage] = useState<LearningLanguage>(
    data.defaultLanguage ?? 'english',
  );
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [exploreModalOpen, setExploreModalOpen] = useState(false);

  const [savedProgressMap, setSavedProgressMap] = useState<
    Record<string, TopicRevisionProgressRecord>
  >({});
  const [practiceRecords, setPracticeRecords] = useState<
    Record<string, StoredTestRecord>
  >({});
  const [weakPracticeState, setWeakPracticeState] = useState<
    WeakAreaPracticeState | undefined
  >(undefined);
  const [interviewSessions, setInterviewSessions] = useState<
    Record<string, InterviewSession>
  >({});
  const [lastTopicSlug, setLastTopicSlug] = useState('');

  const learningPaths = data.learningPaths ?? [];
  const subjectCatalog = data.subjectCatalog ?? {};
  const categoriesMaster = data.categoriesMaster ?? [];
  const subcategoriesMaster = data.subcategoriesMaster ?? [];
  const hasContextConfig = learningPaths.length > 0;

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
    userContext: data.userContext,
  });

  // Hydrate learner language preference and progress/performance records on mount.
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'english' || savedLang === 'hinglish') {
        setLanguage(savedLang);
      }
    } catch {
      // Ignore storage access errors
    }

    setSavedProgressMap(getAllTopicRevisionProgress());
    setPracticeRecords(loadPracticeState(isMockData));
    setWeakPracticeState(getWeakAreaPracticeState());
    setInterviewSessions(loadAllInterviewSessions(isMockData));
  }, [isMockData]);

  // Reset topic pagination and reload Subject-specific last active revision topic.
  useEffect(() => {
    setShowAllTopics(false);
    if (selectedSubjectAdminId) {
      setLastTopicSlug(
        getLastActiveRevisionTopicSlugForSubject(selectedSubjectAdminId, ''),
      );
    } else {
      setLastTopicSlug('');
    }
  }, [selectedSubjectAdminId]);

  function handleLanguageChange(nextLang: LearningLanguage) {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage quota errors
    }
  }

  function handleSelectOrEnrollPath(pathId: string) {
    const result = selectOrEnrollPath(pathId);
    if (result.path) {
      notify(
        result.enrolledNow
          ? `Added and switched to ${result.path.name}.`
          : `Switched Learning Path to ${result.path.name}.`,
      );
    }
    setExploreModalOpen(false);
  }

  function handleUnenrollPath(pathId: string) {
    const removed = unenrollPath(pathId);
    if (removed) {
      notify(`Removed ${removed.name} from your Learning Paths.`);
    }
  }

  // Derive strictly Subject-scoped revision overview data.
  const contextViewData = useMemo(() => {
    if (!hasContextConfig) {
      return {
        topics: data.topics,
        weakAreas: data.weakAreas,
        stats: data.stats,
        continueRevision: data.continueRevision,
        subjectName: selectedSubject?.name ?? '',
      };
    }

    if (!hasEnrolledPaths || !selectedSubjectAdminId) {
      return {
        topics: [],
        weakAreas: [],
        stats: {
          totalTopics: 0,
          revisedCount: 0,
          needFocusCount: 0,
          progressPercent: 0,
        },
        continueRevision: null,
        subjectName: selectedSubject?.name ?? '',
      };
    }

    const derived = buildRevisionContextViewData({
      adminSubjectId: selectedSubjectAdminId,
      savedProgressMap,
      practiceRecords,
      weakPracticeState,
      interviewSessions,
      lastActiveTopicSlug: lastTopicSlug,
      isMockData,
    });

    return {
      topics: derived.topics,
      weakAreas: derived.weakAreas,
      stats: derived.stats,
      continueRevision: derived.continueRevision,
      subjectName: selectedSubject?.name ?? derived.subjectName,
    };
  }, [
    hasContextConfig,
    hasEnrolledPaths,
    selectedSubjectAdminId,
    selectedSubject?.name,
    savedProgressMap,
    practiceRecords,
    weakPracticeState,
    interviewSessions,
    lastTopicSlug,
    isMockData,
    data.topics,
    data.weakAreas,
    data.stats,
    data.continueRevision,
  ]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingTopics = normalizedQuery
    ? contextViewData.topics.filter(
        (topic) =>
          topic.title.toLowerCase().includes(normalizedQuery) ||
          topic.summaryNote.toLowerCase().includes(normalizedQuery),
      )
    : contextViewData.topics;

  const displayedTopics = showAllTopics
    ? matchingTopics
    : matchingTopics.slice(0, 6);

  function buildContextQuery(extra?: Record<string, string | undefined>): string {
    const params = new URLSearchParams();
    if (activePath?.id) params.set('path', activePath.id);
    if (selectedSubjectAdminId) params.set('subject', selectedSubjectAdminId);
    if (extra) {
      for (const [key, value] of Object.entries(extra)) {
        if (value) params.set(key, value);
      }
    }
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  }

  function resolveTargetTopicSlug(): string | null {
    if (contextViewData.topics.length === 0) return null;
    if (
      lastTopicSlug &&
      contextViewData.topics.some((t) => (t.slug ?? t.id) === lastTopicSlug)
    ) {
      return lastTopicSlug;
    }
    if (contextViewData.continueRevision?.topicSlug) {
      return contextViewData.continueRevision.topicSlug;
    }
    return contextViewData.topics[0].slug ?? contextViewData.topics[0].id;
  }

  function handleReviseWeakArea(item: WeakAreaItem) {
    const slug = item.slug ?? item.id;
    router.push(`/revision/weak-areas${buildContextQuery({topic: slug})}`);
  }

  function handleViewAllWeakAreas() {
    router.push(`/revision/weak-areas${buildContextQuery()}`);
  }

  function handleSelectTool(tool: QuickRevisionToolItem) {
    if (!tool.available) {
      notify(
        `${tool.title} is Coming Soon in a future release. Topic Summaries, Cheat Sheets, and Flashcards are ready to use now.`,
      );
      return;
    }

    const activeSlug = resolveTargetTopicSlug();
    if (!activeSlug) {
      notify(
        `No revision topics are available for ${contextViewData.subjectName || 'this subject'} yet.`,
      );
      return;
    }

    if (tool.id === 'topic-summaries') {
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'summary'})}`);
      return;
    }
    if (tool.id === 'cheat-sheets') {
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'concepts'})}`);
      return;
    }
    if (tool.id === 'flashcards') {
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'flashcards'})}`);
    }
  }

  function handleContinueRevision(item: ContinueRevisionItem) {
    const activeSlug = item.topicSlug ?? resolveTargetTopicSlug();
    if (!activeSlug) {
      notify('Start revising a topic to track your progress.');
      return;
    }
    router.push(`/revision/${activeSlug}${buildContextQuery()}`);
  }

  function handleSelectTopic(topic: RevisionTopicItem) {
    const slug = topic.slug ?? topic.id;
    router.push(`/revision/${slug}${buildContextQuery()}`);
  }

  function handleSelectResource(resource: RevisionResourceItem) {
    const activeSlug = resolveTargetTopicSlug();
    if (!activeSlug) {
      notify(
        `No revision resources are available for ${contextViewData.subjectName || 'this subject'} yet.`,
      );
      return;
    }

    if (resource.id === 'res-key-concepts') {
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'concepts'})}`);
      return;
    }
    if (resource.id === 'res-common-questions') {
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'qa'})}`);
      return;
    }
    if (resource.id === 'res-pdf-notes') {
      notify(
        'PDF downloads are not available yet. Opening concise summary notes instead.',
      );
      router.push(`/revision/${activeSlug}${buildContextQuery({tab: 'summary'})}`);
      return;
    }
    router.push(`/revision/${activeSlug}${buildContextQuery()}`);
  }

  const practiceHref = `/practice${buildContextQuery()}`;

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs, Heading & Language Toggle */}
      <RevisionHeaderBar
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      {/* Dismissible Info Placeholder Notice */}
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
      {hasContextConfig && (
        <LearningContextCard
          categoryName={displayCategoryName}
          subcategoryName={displaySubcategoryName}
          enrolledPaths={enrolledPaths}
          activePathId={activePath?.id ?? ''}
          mappedSubjects={mappedSubjects}
          selectedSubjectAdminId={selectedSubjectAdminId}
          language={language}
          onSelectPath={selectPath}
          onSelectSubject={selectSubject}
          onOpenExplorePaths={() => setExploreModalOpen(true)}
        />
      )}

      {/* Row 3: Revise · Practice · Improve Overview Banner */}
      <RevisionOverviewBanner
        title={data.bannerTitle}
        subtitle={data.bannerSubtitle}
        pillars={data.bannerPillars}
        language={language}
      />

      {/* Context Empty States */}
      {hasContextConfig && !hasEnrolledPaths ? (
        <div className="rounded-card border border-border bg-surface p-6 text-center shadow-card sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Compass className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <h2 className="mt-3 type-h3 text-ink">
            Choose a Learning Path to start revising.
          </h2>
          <p className="mx-auto mt-1 max-w-md type-small text-ink-secondary">
            Select a Learning Path to load revision topics, weak areas, and study resources.
          </p>
          <div className="mt-4">
            <Button
              variant="primary"
              size="md"
              onClick={() => setExploreModalOpen(true)}
            >
              Explore Paths
            </Button>
          </div>
        </div>
      ) : hasContextConfig && mappedSubjects.length === 0 ? (
        <div className="rounded-card border border-border bg-surface p-6 text-center shadow-card sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <h2 className="mt-3 type-h3 text-ink">
            No subjects are available for this Learning Path.
          </h2>
          <p className="mx-auto mt-1 max-w-md type-small text-ink-secondary">
            Try switching to another Learning Path or explore available tracks.
          </p>
          <div className="mt-4">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setExploreModalOpen(true)}
            >
              Explore Paths
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Row 4: Two-Column Stacked Workspace (Left: Overview + Quick Revision | Right: Weak Areas + Continue Revision) */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <RevisionStatsCard stats={contextViewData.stats} />
              <QuickRevisionToolsCard
                tools={data.quickTools}
                language={language}
                onSelectTool={handleSelectTool}
              />
            </div>

            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <WeakAreasCard
                weakAreas={contextViewData.weakAreas}
                showAll={false}
                practiceHref={practiceHref}
                onToggleShowAll={handleViewAllWeakAreas}
                onReviseTopic={handleReviseWeakArea}
              />
              <ContinueRevisionCard
                item={contextViewData.continueRevision}
                onContinue={handleContinueRevision}
              />
            </div>
          </div>

          {/* Row 5: Revision by Topics + Revision Resources */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <RevisionTopicsCard
                topics={displayedTopics}
                totalMatchingCount={matchingTopics.length}
                showAll={showAllTopics}
                searchQuery={searchQuery}
                subjectName={contextViewData.subjectName || undefined}
                onToggleShowAll={() => setShowAllTopics((prev) => !prev)}
                onSelectTopic={handleSelectTopic}
                onClearSearch={() => setSearchQuery('')}
              />
            </div>
            <div className="lg:col-span-5">
              <RevisionResourcesCard
                resources={data.resources}
                onSelectResource={handleSelectResource}
              />
            </div>
          </div>
        </>
      )}

      {/* Shared Explore Paths Modal */}
      {hasContextConfig && (
        <ExplorePathsModal
          isOpen={exploreModalOpen}
          onClose={() => setExploreModalOpen(false)}
          signupCategoryId={data.userContext?.signupCategoryId ?? ''}
          categories={categoriesMaster}
          subcategories={subcategoriesMaster}
          learningPaths={learningPaths}
          subjectCatalog={subjectCatalog}
          enrolledPathIds={enrolledPathIds}
          activePathId={activePath?.id ?? ''}
          onSelectOrEnrollPath={handleSelectOrEnrollPath}
          onUnenrollPath={handleUnenrollPath}
        />
      )}
    </div>
  );
}
