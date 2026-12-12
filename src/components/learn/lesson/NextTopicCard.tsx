'use client';

import Link from 'next/link';
import {ArrowRight, FastForward} from 'lucide-react';
import type {
  CurriculumSectionItem,
  LearningLevelId,
  LearnSubjectId,
} from '@/types/learn';
import type {LessonTopicItem} from '@/types/lesson';

interface NextTopicCardProps {
  nextTopic: LessonTopicItem | null;
  nextSection: CurriculumSectionItem | null;
  subjectSlug: LearnSubjectId;
  levelSlug: LearningLevelId;
  onGoNextTopic: (topicId: string) => void;
}

export function NextTopicCard({
  nextTopic,
  nextSection,
  subjectSlug,
  levelSlug,
  onGoNextTopic,
}: NextTopicCardProps) {
  if (nextTopic) {
    return (
      <section
        aria-label="Next topic"
        className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
      >
        <div className="flex items-center gap-1.5 text-brand">
          <FastForward className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span className="type-caption font-bold text-ink">Next Topic</span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="type-small font-bold text-ink">
              {nextTopic.order}. {nextTopic.title}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary line-clamp-2">
              {nextTopic.shortDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onGoNextTopic(nextTopic.id)}
            aria-label={`Continue to ${nextTopic.title}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header hover:bg-brand-hover transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  if (nextSection) {
    return (
      <section
        aria-label="Next section"
        className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
      >
        <div className="flex items-center gap-1.5 text-brand">
          <FastForward className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span className="type-caption font-bold text-ink">Next Section</span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="type-small font-bold text-ink">
              {nextSection.order}. {nextSection.title}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary line-clamp-2">
              {nextSection.description}
            </p>
          </div>

          <Link
            href={`/learn/${subjectSlug}/${levelSlug}/${nextSection.id}`}
            aria-label={`Continue to Section ${nextSection.order}: ${nextSection.title}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header hover:bg-brand-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Track completion"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <p className="type-small font-bold text-ink">Final Section Reached</p>
      <p className="mt-1 type-caption text-ink-secondary">
        Ready to test your knowledge? Head over to Practice Tests next.
      </p>
      <Link
        href="/practice"
        className="mt-3 inline-flex min-h-control items-center gap-1.5 rounded-control bg-brand px-3.5 type-caption font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200"
      >
        <span>Open Practice Tests</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </Link>
    </section>
  );
}
