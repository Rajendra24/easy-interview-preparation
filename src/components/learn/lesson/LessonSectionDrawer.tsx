'use client';

import Link from 'next/link';
import {useEffect} from 'react';
import {ArrowLeft, CheckCircle2, Clock, X} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {
  CurriculumSectionItem,
  LearningLevelId,
  LearnSubjectId,
  SubjectOverviewData,
} from '@/types/learn';

interface LessonSectionDrawerProps {
  open: boolean;
  onClose: () => void;
  subjectSlug: LearnSubjectId;
  levelSlug: LearningLevelId;
  subjectOverview: SubjectOverviewData;
  sections: CurriculumSectionItem[];
  currentSectionId: string;
}

/**
 * Collapsible slide-over drawer for navigating JavaScript curriculum sections.
 * Closed by default across all viewports to prioritize reading width.
 */
export function LessonSectionDrawer({
  open,
  onClose,
  subjectSlug,
  levelSlug,
  subjectOverview,
  sections,
  currentSectionId,
}: LessonSectionDrawerProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${subjectOverview.subjectName} sections drawer`}
      className="fixed inset-0 z-50 flex"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-r border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-warning/30 bg-warning-soft font-mono type-small font-bold text-warning-text"
            >
              {subjectOverview.subjectCode}
            </span>
            <div className="min-w-0">
              <h2 className="type-small font-bold text-ink truncate">
                {subjectOverview.subjectName} Sections
              </h2>
              <p className="type-caption text-ink-secondary truncate">
                {subjectOverview.trackBadge}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sections drawer"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Track Progress Summary */}
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-3.5">
          <p className="type-caption font-medium text-ink-secondary tabular-nums">
            {subjectOverview.totalSections} Sections &bull;{' '}
            {subjectOverview.overallProgressPercent}% Completed
          </p>
          <div className="mt-2">
            <ProgressBar
              value={subjectOverview.overallProgressPercent}
              tone="secondary"
              showValue={false}
            />
          </div>
        </div>

        {/* Scrollable Sections List */}
        <nav
          aria-label="Curriculum sections"
          className="mt-4 flex flex-1 flex-col gap-2 overflow-y-auto pr-1"
        >
          {sections.map((section) => {
            const isActive = section.id === currentSectionId;
            const isCompleted = section.status === 'completed';
            const isInProgress = section.status === 'in-progress';

            return (
              <Link
                key={section.id}
                href={`/learn/${subjectSlug}/${levelSlug}/${section.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={onClose}
                className={[
                  'flex min-h-control items-center justify-between gap-2.5 rounded-card-compact border px-3 py-2.5 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isActive
                    ? 'border-brand bg-brand-soft/75 ring-1 ring-brand/30 shadow-header'
                    : 'border-border bg-surface hover:border-brand/40 hover:bg-subtle/60',
                ].join(' ')}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={[
                      'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill font-mono type-caption font-bold tabular-nums',
                      isActive
                        ? 'bg-brand text-brand-foreground'
                        : 'bg-subtle text-ink-secondary',
                    ].join(' ')}
                  >
                    {section.order}
                  </span>
                  <span
                    className={[
                      'type-small font-medium truncate',
                      isActive ? 'font-semibold text-brand' : 'text-ink',
                    ].join(' ')}
                  >
                    {section.title}
                  </span>
                </div>

                {isCompleted ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-success"
                    strokeWidth={2}
                    aria-label="Completed"
                  />
                ) : isInProgress ? (
                  <Clock
                    className="h-4 w-4 shrink-0 text-brand-secondary"
                    strokeWidth={2}
                    aria-label="In progress"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Footer Back to Learn Link */}
        <div className="mt-4 border-t border-border pt-4">
          <Link
            href="/learn"
            onClick={onClose}
            className="inline-flex min-h-control w-full items-center justify-center gap-2 rounded-control border border-border bg-canvas px-4 type-small font-semibold text-ink hover:border-brand/50 hover:bg-brand-soft hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to Learn Overview</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
