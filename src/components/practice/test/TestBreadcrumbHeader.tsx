'use client';

import Link from 'next/link';
import {ArrowLeft, ChevronRight} from 'lucide-react';

interface TestBreadcrumbHeaderProps {
  subjectName: string;
  testTitle: string;
}

export function TestBreadcrumbHeader({
  subjectName,
  testTitle,
}: TestBreadcrumbHeaderProps) {
  return (
    <nav
      aria-label="Practice test breadcrumb"
      className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
    >
      <Link
        href="/practice"
        className="inline-flex items-center gap-1.5 rounded-control px-1 py-0.5 font-medium text-ink-secondary hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <ArrowLeft className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
        <span>Practice Tests</span>
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
      <span className="font-medium text-ink-secondary">{subjectName}</span>
      <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
      <span className="font-semibold text-ink" aria-current="page">
        {testTitle}
      </span>
    </nav>
  );
}
