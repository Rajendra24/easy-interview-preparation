'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {formatSubmissionTimestamp} from '@/lib/practiceScoring';
import {loadPracticeState} from '@/lib/practiceStorage';
import type {
  PracticeCategoryId,
  PracticePageData,
  PracticeQuickActionItem,
  PracticeTestItem,
  RecentAttemptedTestItem,
  StoredTestRecord,
} from '@/types/practice';
import {PracticeCategoryTabs} from './PracticeCategoryTabs';
import {PracticeHeaderBar} from './PracticeHeaderBar';
import {PracticeOverviewBanner} from './PracticeOverviewBanner';
import {PracticeOverviewStatsCard} from './PracticeOverviewStatsCard';
import {PracticeQuickActionsCard} from './PracticeQuickActionsCard';
import {PracticeTestListCard} from './PracticeTestListCard';
import {RecentTestsCard} from './RecentTestsCard';

interface PracticeViewProps {
  data: PracticePageData;
}

const CATEGORY_LIST_TITLES: Record<PracticeCategoryId, string> = {
  all: 'Topic-wise Tests',
  'topic-wise': 'Topic-wise Tests',
  'full-length': 'Full Length Tests',
  interview: 'Interview Tests',
  'my-tests': 'My Tests',
};

export function PracticeView({data}: PracticeViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, clearNotice} =
    useWorkspace();
  const [activeCategory, setActiveCategory] = useState<PracticeCategoryId>('all');
  const [showAllTests, setShowAllTests] = useState(false);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [storedRecords, setStoredRecords] = useState<Record<
    string,
    StoredTestRecord
  > | null>(null);

  // Sync live test status & results from localStorage
  useEffect(() => {
    setStoredRecords(loadPracticeState());
  }, []);

  const liveTests = useMemo<PracticeTestItem[]>(() => {
    if (!storedRecords) return data.tests;
    return data.tests.map((test) => {
      const stored = storedRecords[test.id];
      if (!stored) return test;
      return {
        ...test,
        status: stored.status,
      };
    });
  }, [data.tests, storedRecords]);

  const liveRecentAttempts = useMemo<RecentAttemptedTestItem[]>(() => {
    if (!storedRecords) return data.recentAttempts;
    return data.recentAttempts.map((item) => {
      const stored = storedRecords[item.testId];
      if (!stored) return item;
      const latest = stored.latestResult;
      return {
        ...item,
        status: stored.status,
        scoredMarks: latest ? latest.scoredMarks : item.scoredMarks,
        percentage: latest ? latest.percentage : item.percentage,
        totalMarks: latest ? latest.totalMarks : item.totalMarks,
        attemptedAt: latest
          ? formatSubmissionTimestamp(latest.submittedAt)
          : stored.activeAttempt
            ? 'In Progress'
            : item.attemptedAt,
      };
    });
  }, [data.recentAttempts, storedRecords]);

  const liveOverview = useMemo(() => {
    if (!storedRecords) return data.overview;
    const completedTests = liveTests.filter(
      (test) => test.status === 'completed',
    ).length;
    const inProgressTests = liveTests.filter(
      (test) => test.status === 'in-progress',
    ).length;
    const notStartedTests = liveTests.filter(
      (test) => test.status === 'not-started',
    ).length;
    const totalTests = liveTests.length;
    const completionPercent =
      totalTests > 0 ? Math.round((completedTests / totalTests) * 100) : 0;

    return {
      ...data.overview,
      completedTests,
      inProgressTests,
      notStartedTests,
      totalTests,
      completionPercent,
    };
  }, [data.overview, liveTests, storedRecords]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryFilteredTests = liveTests.filter((test) => {
    if (activeCategory === 'all') {
      return true;
    }
    if (activeCategory === 'my-tests') {
      return test.bookmarked || test.status !== 'not-started';
    }
    return test.category === activeCategory;
  });

  const matchingTests = normalizedQuery
    ? categoryFilteredTests.filter(
        (test) =>
          test.title.toLowerCase().includes(normalizedQuery) ||
          test.subtitle.toLowerCase().includes(normalizedQuery),
      )
    : categoryFilteredTests;

  const displayedTests = showAllTests ? matchingTests : matchingTests.slice(0, 4);

  function handleSelectCategory(category: PracticeCategoryId) {
    setActiveCategory(category);
    setShowAllTests(false);
    clearNotice();
  }

  /**
   * Required navigation behavior:
   * - Start Test (not-started) -> /practice/[testId]?view=instructions
   * - Continue (in-progress) -> /practice/[testId]?view=attempt
   * - Retake (completed) -> /practice/[testId]?view=instructions&retake=1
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

  /**
   * Clicking a completed test in Recently Attempted opens ?view=result;
   * in-progress opens ?view=attempt; not-started opens ?view=instructions.
   */
  function handleSelectRecentAttempt(attempt: RecentAttemptedTestItem) {
    if (attempt.status === 'completed') {
      router.push(`/practice/${attempt.testId}?view=result`);
      return;
    }
    if (attempt.status === 'in-progress') {
      router.push(`/practice/${attempt.testId}?view=attempt`);
      return;
    }
    router.push(`/practice/${attempt.testId}?view=instructions`);
  }

  function handleQuickAction(action: PracticeQuickActionItem) {
    if (action.id === 'interview') {
      const interviewTest = liveTests.find((t) => t.category === 'interview');
      if (interviewTest) {
        const view =
          interviewTest.status === 'in-progress' ? 'attempt' : 'instructions';
        router.push(`/practice/${interviewTest.id}?view=${view}`);
      }
      return;
    }

    if (action.id === 'weak-areas') {
      const inProgressOrBasics =
        liveTests.find((t) => t.status === 'in-progress') ?? liveTests[0];
      if (inProgressOrBasics) {
        router.push(`/practice/${inProgressOrBasics.id}?view=instructions`);
      }
      return;
    }

    const availableTests = liveTests.filter((t) => t.status !== 'completed');
    const selected = availableTests[0] ?? liveTests[0];
    if (selected) {
      router.push(`/practice/${selected.id}?view=instructions`);
    }
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs & Heading */}
      <PracticeHeaderBar />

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

      {/* Row 2: JavaScript Practice Tests Overview Banner */}
      <PracticeOverviewBanner overview={liveOverview} />

      {/* Row 3: Category Filter Tabs */}
      <PracticeCategoryTabs
        categories={data.categories}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Row 4: Two-Column Workspace Split (Left: Tests & Recent | Right: Overview Stats & Quick Actions) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
          <PracticeTestListCard
            title={CATEGORY_LIST_TITLES[activeCategory]}
            tests={displayedTests}
            totalMatchingCount={matchingTests.length}
            showAll={showAllTests}
            searchQuery={searchQuery}
            onToggleShowAll={() => setShowAllTests((prev) => !prev)}
            onTestAction={handleTestAction}
            onViewResult={handleViewCompletedResult}
            onClearSearch={() => setSearchQuery('')}
          />

          <RecentTestsCard
            attempts={liveRecentAttempts}
            showAll={showAllRecent}
            onToggleShowAll={() => setShowAllRecent((prev) => !prev)}
            onSelectAttempt={handleSelectRecentAttempt}
          />
        </div>

        <aside
          aria-label="Practice statistics and quick actions"
          className="flex flex-col gap-5 lg:col-span-4 lg:gap-6"
        >
          <PracticeOverviewStatsCard overview={liveOverview} />

          <PracticeQuickActionsCard
            actions={data.quickActions}
            onActionSelect={handleQuickAction}
          />
        </aside>
      </div>
    </div>
  );
}
