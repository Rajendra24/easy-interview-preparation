'use client';

import Link from 'next/link';
import {ChevronRight, Home} from 'lucide-react';
import type {SessionConfiguration} from '@/types/interview';

interface InterviewResultHeaderProps {
  config: SessionConfiguration;
}

export function InterviewResultHeader({config}: InterviewResultHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Interview result breadcrumb"
        className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
      >
        <Link
          href="/dashboard"
          aria-label="Dashboard home"
          className="inline-flex items-center rounded-control p-0.5 text-ink-muted hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <Link
          href="/interview"
          className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
        >
          Interview Preparation
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="font-semibold text-ink" aria-current="page">
          {config.subjectName} &ndash; Interview Result
        </span>
      </nav>

      {/* Title Row */}
      <header className="flex min-w-0 items-start gap-3.5">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h4 font-bold text-warning-text"
        >
          {config.subjectCode}
        </span>

        <div className="min-w-0">
          <h1 className="type-h1 text-ink">Interview Review / Result</h1>
          <p className="mt-1 type-small text-ink-secondary">
            Your interview preparation session has been completed. Review your
            performance, answers and next steps.
          </p>
        </div>
      </header>
    </div>
  );
}
