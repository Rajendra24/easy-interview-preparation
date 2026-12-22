'use client';

import {
  AlertCircle,
  ArrowRight,
  Braces,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Clock,
  Code2,
  Globe,
  Layers,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  RevisionTopicIconKey,
  RevisionTopicItem,
  RevisionTopicStatus,
} from '@/types/revision';

interface RevisionTopicsCardProps {
  topics: RevisionTopicItem[];
  totalMatchingCount: number;
  showAll: boolean;
  searchQuery: string;
  subjectName?: string;
  onToggleShowAll: () => void;
  onSelectTopic: (topic: RevisionTopicItem) => void;
  onClearSearch: () => void;
}

const ICON_TONE_CLASSES: Record<RevisionTopicItem['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  brand: 'bg-brand-soft text-brand',
};

function renderTopicIcon(icon: RevisionTopicIconKey) {
  switch (icon) {
    case 'js':
      return <span className="font-mono type-caption font-bold">JS</span>;
    case 'function':
      return <span className="font-mono type-caption font-bold">f()</span>;
    case 'braces':
      return <Braces className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'async':
      return <RefreshCw className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'layers':
      return <Layers className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'dom':
      return <Globe className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'code':
      return <Code2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
    case 'shield':
      return <ShieldAlert className="h-icon-sm w-icon-sm" strokeWidth={1.75} />;
  }
}

function renderStatusBadge(status: RevisionTopicStatus) {
  switch (status) {
    case 'revised':
      return (
        <span className="inline-flex items-center gap-1 rounded-control bg-success-bg px-2 py-0.5 type-caption font-semibold text-success-text whitespace-nowrap">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Revised</span>
        </span>
      );
    case 'in-progress':
      return (
        <span className="inline-flex items-center gap-1 rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>In Progress</span>
        </span>
      );
    case 'need-focus':
      return (
        <span className="inline-flex items-center gap-1 rounded-control bg-error-bg px-2 py-0.5 type-caption font-semibold text-error-text whitespace-nowrap">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Need Focus</span>
        </span>
      );
    case 'not-started':
      return (
        <span className="inline-flex items-center gap-1 rounded-control border border-border bg-surface px-2 py-0.5 type-caption font-medium text-ink-muted whitespace-nowrap">
          <CircleDashed className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Not Started</span>
        </span>
      );
  }
}

export function RevisionTopicsCard({
  topics,
  totalMatchingCount,
  showAll,
  searchQuery,
  subjectName,
  onToggleShowAll,
  onSelectTopic,
  onClearSearch,
}: RevisionTopicsCardProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <DashboardCard
      id="revision-by-topics"
      title="Revision by Topics"
      icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        totalMatchingCount > 6 ? (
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
      {(topics.length > 0 || hasSearch) && (
        <p className="-mt-2 mb-4 type-caption text-ink-secondary">
          {subjectName
            ? `All revision topics for ${subjectName}.`
            : 'All revision topics for your active learning track.'}
        </p>
      )}

      {topics.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic)}
              className="flex min-h-control w-full items-center justify-between gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-3 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${ICON_TONE_CLASSES[topic.tone]}`}
                >
                  {renderTopicIcon(topic.icon)}
                </span>
                <span className="type-small font-semibold text-ink truncate">
                  {topic.title}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {renderStatusBadge(topic.status)}
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      ) : hasSearch ? (
        <div className="rounded-card-compact border border-border bg-canvas/60 p-card-desktop text-center">
          <p className="type-small font-semibold text-ink">
            No revision topics matched &ldquo;{searchQuery}&rdquo;.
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
          title="No revision topics yet"
          description="No revision topics are available for this subject."
        />
      )}
    </DashboardCard>
  );
}
