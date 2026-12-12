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
  RefreshCw,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {PracticeTestItem} from '@/types/practice';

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

function renderTestIcon(icon: PracticeTestItem['icon']) {
  switch (icon) {
    case 'code':
      return <Code2 className="h-icon-md w-icon-md" strokeWidth={1.75} />;
    case 'function':
      return <span className="font-mono type-small font-bold">f()</span>;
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
  }
}

export function PracticeTestCard({
  test,
  onAction,
  onViewResult,
}: PracticeTestCardProps) {
  const isCompleted = test.status === 'completed';
  const isInProgress = test.status === 'in-progress';

  const actionLabel = isCompleted
    ? 'Retake'
    : isInProgress
      ? 'Continue'
      : 'Start Test';

  const buttonVariant = isInProgress ? 'primary' : 'secondary';

  return (
    <article className="flex flex-col gap-4 rounded-card-compact border border-border bg-canvas/50 p-4 transition-colors duration-200 ease-out hover:border-brand/40 sm:flex-row sm:items-center sm:justify-between">
      {/* Left: Icon + Title + Topics */}
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <span
          aria-hidden="true"
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${TONE_ICON_BG[test.tone]}`}
        >
          {renderTestIcon(test.icon)}
        </span>

        <div className="min-w-0 flex-1">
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
          <p className="mt-0.5 type-caption text-ink-secondary">{test.subtitle}</p>
        </div>
      </div>

      {/* Right: Metadata + Status + CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3 sm:flex-nowrap sm:justify-end sm:gap-5 sm:border-t-0 sm:pt-0">
        <div className="flex flex-col items-start gap-1.5 sm:items-center">
          <p className="type-caption font-medium text-ink-secondary tabular-nums whitespace-nowrap">
            {test.questionCount} Questions · {test.totalMarks} Marks
          </p>

          {isCompleted ? (
            onViewResult ? (
              <button
                type="button"
                onClick={() => onViewResult(test)}
                className="inline-flex items-center gap-1 rounded-control bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Completed &middot; View Result</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-control bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text whitespace-nowrap">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Completed</span>
              </span>
            )
          ) : isInProgress ? (
            <span className="inline-flex items-center gap-1 rounded-control bg-info-bg px-2.5 py-0.5 type-caption font-semibold text-info-text whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>In Progress</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-control border border-border bg-surface px-2.5 py-0.5 type-caption font-medium text-ink-muted whitespace-nowrap">
              <CircleDashed className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Not Started</span>
            </span>
          )}
        </div>

        <Button
          variant={buttonVariant}
          size="md"
          onClick={() => onAction(test)}
          className="min-w-28"
        >
          {actionLabel}
        </Button>
      </div>
    </article>
  );
}
