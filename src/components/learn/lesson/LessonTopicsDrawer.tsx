'use client';

import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {
  CurriculumSectionItem,
  LearningLevelId,
  LearnSubjectId,
} from '@/types/learn';
import type {LessonTopicItem} from '@/types/lesson';
import {NextTopicCard} from './NextTopicCard';
import {SectionProgressCard} from './SectionProgressCard';
import {SectionTopicsCard} from './SectionTopicsCard';

interface LessonTopicsDrawerProps {
  open: boolean;
  onClose: () => void;
  topics: LessonTopicItem[];
  activeTopicId: string;
  completedTopicIds: string[];
  nextTopic: LessonTopicItem | null;
  nextSection: CurriculumSectionItem | null;
  subjectSlug: LearnSubjectId;
  levelSlug: LearningLevelId;
  onSelectTopic: (topicId: string) => void;
}

/**
 * Slide-over drawer housing Section Progress, Topics timeline, and Next Topic
 * on tablet and mobile viewports (< xl).
 */
export function LessonTopicsDrawer({
  open,
  onClose,
  topics,
  activeTopicId,
  completedTopicIds,
  nextTopic,
  nextSection,
  subjectSlug,
  levelSlug,
  onSelectTopic,
}: LessonTopicsDrawerProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Section topics and progress drawer"
      className="fixed inset-0 z-50 flex justify-end xl:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-l border-border bg-canvas p-card-mobile shadow-card sm:p-card-tablet">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="type-h4 text-ink">Topics &amp; Progress</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close topics drawer"
            className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-1 flex-col gap-field-gap overflow-y-auto pb-4">
          <SectionProgressCard
            completedCount={completedTopicIds.length}
            totalCount={topics.length}
          />

          <SectionTopicsCard
            topics={topics}
            activeTopicId={activeTopicId}
            completedTopicIds={completedTopicIds}
            onSelectTopic={(topicId) => {
              onSelectTopic(topicId);
              onClose();
            }}
          />

          <NextTopicCard
            nextTopic={nextTopic}
            nextSection={nextSection}
            subjectSlug={subjectSlug}
            levelSlug={levelSlug}
            onGoNextTopic={(topicId) => {
              onSelectTopic(topicId);
              onClose();
            }}
          />
        </div>
      </aside>
    </div>
  );
}
