'use client';

import Link from 'next/link';
import {useState} from 'react';
import {CheckCircle2, ChevronRight, Link2} from 'lucide-react';
import type {RevisionTopicDetail} from '@/types/revision';

interface TopicNavigatorProps {
  currentSlug: string;
  relatedTopics: RevisionTopicDetail[];
  allTopics: RevisionTopicDetail[];
  revisedSlugs: Record<string, boolean>;
  contextQuery?: string;
  onNavigate?: () => void;
}

export function TopicNavigator({
  currentSlug,
  relatedTopics,
  allTopics,
  revisedSlugs,
  contextQuery = '',
  onNavigate,
}: TopicNavigatorProps) {
  const [showAllTopics, setShowAllTopics] = useState(false);

  const visibleTopics = showAllTopics ? allTopics : relatedTopics;

  return (
    <section
      aria-labelledby="topic-navigator-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link2
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="topic-navigator-heading" className="type-h4 text-ink">
            {showAllTopics ? 'All Revision Topics' : 'Related Topics'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAllTopics((prev) => !prev)}
          className="type-caption font-semibold text-brand hover:underline cursor-pointer whitespace-nowrap"
        >
          {showAllTopics ? 'Related' : `All (${allTopics.length})`}
        </button>
      </div>

      <ul className="mt-3.5 flex flex-col gap-2">
        {visibleTopics.map((topic) => {
          const isCurrent = topic.slug === currentSlug;
          const isRevised = Boolean(revisedSlugs[topic.slug]);

          return (
            <li key={topic.slug}>
              <Link
                href={`/revision/${topic.slug}${contextQuery}`}
                onClick={onNavigate}
                aria-current={isCurrent ? 'page' : undefined}
                className={[
                  'flex min-h-control items-center justify-between gap-2.5 rounded-card-compact border px-3 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isCurrent
                    ? 'border-brand bg-brand-soft/60 text-brand'
                    : 'border-border bg-canvas/50 text-ink hover:border-brand/40 hover:bg-subtle/60',
                ].join(' ')}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-warning/30 bg-warning-soft font-mono type-caption font-bold text-warning-text"
                  >
                    {topic.subjectCode}
                  </span>
                  <span className="truncate type-small font-medium">
                    {topic.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isRevised && (
                    <CheckCircle2
                      className="h-4 w-4 text-success"
                      strokeWidth={2}
                      aria-label="Revised"
                    />
                  )}
                  <ChevronRight
                    className="h-4 w-4 text-ink-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
