'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Compass, Layers, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {LearningContextCard} from '@/components/learn/LearningContextCard';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {mapTestDefinitionToItem} from '@/data/practice';
import {PRACTICE_TEST_DEFINITIONS} from '@/data/practiceTestsCatalog';
import {
  loadCustomPracticeTests,
  loadPracticeState,
  saveCustomPracticeTest,
  startFreshTestAttempt,
} from '@/lib/practiceStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {LearningLanguage} from '@/types/learn';
import type {
  PracticeCategoryId,
  PracticeDifficulty,
  PracticeOverviewSummary,
  PracticePageData,
  PracticeSortBy,
  PracticeTestDefinition,
  PracticeTestItem,
  PracticeTestStatus,
  PracticeTestTypeFilter,
  StoredTestRecord,
} from '@/types/practice';
import {CustomTestModal} from './CustomTestModal';
import {PracticeCategoryTabs} from './PracticeCategoryTabs';
import {
  PracticeFilterToolbar,
  type PracticeFilterValues,
} from './PracticeFilterToolbar';
import {PracticeHeaderBar} from './PracticeHeaderBar';
import {PracticeJourneyCard} from './PracticeJourneyCard';
import {PracticeOverviewStatsCard} from './PracticeOverviewStatsCard';
import {PracticeTestListCard} from './PracticeTestListCard';

interface PracticeViewProps {
  data: PracticePageData;
  isMockData?: boolean;
}

const DIFFICULTY_RANK: Record<PracticeDifficulty, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export function PracticeView({data, isMockData = true}: PracticeViewProps) {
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
  const [isCustomTestOpen, setIsCustomTestOpen] = useState(false);

  const [activeCategory, setActiveCategory] =
    useState<PracticeCategoryId>('all');
  const [selectedDifficulties, setSelectedDifficulties] = useState<
    PracticeDifficulty[]
  >([]);
  const [selectedTestTypes, setSelectedTestTypes] = useState<
    PracticeTestTypeFilter[]
  >([]);
  const [selectedStatus, setSelectedStatus] = useState<
    'all' | PracticeTestStatus
  >('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [sortBy, setSortBy] = useState<PracticeSortBy>('latest');
  const [showAllTests, setShowAllTests] = useState(false);

  const [storedRecords, setStoredRecords] = useState<Record<
    string,
    StoredTestRecord
  > | null>(null);
  const [customDefinitions, setCustomDefinitions] = useState<
    PracticeTestDefinition[]
  >([]);

  // Hydrate persisted attempts, scores, and user-created custom tests from localStorage
  useEffect(() => {
    setStoredRecords(loadPracticeState(isMockData));
    setCustomDefinitions(loadCustomPracticeTests(isMockData));
  }, [isMockData]);

  // Reset topic filter & expanded pagination when active subject changes
  useEffect(() => {
    setSelectedTopic('all');
    setShowAllTests(false);
  }, [selectedSubjectAdminId]);

  const allTestDefinitions = useMemo(
    () => (isMockData ? [...customDefinitions, ...PRACTICE_TEST_DEFINITIONS] : []),
    [isMockData, customDefinitions],
  );

  // Merge static catalog tests with user-created Custom Tests & live status/scores
  const liveTests = useMemo<PracticeTestItem[]>(() => {
    const customItems = customDefinitions.map((def, idx) =>
      mapTestDefinitionToItem(def, -1000 + idx),
    );
    const merged = [...customItems, ...data.tests];

    if (!storedRecords) return merged;

    return merged.map((test) => {
      const stored = storedRecords[test.id];
      if (!stored) return test;
      return {
        ...test,
        status: stored.status,
        latestPercentage:
          stored.latestResult?.percentage ?? test.latestPercentage ?? null,
      };
    });
  }, [customDefinitions, data.tests, storedRecords]);

  // Scope tests strictly to the active Subject from Learning Context
  const subjectTests = useMemo(() => {
    if (!selectedSubjectAdminId) return [];
    return liveTests.filter(
      (test) => test.adminSubjectId === selectedSubjectAdminId,
    );
  }, [liveTests, selectedSubjectAdminId]);

  // Dynamic Practice Stats for the active Subject
  const subjectStatsOverview = useMemo<PracticeOverviewSummary>(() => {
    const availableTests = subjectTests.length;
    const completedList = subjectTests.filter((t) => t.status === 'completed');
    const completedTests = completedList.length;
    const inProgressTests = subjectTests.filter(
      (t) => t.status === 'in-progress',
    ).length;
    const notStartedTests = subjectTests.filter(
      (t) => t.status === 'not-started',
    ).length;

    const scoredCompleted = completedList.filter(
      (t): t is PracticeTestItem & {latestPercentage: number} =>
        typeof t.latestPercentage === 'number',
    );
    const averageScorePercent =
      scoredCompleted.length > 0
        ? Math.round(
            scoredCompleted.reduce(
              (acc, item) => acc + item.latestPercentage,
              0,
            ) / scoredCompleted.length,
          )
        : null;

    const completionPercent =
      availableTests > 0
        ? Math.round((completedTests / availableTests) * 100)
        : 0;

    return {
      ...data.overview,
      subjectCode: selectedSubject?.shortCode ?? data.overview.subjectCode,
      title: selectedSubject
        ? `${selectedSubject.name} – Practice Tests`
        : data.overview.title,
      availableTests,
      completedTests,
      totalTests: availableTests,
      inProgressTests,
      notStartedTests,
      averageScorePercent,
      completionPercent,
    };
  }, [data.overview, selectedSubject, subjectTests]);

  // Step 1: Category Tab filter
  const categoryFilteredTests = useMemo(() => {
    if (activeCategory === 'all') return subjectTests;
    if (activeCategory === 'my-tests') {
      return subjectTests.filter(
        (test) => test.bookmarked || test.status !== 'not-started',
      );
    }
    return subjectTests.filter((test) => test.category === activeCategory);
  }, [subjectTests, activeCategory]);

  // Difficulty counts derived from current Subject + Tab tests
  const difficultyCounts = useMemo<Record<PracticeDifficulty, number>>(() => {
    const counts: Record<PracticeDifficulty, number> = {
      beginner: 0,
      intermediate: 0,
      advanced: 0,
    };
    for (const test of categoryFilteredTests) {
      counts[test.difficulty] = (counts[test.difficulty] ?? 0) + 1;
    }
    return counts;
  }, [categoryFilteredTests]);

  // Available unique topics for active Subject
  const availableTopics = useMemo(() => {
    const topicSet = new Set<string>();
    for (const test of subjectTests) {
      for (const topic of test.topics) {
        topicSet.add(topic);
      }
    }
    return Array.from(topicSet).sort((a, b) => a.localeCompare(b));
  }, [subjectTests]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Step 2: Apply Sidebar Filters + Search + Sorting
  const matchingTests = useMemo(() => {
    const filtered = categoryFilteredTests.filter((test) => {
      if (
        selectedDifficulties.length > 0 &&
        !selectedDifficulties.includes(test.difficulty)
      ) {
        return false;
      }

      if (
        selectedTestTypes.length > 0 &&
        !selectedTestTypes.includes(test.testType)
      ) {
        return false;
      }

      if (selectedStatus !== 'all' && test.status !== selectedStatus) {
        return false;
      }

      if (
        selectedTopic !== 'all' &&
        !test.topics.some(
          (t) => t.toLowerCase() === selectedTopic.toLowerCase(),
        )
      ) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = [
          test.title,
          test.subtitle,
          test.subjectName,
          test.sectionName ?? '',
          ...test.topics,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'difficulty') {
        const diffDelta =
          DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
        if (diffDelta !== 0) return diffDelta;
      } else if (sortBy === 'questions-desc') {
        const qDelta = b.questionCount - a.questionCount;
        if (qDelta !== 0) return qDelta;
      } else if (sortBy === 'duration-asc') {
        const dDelta = a.durationMinutes - b.durationMinutes;
        if (dDelta !== 0) return dDelta;
      } else {
        // Latest: custom tests sorted newest-first, then catalog order
        if (a.isCustom !== b.isCustom) {
          return a.isCustom ? -1 : 1;
        }
        if (a.createdAt && b.createdAt && a.createdAt !== b.createdAt) {
          return b.createdAt.localeCompare(a.createdAt);
        }
      }
      return (a.orderIndex ?? 0) - (b.orderIndex ?? 0);
    });
  }, [
    categoryFilteredTests,
    selectedDifficulties,
    selectedTestTypes,
    selectedStatus,
    selectedTopic,
    normalizedQuery,
    sortBy,
  ]);

  const displayedTests = showAllTests
    ? matchingTests
    : matchingTests.slice(0, 6);

  const hasFacetFilters =
    selectedDifficulties.length > 0 ||
    selectedTestTypes.length > 0 ||
    selectedStatus !== 'all' ||
    selectedTopic !== 'all';

  function handleLanguageChange(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    notify(
      nextLanguage === 'hinglish'
        ? 'Switched practice language preview to Hinglish (EN + Hindi).'
        : 'Switched practice language preview to English.',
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
        `Removed ${targetPath.name} from enrolled paths. Your test progress remains preserved.`,
      );
    }
  }

  function handleSelectCategory(category: PracticeCategoryId) {
    setActiveCategory(category);
    setShowAllTests(false);
    clearNotice();
  }

  function handleToggleDifficulty(difficulty: PracticeDifficulty) {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((item) => item !== difficulty)
        : [...prev, difficulty],
    );
    setShowAllTests(false);
  }

  function handleToggleTestType(testType: PracticeTestTypeFilter) {
    setSelectedTestTypes((prev) =>
      prev.includes(testType)
        ? prev.filter((item) => item !== testType)
        : [...prev, testType],
    );
    setShowAllTests(false);
  }

  function handleApplyFilters(next: PracticeFilterValues) {
    setSelectedDifficulties(next.difficulties);
    setSelectedTestTypes(next.testTypes);
    setSelectedStatus(next.status);
    setSelectedTopic(next.topic);
    setShowAllTests(false);
  }

  function handleResetFilters() {
    setActiveCategory('all');
    setSelectedDifficulties([]);
    setSelectedTestTypes([]);
    setSelectedStatus('all');
    setSelectedTopic('all');
    setSearchQuery('');
    setShowAllTests(false);
  }

  /**
   * Preserves existing Practice Test Runner routing:
   * - Start Test (not-started) -> /practice/[testId]?view=instructions
   * - Continue Test (in-progress) -> /practice/[testId]?view=attempt
   * - Retake Test (completed) -> /practice/[testId]?view=instructions&retake=1
   */
  function handleTestAction(test: PracticeTestItem) {
    if (test.status === 'in-progress') {
      router.push(`/practice/${test.id}?view=attempt`);
      return;
    }

    if (test.status === 'completed') {
      router.push(`/practice/${test.id}?view=instructions&retake=1`);
      return;
    }

    router.push(`/practice/${test.id}?view=instructions`);
  }

  function handleViewCompletedResult(test: PracticeTestItem) {
    router.push(`/practice/${test.id}?view=result`);
  }

  function handleStartCustomTest(definition: PracticeTestDefinition) {
    saveCustomPracticeTest(definition);
    const attemptRecord = startFreshTestAttempt(definition.id);
    setCustomDefinitions((prev) => [
      definition,
      ...prev.filter((item) => item.id !== definition.id),
    ]);
    setStoredRecords((prev) => ({
      ...(prev ?? {}),
      [definition.id]: attemptRecord,
    }));
    setIsCustomTestOpen(false);
    router.push(`/practice/${definition.id}?view=attempt`);
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs, Page Heading & Language Toggle */}
      <PracticeHeaderBar
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      {/* Dismissible Info Notice */}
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
          aria-labelledby="practice-empty-path-title"
          className="rounded-card border border-border bg-surface p-8 text-center shadow-card sm:p-10"
        >
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Compass className="h-6 w-6" strokeWidth={1.85} />
          </span>
          <h2
            id="practice-empty-path-title"
            className="mt-4 type-h3 font-bold text-ink"
          >
            Choose a Learning Path to start practicing.
          </h2>
          <p className="mx-auto mt-1.5 max-w-md type-small text-ink-secondary">
            Enroll in a Learning Path to unlock subject-wise topic tests, section assessments, full mocks, and custom practice tests.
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
            Switch to another enrolled path or explore other Learning Paths to access subject practice tests.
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
          {/* Row 3: Category Filter Tabs + Custom Test Builder Trigger */}
          <PracticeCategoryTabs
            categories={data.categories}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            onOpenCustomTest={() => setIsCustomTestOpen(true)}
            disabled={mappedSubjects.length === 0}
          />

          {/* Row 4: Compact Horizontal Filter Toolbar & Responsive Drawer */}
          <PracticeFilterToolbar
            selectedDifficulties={selectedDifficulties}
            difficultyCounts={difficultyCounts}
            selectedTestTypes={selectedTestTypes}
            selectedStatus={selectedStatus}
            selectedTopic={selectedTopic}
            availableTopics={availableTopics}
            sortBy={sortBy}
            onToggleDifficulty={handleToggleDifficulty}
            onToggleTestType={handleToggleTestType}
            onSelectStatus={(status) => {
              setSelectedStatus(status);
              setShowAllTests(false);
            }}
            onSelectTopic={(topic) => {
              setSelectedTopic(topic);
              setShowAllTests(false);
            }}
            onSortChange={(nextSort) => setSortBy(nextSort)}
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />

          {/* Row 5: 2-Column Practice Workspace (~67% Available Tests | ~33% Journey & Stats) */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Main Column: Available Tests List */}
            <div className="lg:col-span-8">
              <PracticeTestListCard
                tests={displayedTests}
                totalMatchingCount={matchingTests.length}
                showAll={showAllTests}
                searchQuery={searchQuery}
                emptyReason={
                  subjectTests.length === 0
                    ? 'no-subject-tests'
                    : normalizedQuery.length > 0 && !hasFacetFilters
                      ? 'no-search-match'
                      : 'no-filter-match'
                }
                onSearchChange={(val) => {
                  setSearchQuery(val);
                  setShowAllTests(false);
                }}
                onToggleShowAll={() => setShowAllTests((prev) => !prev)}
                onTestAction={handleTestAction}
                onViewResult={handleViewCompletedResult}
                onClearFilters={handleResetFilters}
                onOpenCustomTest={() => setIsCustomTestOpen(true)}
              />
            </div>

            {/* Right Supporting Rail: Practice Journey + Practice Stats */}
            <aside
              aria-label="Practice journey and statistics"
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-6"
            >
              <PracticeJourneyCard
                steps={data.journeySteps}
                language={language}
              />

              <PracticeOverviewStatsCard overview={subjectStatsOverview} />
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

      {/* Custom Test Builder Modal */}
      <CustomTestModal
        isOpen={isCustomTestOpen}
        onClose={() => setIsCustomTestOpen(false)}
        mappedSubjects={mappedSubjects}
        initialSubjectAdminId={selectedSubjectAdminId}
        allTestDefinitions={allTestDefinitions}
        onStartCustomTest={handleStartCustomTest}
      />
    </div>
  );
}
