'use client';

import {ArrowRight, Target} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {HistoryTopicBreakdownItem} from '@/types/progress';

interface HistoryTopicPerformanceCardProps {
  topics: HistoryTopicBreakdownItem[];
  showAll: boolean;
  onToggleShowAll: () => void;
}

const BADGE_TONES: Record<HistoryTopicBreakdownItem['tone'], string> = {
  warning: 'border-warning/30 bg-warning-soft text-warning-text',
  info: 'border-info/25 bg-info-bg text-info-text',
  success: 'border-success/25 bg-success-bg text-success-text',
  brand: 'border-brand/25 bg-brand-soft text-brand',
  secondary: 'border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text',
  accent: 'border-brand-accent/25 bg-accent-soft text-brand-accent-text',
};

export function HistoryTopicPerformanceCard({
  topics,
  showAll,
  onToggleShowAll,
}: HistoryTopicPerformanceCardProps) {
  const visibleTopics = showAll ? topics : topics.slice(0, 5);

  return (
    <section
      id="section-topic-performance"
      aria-labelledby="history-topic-performance-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="history-topic-performance-heading" className="type-h4 text-ink">
            Topic Performance
          </h2>
        </div>

        {topics.length > 5 && (
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex items-center gap-1 type-caption font-semibold text-brand hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>{showAll ? 'Show Less' : 'View All'}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      {visibleTopics.length === 0 ? (
        <p className="mt-3 type-small text-ink-secondary">
          No completed topic scores in this date range.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {visibleTopics.map((item) => {
            const isStrong = item.averageScore >= 75;
            return (
              <li
                key={item.topic}
                className="flex items-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border font-mono type-caption font-bold ${BADGE_TONES[item.tone]}`}
                >
                  {item.subjectCode}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate type-caption font-semibold text-ink">
                      {item.topic}
                    </span>
                    <span className="shrink-0 font-mono type-caption font-bold text-ink tabular-nums">
                      {item.averageScore}%
                    </span>
                  </div>
                  <div className="mt-1">
                    <ProgressBar
                      value={item.averageScore}
                      tone={isStrong ? 'secondary' : 'accent'}
                      showValue={false}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
