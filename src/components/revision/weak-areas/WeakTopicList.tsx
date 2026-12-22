'use client';

import {BarChart3, Info} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  WeakAreaPracticeAnswer,
  WeakAreaTopicDetail,
} from '@/types/revision';
import {WeakTopicCard} from './WeakTopicCard';

interface WeakTopicListProps {
  topics: WeakAreaTopicDetail[];
  selectedTopicSlug: string;
  answers: Record<string, WeakAreaPracticeAnswer>;
  onSelectTopic: (slug: string) => void;
}

export function WeakTopicList({
  topics,
  selectedTopicSlug,
  answers,
  onSelectTopic,
}: WeakTopicListProps) {
  return (
    <section
      aria-labelledby="your-weak-topics-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <BarChart3
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="your-weak-topics-heading" className="type-h4 text-ink">
            Your Weak Topics
          </h2>
        </div>

        {topics.length > 0 && (
          <p className="inline-flex items-center gap-1.5 type-caption text-ink-secondary">
            <Info className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
            <span>Based on your recent tests &amp; interview sessions</span>
          </p>
        )}
      </div>

      {topics.length === 0 ? (
        <div className="mt-4">
          <EmptyStateCard
            icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="No weak topics detected yet"
            description="Complete practice tests or interview sessions to identify topics that need targeted revision."
            actionLabel="Go to Practice Tests"
            actionHref="/practice"
          />
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {topics.map((topic) => {
            const attempted = topic.questions.filter(
              (q) => Boolean(answers[q.id]),
            );
            const correct = attempted.filter(
              (q) => answers[q.id]?.isCorrect,
            );

            return (
              <WeakTopicCard
                key={topic.slug}
                topic={topic}
                isSelected={
                  selectedTopicSlug === topic.slug || selectedTopicSlug === 'all'
                }
                attemptedCount={attempted.length}
                correctCount={correct.length}
                onPractice={onSelectTopic}
              />
            );
          })}
        </ul>
      )}
    </section>
  );
}
