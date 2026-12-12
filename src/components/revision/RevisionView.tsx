'use client';

import {useRouter} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';
import {X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {resolveRevisionTopicSlug} from '@/data/revisionTopicsContent';
import {resolveWeakAreaSlug} from '@/data/revisionWeakAreas';
import {
  getAllTopicRevisionProgress,
  getLastActiveRevisionTopicSlug,
} from '@/lib/revisionStorage';
import type {
  ContinueRevisionItem,
  QuickRevisionToolItem,
  RevisionPageData,
  RevisionResourceItem,
  RevisionTopicItem,
  TopicRevisionProgressRecord,
  WeakAreaItem,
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
}

export function RevisionView({data}: RevisionViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [savedProgressMap, setSavedProgressMap] = useState<
    Record<string, TopicRevisionProgressRecord>
  >({});

  useEffect(() => {
    setSavedProgressMap(getAllTopicRevisionProgress());
  }, []);

  const syncedTopics = useMemo(
    () =>
      data.topics.map((topic) => {
        const slug = resolveRevisionTopicSlug(topic.id);
        const saved = slug ? savedProgressMap[slug] : undefined;
        if (!saved) return topic;
        return {
          ...topic,
          status: saved.revised
            ? ('revised' as const)
            : saved.completedTabs.length > 1
              ? ('in-progress' as const)
              : topic.status === 'revised'
                ? ('in-progress' as const)
                : topic.status,
        };
      }),
    [data.topics, savedProgressMap],
  );

  const syncedStats = useMemo(() => {
    const totalTopics = syncedTopics.length;
    const revisedCount = syncedTopics.filter(
      (topic) => topic.status === 'revised',
    ).length;
    const needFocusCount = syncedTopics.filter(
      (topic) => topic.status === 'need-focus',
    ).length;
    const progressPercent =
      totalTopics > 0 ? Math.round((revisedCount / totalTopics) * 100) : 0;

    return {
      totalTopics,
      revisedCount,
      needFocusCount,
      progressPercent,
    };
  }, [syncedTopics]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingTopics = normalizedQuery
    ? syncedTopics.filter(
        (topic) =>
          topic.title.toLowerCase().includes(normalizedQuery) ||
          topic.summaryNote.toLowerCase().includes(normalizedQuery),
      )
    : syncedTopics;

  const displayedTopics = showAllTopics
    ? matchingTopics
    : matchingTopics.slice(0, 6);

  function handleReviseWeakArea(item: WeakAreaItem) {
    const slug = resolveWeakAreaSlug(item.id) ?? 'async-javascript';
    router.push(`/revision/weak-areas?topic=${slug}`);
  }

  function handleViewAllWeakAreas() {
    router.push('/revision/weak-areas');
  }

  function handleSelectTool(tool: QuickRevisionToolItem) {
    if (!tool.available) {
      notify(
        `${tool.title} is Coming Soon in a future release. Topic Summaries, Cheat Sheets, and Flashcards are ready to use now.`,
      );
      return;
    }

    const activeSlug = getLastActiveRevisionTopicSlug();
    if (tool.id === 'topic-summaries') {
      router.push(`/revision/${activeSlug}?tab=summary`);
      return;
    }
    if (tool.id === 'cheat-sheets') {
      router.push(`/revision/${activeSlug}?tab=concepts`);
      return;
    }
    if (tool.id === 'flashcards') {
      router.push(`/revision/${activeSlug}?tab=flashcards`);
    }
  }

  function handleContinueRevision(_item: ContinueRevisionItem) {
    const activeSlug = getLastActiveRevisionTopicSlug();
    router.push(`/revision/${activeSlug}`);
  }

  function handleSelectTopic(topic: RevisionTopicItem) {
    const slug = resolveRevisionTopicSlug(topic.id) ?? 'javascript-basics';
    router.push(`/revision/${slug}`);
  }

  function handleSelectResource(resource: RevisionResourceItem) {
    const activeSlug = getLastActiveRevisionTopicSlug();
    if (resource.id === 'res-key-concepts') {
      router.push(`/revision/${activeSlug}?tab=concepts`);
      return;
    }
    if (resource.id === 'res-common-questions') {
      router.push(`/revision/${activeSlug}?tab=qa`);
      return;
    }
    router.push(`/revision/${activeSlug}`);
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs & Heading */}
      <RevisionHeaderBar />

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

      {/* Row 2: Revise · Practice · Improve Overview Banner */}
      <RevisionOverviewBanner
        title={data.bannerTitle}
        subtitle={data.bannerSubtitle}
        pillars={data.bannerPillars}
      />

      {/* Row 3: Two-Column Stacked Workspace (Left: Overview + Quick Revision | Right: Weak Areas + Continue Revision) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
          <RevisionStatsCard stats={syncedStats} />
          <QuickRevisionToolsCard
            tools={data.quickTools}
            onSelectTool={handleSelectTool}
          />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
          <WeakAreasCard
            weakAreas={data.weakAreas}
            showAll={false}
            onToggleShowAll={handleViewAllWeakAreas}
            onReviseTopic={handleReviseWeakArea}
          />
          <ContinueRevisionCard
            item={data.continueRevision}
            onContinue={handleContinueRevision}
          />
        </div>
      </div>

      {/* Row 4: Revision by Topics + Revision Resources */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <RevisionTopicsCard
            topics={displayedTopics}
            totalMatchingCount={matchingTopics.length}
            showAll={showAllTopics}
            searchQuery={searchQuery}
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
    </div>
  );
}
