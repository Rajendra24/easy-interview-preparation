'use client';

import Link from 'next/link';
import {Play, Target, Zap} from 'lucide-react';

export function ProgressQuickActions() {
  return (
    <section
      aria-labelledby="progress-quick-actions-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Zap
          className="h-icon-sm w-icon-sm shrink-0 text-warning-text"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="progress-quick-actions-heading" className="type-h4 text-ink">
          Quick Actions
        </h2>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
        <Link
          href="/practice"
          className="inline-flex min-h-control w-full items-center justify-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Take New Test</span>
        </Link>

        <Link
          href="/revision/weak-areas"
          className="inline-flex min-h-control w-full items-center justify-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Target className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
          <span>Practice Weak Topics</span>
        </Link>
      </div>
    </section>
  );
}
