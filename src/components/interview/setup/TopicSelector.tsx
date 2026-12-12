'use client';

import {Check} from 'lucide-react';
import type {InterviewSetupTopicItem} from '@/types/interview';

interface TopicSelectorProps {
  topics: InterviewSetupTopicItem[];
  selectedTopicIds: string[];
  onToggleTopic: (topicId: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  hasError?: boolean;
}

export function TopicSelector({
  topics,
  selectedTopicIds,
  onToggleTopic,
  onSelectAll,
  onClearAll,
  hasError = false,
}: TopicSelectorProps) {
  const allSelected =
    topics.length > 0 && selectedTopicIds.length === topics.length;

  return (
    <fieldset className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="type-small font-bold text-ink">
          Topics{' '}
          <span className="font-normal text-ink-secondary">
            (Select multiple)
          </span>
        </legend>

        <div className="flex items-center gap-2 type-caption">
          <button
            type="button"
            onClick={allSelected ? onClearAll : onSelectAll}
            className="rounded-control px-2 py-1 font-semibold text-brand hover:bg-brand-soft transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {allSelected ? 'Clear All' : 'Select All'}
          </button>
        </div>
      </div>

      <div
        role="group"
        aria-label="Interview topics"
        className={[
          'grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4',
          hasError ? 'rounded-card-compact p-1 ring-1 ring-error/50' : '',
        ].join(' ')}
      >
        {topics.map((topic) => {
          const isChecked = selectedTopicIds.includes(topic.id);

          return (
            <button
              key={topic.id}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => onToggleTopic(topic.id)}
              className={[
                'flex min-h-control items-center gap-2.5 rounded-control border px-3 py-2 text-left type-small transition-colors duration-200 ease-out cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isChecked
                  ? 'border-brand/60 bg-brand-soft/60 font-semibold text-ink'
                  : 'border-border bg-surface font-medium text-ink-secondary hover:border-brand/40 hover:bg-canvas hover:text-ink',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={[
                  'inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200',
                  isChecked
                    ? 'border-brand bg-brand text-brand-foreground'
                    : 'border-border bg-surface',
                ].join(' ')}
              >
                {isChecked && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className="truncate">{topic.label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
