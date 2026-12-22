'use client';

import {useEffect, useMemo, useState} from 'react';
import {Compass, Home, Layers, X} from 'lucide-react';
import {useAuth} from '@/components/auth/AuthProvider';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {LearningContextCard} from '@/components/learn/LearningContextCard';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {buildDashboardContextViewData} from '@/lib/dashboardContext';
import {loadPracticeState} from '@/lib/practiceStorage';
import {
  getAllTopicRevisionProgress,
  getWeakAreaPracticeState,
} from '@/lib/revisionStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {DashboardData} from '@/types/dashboard';
import type {LearningLanguage} from '@/types/learn';
import type {StoredTestRecord} from '@/types/practice';
import type {
  TopicRevisionProgressRecord,
  WeakAreaPracticeState,
} from '@/types/revision';
import {ContinueLearningCard} from './ContinueLearningCard';
import {useDashboard} from './DashboardContext';
import {LearningProgressCard} from './LearningProgressCard';
import {LearningStreakCard} from './LearningStreakCard';
import {PracticeStatsCard} from './PracticeStatsCard';
import {QuickActionsGrid} from './QuickActionsGrid';
import {RecommendedTopicsCard} from './RecommendedTopicsCard';
import {UpcomingTestCard} from './UpcomingTestCard';
import {WelcomeBanner} from './WelcomeBanner';

const LANGUAGE_STORAGE_KEY = 'eip_learn_language_v1';

interface DashboardViewProps {
  data: DashboardData;
  isMockData?: boolean;
}

export function DashboardView({data, isMockData = true}: DashboardViewProps) {
  const {
    searchQuery,
    setSearchQuery,
    setTrackSummary,
    statusMessage,
    notify,
    clearNotice,
  } = useDashboard();
  const {user: authUser} = useAuth();

  const [language, setLanguage] = useState<LearningLanguage>(
    data.defaultLanguage ?? 'english',
  );
  const [exploreModalOpen, setExploreModalOpen] = useState(false);
  const [practiceRecords, setPracticeRecords] = useState<
    Record<string, StoredTestRecord>
  >({});
  const [revisionProgressMap, setRevisionProgressMap] = useState<
    Record<string, TopicRevisionProgressRecord>
  >({});
  const [weakPracticeState, setWeakPracticeState] = useState<
    WeakAreaPracticeState | undefined
  >(undefined);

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

  // Hydrate learner language preference and local progress/practice records.
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'english' || savedLang === 'hinglish') {
        setLanguage(savedLang);
      }
    } catch {
      // Ignore storage access errors
    }
    setPracticeRecords(loadPracticeState(isMockData));
    setRevisionProgressMap(getAllTopicRevisionProgress());
    setWeakPracticeState(getWeakAreaPracticeState());
  }, [isMockData]);

  const resolvedUser =
    !isMockData && authUser
      ? {
          ...data.user,
          name: authUser.name,
          firstName: authUser.name.split(' ')[0] || authUser.name,
          email: authUser.email,
          initial: authUser.initial,
          roleLabel: authUser.roleLabel,
        }
      : data.user;

  // Keep Sidebar Active Track card synchronized with the shared Learning Context.
  useEffect(() => {
    if (!hasContextConfig || !activePath) {
      setTrackSummary({
        label: 'Active Track',
        title: 'Choose Learning Path',
        meta: resolvedUser.preferredLanguage,
      });
      return;
    }

    const subjectCountLabel =
      mappedSubjects.length === 1
        ? '1 Subject'
        : `${mappedSubjects.length} Subjects`;

    setTrackSummary({
      label: 'Active Track',
      title: activePath.name,
      meta: selectedSubject
        ? `${subjectCountLabel} · ${resolvedUser.preferredLanguage}`
        : `No subjects mapped`,
    });
  }, [
    hasContextConfig,
    activePath,
    mappedSubjects.length,
    selectedSubject,
    resolvedUser.preferredLanguage,
    setTrackSummary,
  ]);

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

  const contextView = useMemo(() => {
    if (!hasContextConfig) {
      return {
        subjectName: selectedSubject?.name ?? '',
        subjectCode: selectedSubject?.shortCode ?? '',
        learningProgress: data.learningProgress,
        hasLearningProgress:
          data.learningProgress.completedCount +
            data.learningProgress.inProgressCount +
            data.learningProgress.notStartedCount >
          0,
        practiceStats: data.practiceStats,
        hasPracticeTests: (data.practiceStats.availableTests ?? data.practiceStats.testsTaken) > 0,
        streak: data.streak,
        continueLearning: data.continueLearning,
        upcomingTest: data.upcomingTest,
        recommendedTopics: data.recommendedTopics,
        contextQuery: '',
      };
    }

    return buildDashboardContextViewData({
      learningPathId: activePath?.id ?? '',
      adminSubjectId: selectedSubjectAdminId,
      practiceRecords,
      revisionProgressMap,
      weakPracticeState,
      isMockData,
    });
  }, [
    hasContextConfig,
    activePath?.id,
    selectedSubjectAdminId,
    selectedSubject?.name,
    selectedSubject?.shortCode,
    practiceRecords,
    revisionProgressMap,
    weakPracticeState,
    isMockData,
    data.learningProgress,
    data.practiceStats,
    data.streak,
    data.continueLearning,
    data.upcomingTest,
    data.recommendedTopics,
  ]);

  const contextQuery = contextView.contextQuery;
  const learnHref = `/learn${contextQuery}`;
  const practiceHref = `/practice${contextQuery}`;
  const progressHref = `/progress${contextQuery}`;

  const contextQuickActions = useMemo(
    () =>
      data.quickActions.map((item) => ({
        ...item,
        href: contextQuery ? `${item.href}${contextQuery}` : item.href,
      })),
    [data.quickActions, contextQuery],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredModules = normalizedQuery
    ? contextView.continueLearning.filter(
        (item) =>
          item.subjectTitle.toLowerCase().includes(normalizedQuery) ||
          item.moduleSubtitle.toLowerCase().includes(normalizedQuery),
      )
    : contextView.continueLearning;

  const filteredTopics = normalizedQuery
    ? contextView.recommendedTopics.filter(
        (topic) =>
          topic.title.toLowerCase().includes(normalizedQuery) ||
          topic.description.toLowerCase().includes(normalizedQuery) ||
          topic.sectionLabel.toLowerCase().includes(normalizedQuery),
      )
    : contextView.recommendedTopics;

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Breadcrumb matching approved Dashboard layout */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 type-caption text-ink-muted">
        <Home className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span aria-current="page" className="font-semibold text-ink">
          Dashboard
        </span>
      </nav>

      {/* Dismissible Interactive Status Banner */}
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

      {/* Row 1: Welcome Banner (User-focused) */}
      <WelcomeBanner user={resolvedUser} />

      {/* Row 2: Shared Your Learning Context Selector */}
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

      {hasContextConfig && !hasEnrolledPaths ? (
        <>
          <div className="rounded-card border border-border bg-surface p-6 text-center shadow-card sm:p-8">
            <span
              aria-hidden="true"
              className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
            >
              <Compass className="h-icon-md w-icon-md" strokeWidth={1.75} />
            </span>
            <h2 className="mt-3 type-h3 text-ink">
              Choose a Learning Path to personalize your dashboard.
            </h2>
            <p className="mx-auto mt-1 max-w-md type-small text-ink-secondary">
              Select a Learning Path to view subject progress, practice tests, recommendations, and upcoming assessments.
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

          {/* User-level Learning Streak remains visible regardless of Learning Path selection */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <LearningStreakCard streak={contextView.streak} href="/profile" />
            </div>
          </div>
        </>
      ) : hasContextConfig && mappedSubjects.length === 0 ? (
        <>
          <div className="rounded-card border border-border bg-surface p-6 text-center shadow-card sm:p-8">
            <span
              aria-hidden="true"
              className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
            >
              <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />
            </span>
            <h2 className="mt-3 type-h3 text-ink">
              No subjects are currently available for this Learning Path.
            </h2>
            <p className="mx-auto mt-1 max-w-md type-small text-ink-secondary">
              Switch to another Learning Path or explore available tracks to continue learning.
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

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <LearningStreakCard streak={contextView.streak} href="/profile" />
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Row 3: Quick Action Cards (4 / 2 / 1) */}
          <QuickActionsGrid items={contextQuickActions} />

          {/* Row 4: Learning Progress + Practice Test Stats + Learning Streak */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <LearningProgressCard
                progress={contextView.learningProgress}
                hasProgress={contextView.hasLearningProgress}
                href={progressHref}
              />
            </div>

            <div className="lg:col-span-5">
              <PracticeStatsCard
                stats={contextView.practiceStats}
                hasTests={contextView.hasPracticeTests}
                href={practiceHref}
              />
            </div>

            <div className="lg:col-span-3">
              <LearningStreakCard streak={contextView.streak} href="/profile" />
            </div>
          </div>

          {/* Row 5: Continue Learning (Left) + Upcoming Test & Recommended Topics (Right) */}
          <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <ContinueLearningCard
                modules={filteredModules}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                viewAllHref={learnHref}
              />
            </div>

            <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6 lg:gap-6">
              <UpcomingTestCard
                test={contextView.upcomingTest}
                practiceHref={practiceHref}
              />

              <RecommendedTopicsCard
                topics={filteredTopics}
                searchQuery={searchQuery}
                viewAllHref={learnHref}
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
