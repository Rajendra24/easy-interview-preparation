'use client';

import {ArrowRight, Star} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {DashboardTone, RecommendedTopicItem} from '@/types/dashboard';

const TOPIC_BADGE: Record<DashboardTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/25',
  secondary: 'bg-secondary-soft text-brand-secondary-text border-brand-secondary/30',
  accent: 'bg-accent-soft text-brand-accent-text border-brand-accent/25',
  info: 'bg-info-bg text-info-text border-info/25',
};

interface RecommendedTopicsCardProps {
  topics: RecommendedTopicItem[];
  searchQuery: string;
  onSelectTopic: (topic: RecommendedTopicItem) => void;
  onViewAll: () => void;
}

export function RecommendedTopicsCard({
  topics,
  searchQuery,
  onSelectTopic,
  onViewAll,
}: RecommendedTopicsCardProps) {
  return (
    <DashboardCard
      id="recommended-topics"
      title="Recommended for You"
      icon={
        <Star
          className="h-icon-md w-icon-md text-warning fill-warning"
          strokeWidth={1.75}
        />
      }
      headerAction={
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 rounded-sm type-small font-semibold text-brand hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <span>View All</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      }
      className="scroll-mt-20"
    >
      {topics.length === 0 ? (
        <div className="rounded-card-compact border border-border bg-canvas/70 p-5 text-center">
          <p className="type-small text-ink-secondary">
            No recommended topics match &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic)}
              className="flex flex-col items-start rounded-card-compact border border-border bg-canvas/70 p-4 text-left transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`inline-flex h-10 min-w-10 items-center justify-center rounded-control border px-2 font-mono type-caption font-bold ${TOPIC_BADGE[topic.tone]}`}
                >
                  {topic.codeLabel}
                </span>
                <span className="type-caption text-ink-muted">{topic.sectionLabel}</span>
              </div>

              <h3 className="mt-3 type-small font-semibold text-ink">{topic.title}</h3>
              <p className="mt-1 type-caption text-ink-secondary">{topic.description}</p>
            </button>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}
