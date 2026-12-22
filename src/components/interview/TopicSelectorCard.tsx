'use client';

import {
  ArrowRight,
  Atom,
  Database,
  Layers,
  LayoutGrid,
  Server,
  Table2,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {InterviewTopicId, InterviewTopicOption} from '@/types/interview';

interface TopicSelectorCardProps {
  topics: InterviewTopicOption[];
  selectedTopic: InterviewTopicId;
  onSelectTopic: (topic: InterviewTopicOption) => void;
  onViewAll: () => void;
}

const TOPIC_TILE_TONES: Record<InterviewTopicOption['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  success: 'bg-success-bg text-success-text',
  brand: 'bg-brand-soft text-brand',
  neutral: 'bg-subtle text-ink-secondary',
};

function renderTopicGraphic(id: InterviewTopicId) {
  switch (id) {
    case 'javascript':
      return <span className="font-mono type-small font-bold">JS</span>;
    case 'react':
      return <Atom className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'nodejs':
      return <Server className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'mongodb':
      return <Database className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'sql':
      return <Table2 className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'more':
      return <LayoutGrid className="h-icon-md w-icon-md" strokeWidth={1.75} />;
  }
}

export function TopicSelectorCard({
  topics,
  selectedTopic,
  onSelectTopic,
  onViewAll,
}: TopicSelectorCardProps) {
  return (
    <DashboardCard
      title="Choose a Topic"
      icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        topics.length > 0 ? (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {topics.length === 0 ? (
        <EmptyStateCard
          icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No interview topics available yet"
          description="Interview subjects and question banks will appear here once loaded."
        />
      ) : (
      <div
        role="radiogroup"
        aria-label="Choose an interview preparation topic"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {topics.map((topic) => {
          const isSelected = selectedTopic === topic.id;

          return (
            <button
              key={topic.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectTopic(topic)}
              className={[
                'flex min-h-control flex-col items-center justify-center gap-2 rounded-card-compact border px-2.5 py-3.5 text-center transition-colors duration-200 ease-out cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isSelected
                  ? 'border-brand bg-brand-soft ring-1 ring-brand/40'
                  : 'border-border bg-canvas/50 hover:border-brand/40 hover:bg-subtle/60',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-control ${TOPIC_TILE_TONES[topic.tone]}`}
              >
                {renderTopicGraphic(topic.id)}
              </span>

              <div className="flex flex-col items-center gap-1">
                <span
                  className={`type-small font-semibold ${
                    isSelected ? 'text-brand' : 'text-ink'
                  }`}
                >
                  {topic.label}
                </span>

                {topic.available ? (
                  <span className="type-caption text-ink-secondary tabular-nums">
                    {topic.questionCountLabel}
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text whitespace-nowrap">
                    {topic.badgeText ?? 'Coming Soon'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
      )}
    </DashboardCard>
  );
}
