'use client';

import {useState} from 'react';
import {
  Atom,
  Braces,
  ChevronDown,
  Code2,
  Database,
  Hexagon,
  Layers,
  Leaf,
  MoreHorizontal,
  Shield,
  Terminal,
} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  LearningLanguage,
  LearnSubjectIconKey,
  LearnSubjectId,
  LearnSubjectOption,
} from '@/types/learn';

interface SubjectSelectorCardProps {
  subjects: LearnSubjectOption[];
  selectedSubjectId: LearnSubjectId;
  language: LearningLanguage;
  onSelectSubject: (subject: LearnSubjectOption) => void;
}

function SubjectBadgeIcon({
  iconKey,
  shortCode,
}: {
  iconKey: LearnSubjectIconKey;
  shortCode: string;
}) {
  switch (iconKey) {
    case 'js':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-warning/30 bg-warning-soft font-mono type-small font-bold text-warning-text">
          {shortCode}
        </span>
      );
    case 'react':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-info-bg text-info-text">
          <Atom className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'angular':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-error-bg text-error-text">
          <Shield className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'node':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-success-bg text-success-text">
          <Hexagon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'mongo':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-success-bg text-success-text">
          <Leaf className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'sql':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-brand-soft text-brand">
          <Database className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'ts':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-brand-soft font-mono type-caption font-bold text-brand">
          {shortCode}
        </span>
      );
    case 'html':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-accent-soft text-brand-accent-text">
          <Code2 className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'next':
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-subtle text-ink">
          <Terminal className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
    case 'dsa':
    default:
      return (
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-secondary-soft text-brand-secondary-text">
          <Braces className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
  }
}

export function SubjectSelectorCard({
  subjects,
  selectedSubjectId,
  language,
  onSelectSubject,
}: SubjectSelectorCardProps) {
  const [showMore, setShowMore] = useState(false);

  const primarySubjects = subjects.filter((item) => item.primary);
  const extraSubjects = subjects.filter((item) => !item.primary);

  const helperText =
    language === 'hinglish'
      ? 'Learning start karne ke liye subject select karein.'
      : 'Select a subject to start learning.';

  return (
    <section
      aria-labelledby="choose-subject-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Header Row */}
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex shrink-0 text-brand" aria-hidden="true">
            <Layers className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 id="choose-subject-heading" className="type-h4 text-ink">
            Choose a Subject
          </h2>
        </div>
        <p className="type-caption text-ink-secondary">{helperText}</p>
      </div>

      {/* Primary Subject Grid + More Trigger (2 cols mobile, 4 cols tablet, 7 cols desktop) */}
      {subjects.length === 0 ? (
        <EmptyStateCard
          icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No subjects available yet"
          description="Learning subjects and tracks will appear here once curriculum data is connected."
        />
      ) : (
        <div
          role="radiogroup"
          aria-labelledby="choose-subject-heading"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 xl:grid-cols-7"
        >
        {primarySubjects.map((subject) => {
          const isSelected = selectedSubjectId === subject.id;

          return (
            <button
              key={subject.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectSubject(subject)}
              className={[
                'group flex min-h-control flex-col items-center justify-center gap-2 rounded-card-compact border px-2.5 py-3 text-center transition-colors duration-200 ease-out cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isSelected
                  ? 'border-brand bg-brand-soft/70 ring-1 ring-brand/40 shadow-header'
                  : 'border-border bg-canvas/40 hover:border-brand/40 hover:bg-subtle/60',
              ].join(' ')}
            >
              <SubjectBadgeIcon
                iconKey={subject.iconKey}
                shortCode={subject.shortCode}
              />
              <span
                className={[
                  'type-small font-semibold leading-tight truncate max-w-full',
                  isSelected ? 'text-brand' : 'text-ink',
                ].join(' ')}
              >
                {subject.name}
              </span>
            </button>
          );
        })}

        {extraSubjects.length > 0 && (
          <button
            type="button"
            aria-expanded={showMore}
            onClick={() => setShowMore((prev) => !prev)}
            className={[
              'col-span-2 flex min-h-control flex-col items-center justify-center gap-2 rounded-card-compact border px-2.5 py-3 text-center transition-colors duration-200 ease-out cursor-pointer sm:col-span-2 xl:col-span-1',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              showMore
                ? 'border-brand/50 bg-brand-soft/40 text-brand'
                : 'border-border bg-canvas/40 text-ink hover:border-brand/40 hover:bg-subtle/60',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-subtle text-ink-secondary"
            >
              <MoreHorizontal className="h-5 w-5" strokeWidth={1.85} />
            </span>
            <span className="inline-flex items-center gap-1 type-small font-semibold leading-tight">
              <span>{showMore ? 'Less' : 'More'}</span>
              <ChevronDown
                className={[
                  'h-4 w-4 transition-transform duration-200 ease-out',
                  showMore ? 'rotate-180' : '',
                ].join(' ')}
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            </button>
          )}
        </div>
      )}

      {/* Expanded Upcoming Subjects */}
      {showMore && extraSubjects.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-border/70 pt-3 sm:grid-cols-4 sm:gap-3">
          {extraSubjects.map((subject) => {
            const isSelected = selectedSubjectId === subject.id;

            return (
              <button
                key={subject.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectSubject(subject)}
                className={[
                  'flex min-h-control flex-col items-center justify-center gap-1.5 rounded-card-compact border px-2.5 py-3 text-center transition-colors duration-200 ease-out cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isSelected
                    ? 'border-brand bg-brand-soft/70 ring-1 ring-brand/40 shadow-header'
                    : 'border-border bg-canvas/40 hover:border-brand/40 hover:bg-subtle/60',
                ].join(' ')}
              >
                <SubjectBadgeIcon
                  iconKey={subject.iconKey}
                  shortCode={subject.shortCode}
                />
                <span className="type-small font-semibold text-ink">
                  {subject.name}
                </span>
                <span className="rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text">
                  Coming Soon
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
