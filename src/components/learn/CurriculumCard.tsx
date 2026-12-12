'use client';

import {ArrowRight, CheckCircle2, Clock} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {CurriculumSectionItem, LearningLanguage} from '@/types/learn';

interface CurriculumCardProps {
  section: CurriculumSectionItem;
  language: LearningLanguage;
  isSelected: boolean;
  onSelect: (section: CurriculumSectionItem) => void;
  onAction: (section: CurriculumSectionItem) => void;
}

export function CurriculumCard({
  section,
  language,
  isSelected,
  onSelect,
  onAction,
}: CurriculumCardProps) {
  const description =
    language === 'hinglish' ? section.hinglishDescription : section.description;

  const isCompleted = section.status === 'completed';
  const isInProgress = section.status === 'in-progress';

  const orderBadgeClasses = isCompleted
    ? 'bg-brand-secondary text-brand-accent-foreground'
    : isInProgress
      ? 'bg-brand text-brand-foreground'
      : 'border border-border bg-subtle text-ink-secondary';

  return (
    <article
      className={[
        'flex flex-col justify-between gap-3 rounded-card border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet',
        isSelected
          ? 'border-brand ring-1 ring-brand/30'
          : 'border-border hover:border-brand/40',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Selectable Section Info */}
        <button
          type="button"
          onClick={() => onSelect(section)}
          aria-pressed={isSelected}
          className="flex min-w-0 flex-1 items-start gap-3 rounded-control text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill font-mono type-small font-bold tabular-nums ${orderBadgeClasses}`}
          >
            {section.order}
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="type-small font-semibold text-ink truncate">
              {section.title}
            </h3>
            <p className="mt-0.5 type-caption text-ink-secondary line-clamp-2">
              {description}
            </p>
          </div>
        </button>

        {/* Status / Action Control */}
        <div className="shrink-0">
          {isCompleted ? (
            <button
              type="button"
              onClick={() => onAction(section)}
              aria-label={`Review completed section ${section.title}`}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control px-2.5 type-caption font-semibold text-success-text hover:bg-success-bg whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Completed</span>
            </button>
          ) : isInProgress ? (
            <button
              type="button"
              onClick={() => onAction(section)}
              aria-label={`Continue ${section.title}`}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-brand/40 bg-brand-soft px-3 type-caption font-semibold text-brand hover:bg-brand hover:text-brand-foreground whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAction(section)}
              aria-label={`Start ${section.title}`}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-canvas px-3 type-caption font-semibold text-brand hover:border-brand/50 hover:bg-brand-soft whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span>Start</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Row */}
      <div className="flex items-center gap-3 pt-1">
        <div className="min-w-0 flex-1">
          <ProgressBar
            value={section.progressPercent}
            label={`${section.title} completion`}
            tone="secondary"
            showValue={false}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isInProgress && (
            <span className="hidden items-center gap-1 type-caption font-medium text-brand sm:inline-flex">
              <Clock className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>In Progress</span>
            </span>
          )}
          <span className="font-mono type-caption font-semibold tabular-nums text-ink-secondary">
            {section.progressPercent}%
          </span>
        </div>
      </div>
    </article>
  );
}
