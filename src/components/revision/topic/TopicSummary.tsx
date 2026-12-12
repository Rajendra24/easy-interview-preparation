'use client';

import {CheckCircle2, ClipboardList, Target} from 'lucide-react';
import type {RevisionTopicDetail} from '@/types/revision';
import {CodeExample} from './CodeExample';

interface TopicSummaryProps {
  topic: RevisionTopicDetail;
}

export function TopicSummary({topic}: TopicSummaryProps) {
  const featuredExample = topic.examples[0] ?? null;

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Topic Overview + Key Points Card */}
      <section
        aria-labelledby="topic-overview-heading"
        className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
      >
        <div className="flex items-center gap-2">
          <Target
            className="h-icon-md w-icon-md shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="topic-overview-heading" className="type-h3 text-ink">
            Topic Overview
          </h2>
        </div>

        <p className="mt-2.5 type-body text-ink-secondary">{topic.overview}</p>

        <div className="mt-5 border-t border-border pt-5">
          <div className="flex items-center gap-2">
            <ClipboardList
              className="h-icon-sm w-icon-sm shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h3 className="type-h4 text-ink">Key Points</h3>
          </div>

          <ul className="mt-3.5 flex flex-col gap-2.5">
            {topic.keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 type-small text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured Example + Output + In Short Card */}
      {featuredExample && (
        <CodeExample
          example={featuredExample}
          heading="Example"
          inShortText={topic.inShort}
        />
      )}
    </div>
  );
}
