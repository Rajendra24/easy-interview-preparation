'use client';

import {useRouter} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';
import {Compass, Layers, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {LearningContextCard} from '@/components/learn/LearningContextCard';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {loadPracticeState} from '@/lib/practiceStorage';
import {buildProgressContextViewData} from '@/lib/progressContext';
import {getAllTopicRevisionProgress} from '@/lib/revisionStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {LearningLanguage} from '@/types/learn';
import type {StoredTestRecord} from '@/types/practice';
import type {
  AchievementItem,
  ProgressPageData,
  RecentTestPerformanceItem,
  TopicPerformanceItem,
} from '@/types/progress';
import type {TopicRevisionProgressRecord} from '@/types/revision';
import {AchievementsCard} from './AchievementsCard';
import {NextGoalCard} from './NextGoalCard';
import {OverallProgressCard} from './OverallProgressCard';
import {PerformanceTrendCard} from './PerformanceTrendCard';
import {ProgressHeaderBar} from './ProgressHeaderBar';
import {ProgressOverviewBanner} from './ProgressOverviewBanner';
import {ProgressStatsGrid} from './ProgressStatsGrid';
import {RecentTestPerformanceCard} from './RecentTestPerformanceCard';
import {TopicPerformanceCard} from './TopicPerformanceCard';

interface ProgressViewProps {
  data: ProgressPageData;
  isMockData?: boolean;
}

const LANGUAGE_STORAGE_KEY = 'eip_learn_language_v1';

export function ProgressView({data, isMockData = true}: ProgressViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();

  const [language, setLanguage] = useState<LearningLanguage>(
    data.defaultLanguage ?? 'english',
  );
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [exploreModalOpen, setExploreModalOpen] = useState(false);
  const [practiceRecords, setPracticeRecords] = useState<
    Record<string, StoredTestRecord>
  >({});
  const [revisionProgressMap, setRevisionProgressMap] = useState<
    Record<string, TopicRevisionProgressRecord>
  >({});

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

  // Hydrate learner language preference and local practice/topic progress records.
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
  }, [isMockData]);

  // Reset topic list expansion when active Subject changes.
  useEffect(() => {
    setShowAllTopics(false);
  }, [selectedSubjectAdminId]);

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

  const contextQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (activePath?.id) params.set('path', activePath.id);
    if (selectedSubjectAdminId) params.set('subject', selectedSubjectAdminId);
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  }, [activePath?.id, selectedSubjectAdminId]);

  const contextViewData = useMemo(() => {
    if (!hasContextConfig) {
      return {
        subjectName: selectedSubject?.name ?? '',
        kpiCards: data.kpiCards,
        overallBreakdown: data.overallBreakdown,
        trendSeries: data.trendSeries,
        topicPerformance: data.topicPerformance,
        recentTests: data.recentTests,
        achievements: data.achievements,
        nextGoal: data.nextGoal,
      };
    }

    if (!hasEnrolledPaths || !selectedSubjectAdminId) {
      return {
        subjectName: selectedSubject?.name ?? '',
        kpiCards: [
          {id: 'topics' as const, value: '0', label: 'Topics', subLabel: '0 Completed', tone: 'brand' as const},
          {id: 'tests' as const, value: '0', label: 'Practice Tests', subLabel: '0 Completed', tone: 'success' as const},
          {id: 'questions' as const, value: '0', label: 'Questions Practiced', subLabel: '0 Correct', tone: 'info' as const},
          {id: 'score' as const, value: '0%', label: 'Overall Score', progressBarValue: 0, tone: 'warning' as const},
          {id: 'learning' as const, value: '0%', label: 'Learning Progress', progressBarValue: 0, tone: 'secondary' as const},
        ],
        overallBreakdown: {
          overallPercent: 0,
          topicsCompleted: 0,
          totalTopics: 0,
          testsCompleted: 0,
          totalTests: 0,
          questionsPracticed: 0,
          overallScorePercent: 0,
        },
        trendSeries: [],
        topicPerformance: [],
        recentTests: [],
        achievements: data.achievements,
        nextGoal: null,
      };
    }

    return buildProgressContextViewData({
      learningPathId: activePath?.id ?? '',
      adminSubjectId: selectedSubjectAdminId,
      practiceRecords,
      revisionProgressMap,
      isMockData,
    });
  }, [
    hasContextConfig,
    hasEnrolledPaths,
    activePath?.id,
    selectedSubjectAdminId,
    selectedSubject?.name,
    practiceRecords,
    revisionProgressMap,
    isMockData,
    data.kpiCards,
    data.overallBreakdown,
    data.trendSeries,
    data.topicPerformance,
    data.recentTests,
    data.achievements,
    data.nextGoal,
  ]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingTopics = normalizedQuery
    ? contextViewData.topicPerformance.filter((topic) =>
        topic.title.toLowerCase().includes(normalizedQuery),
      )
    : contextViewData.topicPerformance;

  const displayedTopics = showAllTopics
    ? matchingTopics
    : matchingTopics.slice(0, 5);

  const historyHref = `/progress/history${contextQuery}`;
  const practiceHref = `/practice${contextQuery}`;
  const learnHref = `/learn${contextQuery}`;

  function handleSelectTopic(topic: TopicPerformanceItem) {
    const label = contextViewData.subjectName || 'your selected subject';
    notify(
      `${topic.title}: ${topic.scorePercent}% accuracy across ${label} practice checks.`,
    );
  }

  function handleViewTestHistory() {
    router.push(historyHref);
  }

  function handleSelectTest(_test: RecentTestPerformanceItem) {
    router.push(historyHref);
  }

  function handleSelectAchievement(item: AchievementItem) {
    notify(
      `Achievement: ${item.title} — ${item.description}. Live milestone tracking syncs once user accounts and persistence are enabled.`,
    );
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs, Heading & View Test History */}
      <ProgressHeaderBar historyHref={historyHref} />

      {/* Dismissible Placeholder Notice */}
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

      {/* Row 3: Learning Journey Overview Banner */}
      <ProgressOverviewBanner
        title={data.bannerTitle}
        subtitle={data.bannerSubtitle}
        pillars={data.bannerPillars}
      />

      {hasContextConfig && !hasEnrolledPaths ? (
        <div className="rounded-card border border-border bg-surface p-6 text-center shadow-card sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Compass className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <h2 className="mt-3 type-h3 text-ink">
            Choose a Learning Path to view your progress.
          </h2>
          <p className="mx-auto mt-1 max-w-md type-small text-ink-secondary">
            Select a Learning Path to track topics, test scores, performance trends, and learning goals.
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
          {/* Row 4: 5-Card KPI Statistics Row */}
          <ProgressStatsGrid items={contextViewData.kpiCards} />

          {/* Row 5: Overall Progress + Performance Trend + Achievements */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <OverallProgressCard breakdown={contextViewData.overallBreakdown} />
            </div>
            <div className="lg:col-span-5">
              <PerformanceTrendCard
                key={selectedSubjectAdminId || 'default'}
                seriesList={contextViewData.trendSeries}
                practiceHref={practiceHref}
              />
            </div>
            <div className="lg:col-span-3">
              <AchievementsCard
                achievements={contextViewData.achievements}
                onSelectAchievement={handleSelectAchievement}
              />
            </div>
          </div>

          {/* Row 6: Topic-wise Performance + Recent Test Performance + Next Goal */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <TopicPerformanceCard
                topics={displayedTopics}
                totalMatchingCount={matchingTopics.length}
                showAll={showAllTopics}
                searchQuery={searchQuery}
                onToggleShowAll={() => setShowAllTopics((prev) => !prev)}
                onSelectTopic={handleSelectTopic}
                onClearSearch={() => setSearchQuery('')}
              />
            </div>
            <div className="lg:col-span-4">
              <RecentTestPerformanceCard
                tests={contextViewData.recentTests}
                showAll={false}
                practiceHref={practiceHref}
                onToggleShowAll={handleViewTestHistory}
                onSelectTest={handleSelectTest}
              />
            </div>
            <div className="lg:col-span-3">
              <NextGoalCard
                goal={contextViewData.nextGoal}
                learnHref={learnHref}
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
