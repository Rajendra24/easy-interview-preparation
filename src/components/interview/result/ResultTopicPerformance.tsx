'use client';

import {BarChart3} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {InterviewTopicPerformance} from '@/types/interview';

interface ResultTopicPerformanceProps {
  topics: InterviewTopicPerformance[];
}

export function ResultTopicPerformance({topics}: ResultTopicPerformanceProps) {
  return (
    <section
      aria-labelledby="result-topic-performance-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <BarChart3
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="result-topic-performance-heading" className="type-h4 text-ink">
          Topic-wise Performance
        </h2>
      </div>

      {topics.length === 0 ? (
        <p className="mt-3 type-small text-ink-secondary">
          No topic data recorded for this session.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3.5">
          {topics.map((topic) => {
            const isStrong = topic.percentage >= 75;
            return (
              <li
                key={topic.topicId}
                className="flex items-center gap-3"
              >
                <span className="w-24 shrink-0 truncate type-small font-medium text-ink">
                  {topic.topicLabel}
                </span>
                <div className="min-w-0 flex-1">
                  <ProgressBar
                    value={topic.percentage}
                    tone={isStrong ? 'secondary' : 'accent'}
                    showValue={false}
                  />
                </div>
                <span className="w-11 shrink-0 text-right font-mono type-small font-bold text-ink tabular-nums">
                  {topic.percentage}%
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
