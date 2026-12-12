'use client';

import {X} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import type {DashboardData, QuickActionItem} from '@/types/dashboard';
import {ContinueLearningCard} from './ContinueLearningCard';
import {useDashboard} from './DashboardContext';
import {LearningProgressCard} from './LearningProgressCard';
import {LearningStreakCard} from './LearningStreakCard';
import {PracticeStatsCard} from './PracticeStatsCard';
import {QuickActionsGrid} from './QuickActionsGrid';
import {RecommendedTopicsCard} from './RecommendedTopicsCard';
import {UpcomingTestCard} from './UpcomingTestCard';
import {WelcomeBanner} from './WelcomeBanner';

interface DashboardViewProps {
  data: DashboardData;
}

export function DashboardView({data}: DashboardViewProps) {
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} = useDashboard();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredModules = normalizedQuery
    ? data.continueLearning.filter(
        (item) =>
          item.subjectTitle.toLowerCase().includes(normalizedQuery) ||
          item.moduleSubtitle.toLowerCase().includes(normalizedQuery),
      )
    : data.continueLearning;

  const filteredTopics = normalizedQuery
    ? data.recommendedTopics.filter(
        (topic) =>
          topic.title.toLowerCase().includes(normalizedQuery) ||
          topic.description.toLowerCase().includes(normalizedQuery) ||
          topic.sectionLabel.toLowerCase().includes(normalizedQuery),
      )
    : data.recommendedTopics;

  function handleQuickAction(action: QuickActionItem) {
    const target = document.getElementById(action.targetSectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    notify(`Selected "${action.title}" — ${action.subtitle}.`);
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Dismissible Interactive Preview Status Banner */}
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

      {/* Row 1: Welcome Banner */}
      <WelcomeBanner user={data.user} />

      {/* Row 2: Quick Action Cards (4 / 2 / 1) */}
      <QuickActionsGrid items={data.quickActions} onActionSelect={handleQuickAction} />

      {/* Row 3: Learning Progress + Practice Test Stats + Learning Streak */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <LearningProgressCard
            progress={data.learningProgress}
            onInspect={() =>
              notify(
                `${data.learningProgress.trackLabel}: ${data.learningProgress.overallPercent}% overall progress (${data.learningProgress.completedCount} completed, ${data.learningProgress.inProgressCount} in progress).`,
              )
            }
          />
        </div>

        <div className="lg:col-span-5">
          <PracticeStatsCard
            stats={data.practiceStats}
            onInspect={() =>
              notify(
                `Practice summary: ${data.practiceStats.passed} of ${data.practiceStats.testsTaken} tests passed; ${data.practiceStats.toImprove} topics flagged for revision.`,
              )
            }
          />
        </div>

        <div className="lg:col-span-3">
          <LearningStreakCard
            streak={data.streak}
            onInspect={() =>
              notify(
                `Current learning streak: ${data.streak.days} consecutive days (${data.streak.weeklyGoalCompleted}/${data.streak.weeklyGoalTarget} this week).`,
              )
            }
          />
        </div>
      </div>

      {/* Row 4: Continue Learning (Left) + Upcoming Test & Recommended Topics (Right) */}
      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <ContinueLearningCard
            modules={filteredModules}
            searchQuery={searchQuery}
            onResumeModule={(item) =>
              notify(
                `Ready to resume ${item.subjectTitle} (${item.moduleSubtitle}) — ${item.progressPercent}% complete.`,
              )
            }
            onViewAll={() =>
              notify('All 10 JavaScript Beginner MVP sections will open in the Curriculum view.')
            }
            onClearSearch={() => setSearchQuery('')}
          />
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6 lg:gap-6">
          <UpcomingTestCard
            test={data.upcomingTest}
            onStartTest={(test) =>
              notify(
                `${test.title} (${test.questionCount} questions · ${test.durationMinutes} Min · ${test.levelLabel}) is ready for the Assessment module.`,
              )
            }
          />

          <RecommendedTopicsCard
            topics={filteredTopics}
            searchQuery={searchQuery}
            onSelectTopic={(topic) =>
              notify(`Selected ${topic.title} (${topic.sectionLabel}) — ${topic.description}.`)
            }
            onViewAll={() =>
              notify('Showing recommended next topics from your JavaScript Beginner learning path.')
            }
          />
        </div>
      </div>
    </div>
  );
}
