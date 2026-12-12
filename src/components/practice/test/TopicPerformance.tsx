'use client';

import {Layers} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {TopicPerformanceItem} from '@/types/practice';

interface TopicPerformanceProps {
  topics: TopicPerformanceItem[];
}

export function TopicPerformance({topics}: TopicPerformanceProps) {
  return (
    <section
      aria-labelledby="topic-performance-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Layers
          className="h-icon-md w-icon-md shrink-0 text-brand"
          strokeWidth={1.85}
          aria-hidden="true"
        />
        <h2 id="topic-performance-heading" className="type-h4 text-ink">
          Topic-wise Performance
        </h2>
      </div>

      <ul className="mt-4 flex flex-col gap-3.5">
        {topics.map((item) => {
          const isStrong = item.percentage >= 75;

          return (
            <li
              key={item.topic}
              className="grid grid-cols-1 items-center gap-2 sm:grid-cols-12 sm:gap-4"
            >
              <div className="flex items-center justify-between gap-2 sm:col-span-5">
                <span className="type-small font-medium text-ink truncate">
                  {item.topic}
                </span>
                <span
                  className={[
                    'font-mono type-small font-bold tabular-nums whitespace-nowrap',
                    isStrong ? 'text-success-text' : 'text-warning-text',
                  ].join(' ')}
                >
                  {item.correctCount} / {item.totalCount}
                </span>
              </div>

              <div className="flex items-center gap-3 sm:col-span-7">
                <div className="min-w-0 flex-1">
                  <ProgressBar
                    value={item.percentage}
                    tone={isStrong ? 'secondary' : 'accent'}
                    showValue={false}
                  />
                </div>
                <span className="w-12 text-right font-mono type-small font-bold text-ink tabular-nums">
                  {item.percentage}%
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
