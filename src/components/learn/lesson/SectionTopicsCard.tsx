'use client';

import {CheckCircle2, Circle} from 'lucide-react';
import type {LessonTopicItem} from '@/types/lesson';

interface SectionTopicsCardProps {
  topics: LessonTopicItem[];
  activeTopicId: string;
  completedTopicIds: string[];
  onSelectTopic: (topicId: string) => void;
}

export function SectionTopicsCard({
  topics,
  activeTopicId,
  completedTopicIds,
  onSelectTopic,
}: SectionTopicsCardProps) {
  return (
    <section
      aria-labelledby="section-topics-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <h2 id="section-topics-heading" className="type-small font-bold text-ink">
        Topics in this Section
      </h2>

      <ol className="relative mt-3.5 flex flex-col gap-1.5">
        {topics.map((topic, index) => {
          const isActive = topic.id === activeTopicId;
          const isCompleted = completedTopicIds.includes(topic.id);
          const isLast = index === topics.length - 1;

          return (
            <li key={topic.id} className="relative flex items-stretch gap-2.5">
              {/* Vertical Rail + Status Dot */}
              <div className="relative flex flex-col items-center pt-2.5">
                {isCompleted ? (
                  <CheckCircle2
                    className="relative z-10 h-4 w-4 shrink-0 text-success"
                    strokeWidth={2.25}
                    aria-label="Completed"
                  />
                ) : (
                  <Circle
                    className={[
                      'relative z-10 h-4 w-4 shrink-0',
                      isActive ? 'text-brand' : 'text-border',
                    ].join(' ')}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="mt-1 w-0.5 flex-1 bg-border/80"
                  />
                )}
              </div>

              {/* Selectable Topic Item */}
              <button
                type="button"
                onClick={() => onSelectTopic(topic.id)}
                aria-current={isActive ? 'step' : undefined}
                className={[
                  'flex min-h-control flex-1 items-center rounded-control px-3 py-2 text-left type-caption transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isActive
                    ? 'bg-brand-soft font-semibold text-brand'
                    : 'text-ink-secondary hover:bg-subtle/70 hover:text-ink',
                ].join(' ')}
              >
                <span className="leading-snug">
                  {topic.order}. {topic.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
