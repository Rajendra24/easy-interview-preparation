'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';
import {X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import type {
  AchievementItem,
  ProgressPageData,
  RecentTestPerformanceItem,
  TopicPerformanceItem,
} from '@/types/progress';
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
}

export function ProgressView({data}: ProgressViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [showAllTopics, setShowAllTopics] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingTopics = normalizedQuery
    ? data.topicPerformance.filter((topic) =>
        topic.title.toLowerCase().includes(normalizedQuery),
      )
    : data.topicPerformance;

  const displayedTopics = showAllTopics
    ? matchingTopics
    : matchingTopics.slice(0, 5);

  function handleSelectTopic(topic: TopicPerformanceItem) {
    notify(
      `${topic.title}: ${topic.scorePercent}% sample accuracy across JavaScript Beginner practice checks.`,
    );
  }

  function handleViewTestHistory() {
    router.push('/progress/history');
  }

  function handleSelectTest(_test: RecentTestPerformanceItem) {
    router.push('/progress/history');
  }

  function handleSelectAchievement(item: AchievementItem) {
    notify(
      `Achievement: ${item.title} — ${item.description}. Live milestone tracking syncs once user accounts and persistence are enabled.`,
    );
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs & Heading */}
      <ProgressHeaderBar />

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

      {/* Row 2: Learning Journey Overview Banner */}
      <ProgressOverviewBanner
        title={data.bannerTitle}
        subtitle={data.bannerSubtitle}
        pillars={data.bannerPillars}
      />

      {/* Row 3: 5-Card KPI Statistics Row */}
      <ProgressStatsGrid items={data.kpiCards} />

      {/* Row 4: Overall Progress + Performance Trend + Achievements */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <OverallProgressCard breakdown={data.overallBreakdown} />
        </div>
        <div className="lg:col-span-5">
          <PerformanceTrendCard seriesList={data.trendSeries} />
        </div>
        <div className="lg:col-span-3">
          <AchievementsCard
            achievements={data.achievements}
            onSelectAchievement={handleSelectAchievement}
          />
        </div>
      </div>

      {/* Row 5: Topic-wise Performance + Recent Test Performance + Next Goal */}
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
            tests={data.recentTests}
            showAll={false}
            onToggleShowAll={handleViewTestHistory}
            onSelectTest={handleSelectTest}
          />
        </div>
        <div className="lg:col-span-3">
          <NextGoalCard goal={data.nextGoal} />
        </div>
      </div>
    </div>
  );
}
