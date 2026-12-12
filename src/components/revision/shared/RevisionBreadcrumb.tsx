'use client';

import Link from 'next/link';
import {ChevronRight, Home} from 'lucide-react';

export interface RevisionBreadcrumbSegment {
  label: string;
  href?: string;
}

interface RevisionBreadcrumbProps {
  segments: RevisionBreadcrumbSegment[];
}

export function RevisionBreadcrumb({segments}: RevisionBreadcrumbProps) {
  return (
    <nav
      aria-label="Revision breadcrumb"
      className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
    >
      <Link
        href="/dashboard"
        aria-label="Dashboard home"
        className="inline-flex items-center rounded-control p-0.5 text-ink-muted hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </Link>

      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;
        return (
          <span key={segment.label} className="inline-flex items-center gap-1.5">
            <ChevronRight
              className="h-3.5 w-3.5 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {segment.href && !isLast ? (
              <Link
                href={segment.href}
                className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
              >
                {segment.label}
              </Link>
            ) : (
              <span
                className="font-semibold text-ink"
                aria-current={isLast ? 'page' : undefined}
              >
                {segment.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
