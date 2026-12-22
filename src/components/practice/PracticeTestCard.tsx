'use client';

import {
  Braces,
  Briefcase,
  CheckCircle2,
  CircleDashed,
  Clock,
  Code2,
  FileText,
  Globe,
  Layers,
  Play,
  RefreshCw,
  RotateCcw,
  Signal,
  SlidersHorizontal,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {PracticeDifficulty, PracticeTestItem} from '@/types/practice';

interface PracticeTestCardProps {
  test: PracticeTestItem;
  onAction: (test: PracticeTestItem) => void;
  onViewResult?: (test: PracticeTestItem) => void;
}

const TONE_ICON_BG: Record<PracticeTestItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
};

const DIFFICULTY_META: Record<
  PracticeDifficulty,
  {label: string; className: string}
> = {
  beginner: {
    label: 'Beginner',
    className: 'bg-success-bg text-success-text',
  },
  intermediate: {
    label: 'Intermediate',
    className: 'bg-warning-bg text-warning-text',
  },
  advanced: {
    label: 'Advanced',
    className: 'bg-error-bg text-error-text',
  },
};

function renderTestIcon(icon: PracticeTestItem['icon']) {
  switch (icon) {
    case 'code':
      return <Code2 className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'function':
      return <span className="font-mono type-small font-bold">f(x)</span>;
    case 'braces':
      return <Braces className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'async':
      return <RefreshCw className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'dom':
      return <Globe className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'layers':
      return <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'file':
      return <FileText className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'briefcase':
      return <Briefcase className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'sliders':
      return <SlidersHorizontal className="h-icon-md w-icon-md" strokeWidth={1.75} />;
  }
}

export function PracticeTestCard({
  test,
  onAction,
  onViewResult,
}: PracticeTestCardProps) {
  const isCompleted = test.status === 'completed';
  const isInProgress = test.status === 'in-progress';
  const difficultyMeta = DIFFICULTY_META[test.difficulty] ?? DIFFICULTY_META.beginner;

  const actionLabel = isCompleted
    ? 'Retake Test'
    : isInProgress
      ? 'Continue Test'
      : 'Start Test';

  const actionIcon = isCompleted ? (
    <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
  ) : (
    <Play className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
  );

  const buttonVariant = isCompleted ? 'secondary' : 'primary';

  return (
    <article className="flex flex-col gap-3.5 rounded-card-compact border border-border bg-canvas/40 p-4 transition-colors duration-200 ease-out hover:border-brand/40 sm:flex-row sm:items-center sm:justify-between">
      {/* Left: Icon + Title + Topics + Meta */}
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <span
          aria-hidden="true"
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${TONE_ICON_BG[test.tone]}`}
        >
          {renderTestIcon(test.icon)}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {isCompleted && onViewResult ? (
              <button
                type="button"
                onClick={() => onViewResult(test)}
                className="text-left type-small font-semibold text-ink hover:text-brand transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-control"
              >
                {test.title}
              </button>
            ) : (
              <h3 className="type-small font-semibold text-ink">{test.title}</h3>
            )}

            {test.isCustom && (
              <span className="inline-flex items-center rounded-control bg-accent-soft px-2 py-0.5 type-caption font-semibold text-brand-accent-text whitespace-nowrap">
                Custom Test
              </span>
            )}
          </div>

          <p className="mt-0.5 type-caption text-ink-secondary line-clamp-1">
            {test.subtitle}
          </p>

          {/* Compact Meta Line: Difficulty + Questions + Duration + Status */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-control px-2 py-0.5 type-caption font-semibold whitespace-nowrap ${difficultyMeta.className}`}
            >
              <Signal className="h-3 w-3 shrink-0" strokeWidth={2.1} aria-hidden="true" />
              <span>{difficultyMeta.label}</span>
            </span>

            <span className="inline-flex items-center gap-1 type-caption text-ink-secondary tabular-nums whitespace-nowrap">
              <FileText className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
              <span>{test.questionCount} Questions</span>
            </span>

            <span className="inline-flex items-center gap-1 type-caption text-ink-secondary tabular-nums whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
              <span>{test.durationMinutes} Minutes</span>
            </span>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-control bg-success-bg px-2 py-0.5 type-caption font-semibold text-success-text tabular-nums whitespace-nowrap">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>
                  Completed
                  {typeof test.latestPercentage === 'number'
                    ? ` · ${test.latestPercentage}%`
                    : ''}
                </span>
              </span>
            ) : isInProgress ? (
              <span className="inline-flex items-center gap-1 rounded-control bg-info-bg px-2 py-0.5 type-caption font-semibold text-info-text whitespace-nowrap">
                <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>In Progress</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 type-caption text-ink-muted whitespace-nowrap">
                <CircleDashed className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Not Started</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: Primary Action + View Result (when completed) */}
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border/70 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <Button
          variant={buttonVariant}
          size="md"
          onClick={() => onAction(test)}
          leftIcon={actionIcon}
          className="w-full sm:w-auto sm:min-w-36"
        >
          {actionLabel}
        </Button>

        {isCompleted && onViewResult && (
          <button
            type="button"
            onClick={() => onViewResult(test)}
            className="type-caption font-semibold text-brand hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-control px-1"
          >
            View Result
          </button>
        )}
      </div>
    </article>
  );
}
