'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {ArrowLeft, ListChecks, PanelLeftOpen} from 'lucide-react';
import type {LearningLanguage} from '@/types/learn';
import type {DynamicLessonRouteData, LessonTabId} from '@/types/lesson';
import {LearnTopicContent} from './LearnTopicContent';
import {LessonExamplesTab} from './LessonExamplesTab';
import {LessonHeaderBar} from './LessonHeaderBar';
import {LessonNotesTab} from './LessonNotesTab';
import {LessonPracticeTab} from './LessonPracticeTab';
import {LessonQaTab} from './LessonQaTab';
import {LessonSectionDrawer} from './LessonSectionDrawer';
import {LessonTabs} from './LessonTabs';
import {LessonTopicsDrawer} from './LessonTopicsDrawer';
import {NextTopicCard} from './NextTopicCard';
import {SectionProgressCard} from './SectionProgressCard';
import {SectionTopicsCard} from './SectionTopicsCard';
import {TopicAiAssistantCard} from './TopicAiAssistantCard';

interface LessonWorkspaceViewProps {
  data: DynamicLessonRouteData;
}

export function LessonWorkspaceView({data}: LessonWorkspaceViewProps) {
  const {content} = data;

  const [language, setLanguage] = useState<LearningLanguage>(
    data.defaultLanguage,
  );
  const [activeTab, setActiveTab] = useState<LessonTabId>('learn');
  const [activeTopicId, setActiveTopicId] = useState<string>(
    content.topics[0]?.id ?? '',
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() =>
    content.topics
      .filter((topic) => topic.completedByDefault)
      .map((topic) => topic.id),
  );
  const [sectionsDrawerOpen, setSectionsDrawerOpen] = useState(false);
  const [topicsDrawerOpen, setTopicsDrawerOpen] = useState(false);

  const activeTopicIndex = Math.max(
    0,
    content.topics.findIndex((topic) => topic.id === activeTopicId),
  );
  const activeTopic = content.topics[activeTopicIndex] ?? content.topics[0];
  const nextTopic =
    activeTopicIndex < content.topics.length - 1
      ? content.topics[activeTopicIndex + 1]
      : null;

  const allExamples = useMemo(
    () => [
      ...content.topics.map((topic) => topic.example),
      ...content.extraExamples,
    ],
    [content.topics, content.extraExamples],
  );

  function handleSelectTopic(topicId: string) {
    setActiveTopicId(topicId);
    setActiveTab('learn');
  }

  function handleToggleTopicComplete(topicId: string) {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId],
    );
  }

  function handlePrevTopic() {
    if (activeTopicIndex > 0) {
      setActiveTopicId(content.topics[activeTopicIndex - 1].id);
    }
  }

  function handleNextTopic() {
    if (nextTopic) {
      setActiveTopicId(nextTopic.id);
    }
  }

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Top Workspace Controls: Back to Learn + Collapsible Drawers */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/learn"
            className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-3.5 type-small font-semibold text-ink shadow-header hover:border-brand/50 hover:bg-brand-soft hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to Learn</span>
          </Link>

          <button
            type="button"
            onClick={() => setSectionsDrawerOpen(true)}
            aria-expanded={sectionsDrawerOpen}
            aria-haspopup="dialog"
            className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-3.5 type-small font-semibold text-ink shadow-header hover:border-brand/50 hover:bg-brand-soft hover:text-brand transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <PanelLeftOpen
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{data.subjectName} Sections</span>
            <span className="rounded-pill bg-brand-soft px-2 py-0.5 font-mono type-caption font-bold text-brand tabular-nums">
              {data.currentSection.order}/{data.allSections.length}
            </span>
          </button>
        </div>

        {/* Mobile & Tablet Topics Drawer Trigger (Desktop renders persistent right panel) */}
        <button
          type="button"
          onClick={() => setTopicsDrawerOpen(true)}
          aria-expanded={topicsDrawerOpen}
          aria-haspopup="dialog"
          className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-3.5 type-small font-semibold text-ink shadow-header hover:border-brand/50 hover:bg-brand-soft hover:text-brand transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus xl:hidden"
        >
          <ListChecks
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Topics</span>
          <span className="rounded-pill bg-brand-soft px-2 py-0.5 font-mono type-caption font-bold text-brand tabular-nums">
            {completedTopicIds.length}/{content.topics.length}
          </span>
        </button>
      </div>

      {/* Two-Column Reading-Priority Layout */}
      <div className="flex flex-col gap-field-gap xl:flex-row xl:items-start">
        {/* Primary Flexible Lesson Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-field-gap">
          <LessonHeaderBar
            subjectSlug={data.subjectSlug}
            subjectName={data.subjectName}
            levelSlug={data.levelSlug}
            levelLabel={data.levelLabel}
            currentSection={data.currentSection}
            prevSection={data.prevSection}
            nextSection={data.nextSection}
            language={language}
            onLanguageChange={setLanguage}
          />

          {/* Tabbed Lesson Content Card */}
          <article className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
            <LessonTabs activeTab={activeTab} onSelectTab={setActiveTab} />

            <div
              id={`lesson-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`lesson-tab-${activeTab}`}
              className="p-card-mobile sm:p-card-tablet lg:p-card-desktop"
            >
              {activeTab === 'learn' && activeTopic && (
                <LearnTopicContent
                  topic={activeTopic}
                  language={language}
                  isCompleted={completedTopicIds.includes(activeTopic.id)}
                  hasPrevTopic={activeTopicIndex > 0}
                  hasNextTopic={Boolean(nextTopic)}
                  onToggleComplete={() =>
                    handleToggleTopicComplete(activeTopic.id)
                  }
                  onPrevTopic={handlePrevTopic}
                  onNextTopic={handleNextTopic}
                />
              )}

              {activeTab === 'examples' && (
                <LessonExamplesTab
                  sectionTitle={data.currentSection.title}
                  examples={allExamples}
                  language={language}
                />
              )}

              {activeTab === 'practice' && (
                <LessonPracticeTab
                  sectionTitle={data.currentSection.title}
                  questions={content.practiceQuestions}
                />
              )}

              {activeTab === 'notes' && (
                <LessonNotesTab
                  sectionTitle={data.currentSection.title}
                  quickNotes={content.quickNotes}
                />
              )}

              {activeTab === 'qa' && (
                <LessonQaTab
                  sectionTitle={data.currentSection.title}
                  items={content.interviewQa}
                />
              )}

              {activeTab === 'ask-ai' && activeTopic && (
                <TopicAiAssistantCard
                  topic={activeTopic}
                  language={language}
                  embedded
                />
              )}
            </div>
          </article>

          {/* Compact Next Topic Card for Mobile & Tablet */}
          <div className="xl:hidden">
            <NextTopicCard
              nextTopic={nextTopic}
              nextSection={data.nextSection}
              subjectSlug={data.subjectSlug}
              levelSlug={data.levelSlug}
              onGoNextTopic={handleSelectTopic}
            />
          </div>
        </div>

        {/* Wide Desktop Right Rail (~320px via standard w-80 token): Topics, Progress, Ask AI & Next Topic */}
        <aside
          aria-label="Topic progress and study helpers"
          className="hidden xl:flex xl:w-80 xl:shrink-0 xl:flex-col xl:gap-field-gap"
        >
          <SectionProgressCard
            completedCount={completedTopicIds.length}
            totalCount={content.topics.length}
          />

          <SectionTopicsCard
            topics={content.topics}
            activeTopicId={activeTopic.id}
            completedTopicIds={completedTopicIds}
            onSelectTopic={handleSelectTopic}
          />

          <TopicAiAssistantCard topic={activeTopic} language={language} />

          <NextTopicCard
            nextTopic={nextTopic}
            nextSection={data.nextSection}
            subjectSlug={data.subjectSlug}
            levelSlug={data.levelSlug}
            onGoNextTopic={handleSelectTopic}
          />
        </aside>
      </div>

      {/* Collapsible JavaScript Sections Drawer (Closed by default) */}
      <LessonSectionDrawer
        open={sectionsDrawerOpen}
        onClose={() => setSectionsDrawerOpen(false)}
        subjectSlug={data.subjectSlug}
        levelSlug={data.levelSlug}
        subjectOverview={data.subjectOverview}
        sections={data.allSections}
        currentSectionId={data.currentSection.id}
      />

      {/* Mobile & Tablet Topics & Progress Drawer */}
      <LessonTopicsDrawer
        open={topicsDrawerOpen}
        onClose={() => setTopicsDrawerOpen(false)}
        topics={content.topics}
        activeTopicId={activeTopic.id}
        completedTopicIds={completedTopicIds}
        nextTopic={nextTopic}
        nextSection={data.nextSection}
        subjectSlug={data.subjectSlug}
        levelSlug={data.levelSlug}
        onSelectTopic={handleSelectTopic}
      />
    </div>
  );
}
