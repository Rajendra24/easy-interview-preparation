import Link from 'next/link';
import {ChevronRight, Home, Layers} from 'lucide-react';

export function RevisionHeaderBar() {
  return (
    <div className="flex flex-col gap-3">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 type-caption text-ink-muted">
        <Link
          href="/dashboard"
          aria-label="Go to Dashboard"
          className="inline-flex items-center gap-1 rounded-control px-1 py-0.5 text-ink-muted hover:text-brand transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <Link
          href="/dashboard"
          className="rounded-control px-1 py-0.5 text-ink-secondary hover:text-brand transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          Dashboard
        </Link>
        <span aria-hidden="true" className="text-ink-muted">
          /
        </span>
        <span aria-current="page" className="font-semibold text-ink">
          Quick Revision &amp; Weak Areas
        </span>
      </nav>

      {/* Page Heading */}
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
        >
          <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <h1 className="type-h1 text-ink">Quick Revision &amp; Weak Areas</h1>
          <p className="mt-0.5 type-small text-ink-secondary">
            Revise important concepts, focus on weak topics, and improve your interview readiness.
          </p>
        </div>
      </div>
    </div>
  );
}
