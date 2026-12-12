'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {buildInterviewSessionId} from '@/data/interviewSetup';
import {getStoredInterviewSession} from '@/lib/interviewSessionStorage';
import type {
  ContinuePreparationItem,
  InterviewPageData,
  InterviewQuestionPreview,
  InterviewTopicId,
  InterviewTopicOption,
  PreparationAreaId,
  PreparationAreaItem,
  QuickResourceItem,
} from '@/types/interview';
import {ContinuePreparationCard} from './ContinuePreparationCard';
import {InterviewHeaderBar} from './InterviewHeaderBar';
import {InterviewOverviewBanner} from './InterviewOverviewBanner';
import {InterviewProgressCard} from './InterviewProgressCard';
import {InterviewQuestionsPreviewCard} from './InterviewQuestionsPreviewCard';
import {PreparationAreasCard} from './PreparationAreasCard';
import {QuickResourcesCard} from './QuickResourcesCard';
import {TopicSelectorCard} from './TopicSelectorCard';

interface InterviewViewProps {
  data: InterviewPageData;
}

export function InterviewView({data}: InterviewViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [selectedTopic, setSelectedTopic] =
    useState<InterviewTopicId>('javascript');
  const [selectedArea, setSelectedArea] =
    useState<PreparationAreaId | null>(null);

  const activeQuestionArea: 'interview-questions' | 'coding-practice' =
    selectedArea === 'coding-practice'
      ? 'coding-practice'
      : 'interview-questions';

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleQuestions = data.sampleQuestions
    .filter((item) => item.areaId === activeQuestionArea)
    .filter((item) => {
      if (!normalizedQuery) {
        return true;
      }
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.topicTag.toLowerCase().includes(normalizedQuery)
      );
    });

  function handleSelectTopic(topic: InterviewTopicOption) {
    setSelectedTopic(topic.id);

    if (!topic.available) {
      notify(
        `${topic.label} interview preparation is Coming Soon. JavaScript Beginner is the active MVP v1 preparation track.`,
      );
      return;
    }

    notify(
      `Selected ${topic.label} (${topic.questionCountLabel}) — showing JavaScript Beginner interview preparation areas.`,
    );
  }

  function handleSelectArea(area: PreparationAreaItem) {
    setSelectedArea(area.id);
  }

  function handleSetupArea(area: PreparationAreaItem) {
    const sessionId = buildInterviewSessionId(selectedTopic, area.id);
    router.push(`/interview/${sessionId}?view=setup`);
  }

  function handleSelectQuestion(item: InterviewQuestionPreview) {
    const verb =
      item.status === 'practiced'
        ? 'Reviewing'
        : item.status === 'in-progress'
          ? 'Continuing'
          : 'Starting';

    notify(
      `${verb} "${item.question}" (${item.topicTag} · ${item.levelLabel}). Full answer walkthroughs and practice editor will connect in the backend integration phase.`,
    );
  }

  function handleResume(_item: ContinuePreparationItem) {
    const sessionId = buildInterviewSessionId(
      'javascript',
      'interview-questions',
    );
    const existing = getStoredInterviewSession(sessionId);
    if (existing && existing.status === 'in-progress') {
      router.push(`/interview/${sessionId}?view=session`);
      return;
    }
    if (existing && existing.status === 'completed') {
      router.push(`/interview/${sessionId}?view=result`);
      return;
    }
    router.push(`/interview/${sessionId}?view=setup`);
  }

  function handleSelectResource(resource: QuickResourceItem) {
    notify(
      `${resource.title} (${resource.subtitle}) for JavaScript Beginner will open once the Revision & Resources module is connected.`,
    );
  }

  const selectedTopicOption = data.topics.find((t) => t.id === selectedTopic);

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs & Heading */}
      <InterviewHeaderBar />

      {/* Dismissible Placeholder Status Notice */}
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

      {/* Row 2: Complete Interview Readiness Overview Banner */}
      <InterviewOverviewBanner
        title={data.bannerTitle}
        subtitle={data.bannerSubtitle}
        pillars={data.pillars}
      />

      {/* Row 3: Two-Column Split (Left: Topic, Areas, Continue, Questions | Right: Progress & Quick Resources) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
          <TopicSelectorCard
            topics={data.topics}
            selectedTopic={selectedTopic}
            onSelectTopic={handleSelectTopic}
            onViewAll={() =>
              notify(
                'MVP v1 focuses on JavaScript Beginner (76 Questions). Additional subjects like React, Node.js, MongoDB, and SQL are planned for upcoming releases.',
              )
            }
          />

          {selectedTopicOption && !selectedTopicOption.available && (
            <div className="flex flex-col gap-3 rounded-card border border-warning/30 bg-warning-bg p-card-mobile sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet">
              <div className="min-w-0">
                <p className="type-small font-semibold text-warning-text">
                  {selectedTopicOption.label} Interview Preparation — Coming Soon
                </p>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  JavaScript Beginner is the active preparation track in MVP v1. Switch back to continue practicing JavaScript questions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTopic('javascript')}
                className="inline-flex min-h-control w-fit shrink-0 items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Switch to JavaScript
              </button>
            </div>
          )}

          <PreparationAreasCard
            areas={data.preparationAreas}
            selectedArea={selectedArea}
            onSelectArea={handleSelectArea}
            onSetupArea={handleSetupArea}
          />

          <ContinuePreparationCard
            item={data.continuePreparation}
            onResume={handleResume}
          />

          <InterviewQuestionsPreviewCard
            title={
              activeQuestionArea === 'coding-practice'
                ? 'JavaScript Beginner — Coding Practice'
                : 'JavaScript Beginner — Interview Questions'
            }
            areaId={activeQuestionArea}
            questions={visibleQuestions}
            searchQuery={searchQuery}
            onSelectQuestion={handleSelectQuestion}
            onClearSearch={() => setSearchQuery('')}
          />
        </div>

        <aside
          aria-label="Interview preparation progress and quick resources"
          className="flex flex-col gap-5 lg:col-span-4 lg:gap-6"
        >
          <InterviewProgressCard progress={data.progress} />

          <QuickResourcesCard
            resources={data.quickResources}
            onSelectResource={handleSelectResource}
          />
        </aside>
      </div>
    </div>
  );
}
