'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type {RevisionTopicDetail} from '@/types/revision';

interface TopicNavigationProps {
  currentIndex: number;
  totalTopics: number;
  previousTopic: RevisionTopicDetail | null;
  nextTopic: RevisionTopicDetail | null;
  contextQuery?: string;
}

export function TopicNavigation({
  currentIndex,
  totalTopics,
  previousTopic,
  nextTopic,
  contextQuery = '',
}: TopicNavigationProps) {
  return (
    <nav
      aria-label="Topic navigation"
      className="flex flex-col gap-3 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet"
    >
      <Link
        href={`/revision${contextQuery}`}
        className="inline-flex min-h-control items-center justify-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>Back to Revision</span>
      </Link>

      {/* Center Step Indicator with Prev/Next icon buttons */}
      <div className="flex items-center justify-center gap-2.5">
        {previousTopic ? (
          <Link
            href={`/revision/${previousTopic.slug}${contextQuery}`}
            aria-label={`Previous topic: ${previousTopic.title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-subtle/50 text-ink-muted opacity-50"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
        )}

        <span className="font-mono type-small font-semibold text-ink tabular-nums whitespace-nowrap">
          Topic {currentIndex + 1} of {totalTopics}
        </span>

        {nextTopic ? (
          <Link
            href={`/revision/${nextTopic.slug}${contextQuery}`}
            aria-label={`Next topic: ${nextTopic.title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-subtle/50 text-ink-muted opacity-50"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
        )}
      </div>

      {nextTopic ? (
        <Link
          href={`/revision/${nextTopic.slug}${contextQuery}`}
          className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <span>Next Topic</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Link>
      ) : (
        <Link
          href={`/revision${contextQuery}`}
          className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <span>Finish Revision</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
