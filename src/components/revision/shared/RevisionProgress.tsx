'use client';

import {CheckCircle2, Circle, Compass} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import type {TopicRevisionTabId} from '@/types/revision';

interface RevisionProgressProps {
  completedTabs: TopicRevisionTabId[];
  activeTab: TopicRevisionTabId;
  isRevised: boolean;
  onSelectTab: (tab: TopicRevisionTabId) => void;
}

const SECTION_ITEMS: {id: TopicRevisionTabId; label: string}[] = [
  {id: 'summary', label: 'Summary'},
  {id: 'concepts', label: 'Key Concepts'},
  {id: 'examples', label: 'Examples'},
  {id: 'qa', label: 'Interview Q&A'},
  {id: 'flashcards', label: 'Flashcards'},
];

export function RevisionProgress({
  completedTabs,
  activeTab,
  isRevised,
  onSelectTab,
}: RevisionProgressProps) {
  const percent = isRevised
    ? 100
    : Math.round((completedTabs.length / SECTION_ITEMS.length) * 100);

  return (
    <section
      aria-labelledby="topic-progress-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Compass
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="topic-progress-heading" className="type-h4 text-ink">
          Topic Progress
        </h2>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <CircularProgress
          value={percent}
          subtitle="Revised"
          tone={percent === 100 ? 'success' : 'brand'}
        />

        <ul className="flex min-w-0 flex-1 flex-col gap-2">
          {SECTION_ITEMS.map((item) => {
            const done = isRevised || completedTabs.includes(item.id);
            const active = activeTab === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={[
                    'flex w-full items-center gap-2 rounded-control px-1.5 py-1 text-left type-caption transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                    active
                      ? 'bg-brand-soft font-semibold text-brand'
                      : 'text-ink hover:bg-subtle',
                  ].join(' ')}
                >
                  {done ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-success"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="h-4 w-4 shrink-0 text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
