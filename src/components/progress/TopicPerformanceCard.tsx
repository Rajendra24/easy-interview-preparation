'use client';

import {
  ArrowRight,
  Braces,
  Code2,
  Globe,
  Layers,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {TopicIconKey, TopicPerformanceItem} from '@/types/progress';

interface TopicPerformanceCardProps {
  topics: TopicPerformanceItem[];
  totalMatchingCount: number;
  showAll: boolean;
  searchQuery: string;
  onToggleShowAll: () => void;
  onSelectTopic: (topic: TopicPerformanceItem) => void;
  onClearSearch: () => void;
}

const ICON_TONES: Record<TopicPerformanceItem['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  brand: 'bg-brand-soft text-brand',
};

function renderTopicIcon(icon: TopicIconKey) {
  switch (icon) {
    case 'js':
      return <span className="font-mono type-caption font-bold">JS</span>;
    case 'function':
      return <span className="font-mono type-caption font-bold">f()</span>;
    case 'braces':
      return <Braces className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'async':
      return <RefreshCw className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'dom':
      return <Globe className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'code':
      return <Code2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'layers':
      return <Layers className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'shield':
      return <ShieldAlert className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
  }
}

export function TopicPerformanceCard({
  topics,
  totalMatchingCount,
  showAll,
  searchQuery,
  onToggleShowAll,
  onSelectTopic,
  onClearSearch,
}: TopicPerformanceCardProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <DashboardCard
      id="topic-wise-performance"
      title="Topic-wise Performance"
      icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        totalMatchingCount > 5 ? (
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex min-h-control items-center gap-1 rounded-control px-2 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>{showAll ? 'Show Less' : 'View All'}</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : undefined
      }
    >
      {topics.length > 0 ? (
        <ul className="flex flex-col gap-2.5">
          {topics.map((topic) => (
            <li key={topic.id}>
              <button
                type="button"
                onClick={() => onSelectTopic(topic)}
                className="flex min-h-control w-full items-center gap-3 rounded-card-compact border border-transparent px-2 py-2 text-left transition-colors duration-200 ease-out hover:border-border hover:bg-canvas/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${ICON_TONES[topic.tone]}`}
                >
                  {renderTopicIcon(topic.icon)}
                </span>

                <span className="w-36 shrink-0 type-small font-semibold text-ink truncate sm:w-44">
                  {topic.title}
                </span>

                <div className="min-w-0 flex-1">
                  <ProgressBar
                    value={topic.scorePercent}
                    label={`${topic.title} performance`}
                    tone="secondary"
                    showValue={false}
                  />
                </div>

                <span className="w-11 shrink-0 text-right font-mono type-small font-bold tabular-nums text-ink">
                  {topic.scorePercent}%
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : hasSearch ? (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No topics matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for another keyword or clear your search query.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      ) : (
        <EmptyStateCard
          icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No topic scores recorded yet"
          description="Practice topic questions to unlock performance insights."
        />
      )}
    </DashboardCard>
  );
}
