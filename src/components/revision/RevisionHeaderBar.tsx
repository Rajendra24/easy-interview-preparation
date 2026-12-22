'use client';

import Link from 'next/link';
import {ChevronRight, Home, Languages, Layers} from 'lucide-react';
import type {LearningLanguage} from '@/types/learn';

interface RevisionHeaderBarProps {
  language?: LearningLanguage;
  onLanguageChange?: (language: LearningLanguage) => void;
}

export function RevisionHeaderBar({
  language = 'english',
  onLanguageChange,
}: RevisionHeaderBarProps) {
  const subtitle =
    language === 'hinglish'
      ? 'Important concepts revise karein, weak topics pe focus karein aur interview readiness improve karein.'
      : 'Revise important concepts, focus on weak topics, and improve your interview readiness.';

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

      {/* Page Heading + English / Hinglish Toggle */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <h1 className="type-h1 text-ink">Quick Revision &amp; Weak Areas</h1>
            <p className="mt-0.5 type-small text-ink-secondary">{subtitle}</p>
          </div>
        </div>

        {onLanguageChange && (
          <div
            role="group"
            aria-label="Revision language preference"
            className="grid w-full grid-cols-2 items-center gap-1 rounded-control border border-border bg-surface p-1 shadow-header sm:inline-flex sm:w-fit sm:self-auto"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('english')}
              aria-pressed={language === 'english'}
              className={[
                'inline-flex min-h-control items-center justify-center gap-2 rounded-control px-3.5 type-small font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                language === 'english'
                  ? 'bg-brand text-brand-foreground shadow-header'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Languages className="h-icon-sm w-icon-sm shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>English</span>
            </button>

            <button
              type="button"
              onClick={() => onLanguageChange('hinglish')}
              aria-pressed={language === 'hinglish'}
              className={[
                'inline-flex min-h-control items-center justify-center gap-2 rounded-control px-3.5 type-small font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                language === 'hinglish'
                  ? 'bg-brand text-brand-foreground shadow-header'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Languages className="h-icon-sm w-icon-sm shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Hinglish</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
