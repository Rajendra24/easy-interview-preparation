'use client';

import {CheckCircle2, Target} from 'lucide-react';
import type {InterviewRevisionTopic} from '@/types/interview';

interface ResultTopicsToReviseProps {
  topics: InterviewRevisionTopic[];
}

export function ResultTopicsToRevise({topics}: ResultTopicsToReviseProps) {
  return (
    <section
      aria-labelledby="result-topics-to-revise-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Target
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="result-topics-to-revise-heading" className="type-h4 text-ink">
          Topics to Revise ({topics.length})
        </h2>
      </div>

      {topics.length === 0 ? (
        <div className="mt-3.5 flex items-start gap-2.5 rounded-card-compact border border-success/25 bg-success-bg/50 p-3">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="type-small text-ink-secondary">
            Great work! You rated yourself confident across all topics in this
            session.
          </p>
        </div>
      ) : (
        <ul className="mt-3.5 flex flex-col gap-3">
          {topics.map((item) => (
            <li
              key={item.topicId}
              className="flex items-start gap-2.5 type-small text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-pill bg-warning"
              />
              <span>
                <strong className="font-semibold text-ink">
                  {item.topicLabel}
                </strong>{' '}
                &ndash; {item.suggestion}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
