'use client';

import Link from 'next/link';
import {ChevronRight, Flag, Home, LayoutGrid} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {SessionConfiguration} from '@/types/interview';

interface InterviewSessionHeaderProps {
  config: SessionConfiguration;
  answeredCount: number;
  totalQuestions: number;
  isCompleted: boolean;
  onFinishClick: () => void;
  onOpenMobileNavigator: () => void;
}

export function InterviewSessionHeader({
  config,
  answeredCount,
  totalQuestions,
  isCompleted,
  onFinishClick,
  onOpenMobileNavigator,
}: InterviewSessionHeaderProps) {
  const topicsText = config.selectedTopicLabels.join(', ');

  return (
    <div className="flex flex-col gap-3">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Interview session breadcrumb"
        className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
      >
        <Link
          href="/dashboard"
          aria-label="Dashboard home"
          className="inline-flex items-center rounded-control p-0.5 text-ink-muted hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <Link
          href="/interview"
          className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
        >
          Interview Preparation
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          {config.subjectName} &ndash; Interview Session
        </span>
      </nav>

      {/* Title Row + Actions */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h4 font-bold text-warning-text"
          >
            {config.subjectCode}
          </span>

          <div className="min-w-0">
            <h1 className="type-h1 text-ink">
              {config.subjectName} &ndash; Interview Session
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 type-small text-ink-secondary">
              <span className="font-medium text-ink">
                {config.preparationType}
              </span>
              <span aria-hidden="true">&bull;</span>
              <span>{config.difficultyLabel}</span>
              <span aria-hidden="true">&bull;</span>
              <span>Topics: {topicsText}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <Button
            variant="secondary"
            size="md"
            onClick={onOpenMobileNavigator}
            leftIcon={
              <LayoutGrid
                className="h-4 w-4 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
            }
            className="lg:hidden"
          >
            Questions ({answeredCount}/{totalQuestions})
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={onFinishClick}
            disabled={isCompleted}
            leftIcon={
              <Flag className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
            }
          >
            {isCompleted ? 'Session Completed' : 'Finish Preparation'}
          </Button>
        </div>
      </header>
    </div>
  );
}
