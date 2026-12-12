'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  Languages,
} from 'lucide-react';
import type {
  CurriculumSectionItem,
  LearningLanguage,
  LearningLevelId,
  LearnSubjectId,
} from '@/types/learn';

interface LessonHeaderBarProps {
  subjectSlug: LearnSubjectId;
  subjectName: string;
  levelSlug: LearningLevelId;
  levelLabel: string;
  currentSection: CurriculumSectionItem;
  prevSection: CurriculumSectionItem | null;
  nextSection: CurriculumSectionItem | null;
  language: LearningLanguage;
  onLanguageChange: (next: LearningLanguage) => void;
}

export function LessonHeaderBar({
  subjectSlug,
  subjectName,
  levelSlug,
  levelLabel,
  currentSection,
  prevSection,
  nextSection,
  language,
  onLanguageChange,
}: LessonHeaderBarProps) {
  const description =
    language === 'hinglish'
      ? currentSection.hinglishDescription
      : currentSection.description;

  const isCompleted = currentSection.status === 'completed';
  const isInProgress = currentSection.status === 'in-progress';

  return (
    <div className="flex flex-col gap-3">
      {/* Breadcrumbs + Compact Language Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="Lesson breadcrumb"
          className="flex flex-wrap items-center gap-1.5 type-caption text-ink-muted"
        >
          <Link
            href="/dashboard"
            aria-label="Dashboard home"
            className="inline-flex items-center rounded-control p-0.5 text-ink-muted hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Home className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <Link
            href="/learn"
            className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
          >
            Learn
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <Link
            href="/learn"
            className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
          >
            {subjectName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-medium text-ink-secondary">{levelLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-semibold text-ink" aria-current="page">
            {currentSection.title}
          </span>
        </nav>

        <button
          type="button"
          onClick={() =>
            onLanguageChange(language === 'english' ? 'hinglish' : 'english')
          }
          aria-label={`Switch explanation language to ${language === 'english' ? 'Hinglish' : 'English'}`}
          className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-2.5 py-1 type-caption font-semibold text-ink-secondary hover:border-brand/40 hover:text-brand transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Languages className="h-3.5 w-3.5 text-brand" strokeWidth={1.85} aria-hidden="true" />
          <span>{language === 'english' ? 'English' : 'Hinglish'}</span>
        </button>
      </div>

      {/* Section Heading + Status Badge + Prev/Next Section Arrows */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-brand-secondary font-mono type-small font-bold text-brand-accent-foreground tabular-nums shadow-header"
          >
            {currentSection.order}
          </span>
          <div className="min-w-0">
            <h1 className="type-h2 text-ink">{currentSection.title}</h1>
            <p className="mt-0.5 type-small text-ink-secondary">{description}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 rounded-control border border-success/25 bg-success-bg px-3 py-1.5 type-caption font-semibold text-success-text">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Completed</span>
            </span>
          ) : isInProgress ? (
            <span className="inline-flex items-center gap-1.5 rounded-control border border-brand/25 bg-brand-soft px-3 py-1.5 type-caption font-semibold text-brand">
              <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>In Progress</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-control border border-border bg-subtle px-3 py-1.5 type-caption font-semibold text-ink-secondary">
              <span>Not Started</span>
            </span>
          )}

          {/* Prev / Next Section Navigation Arrows */}
          <div className="inline-flex items-center gap-1">
            {prevSection ? (
              <Link
                href={`/learn/${subjectSlug}/${levelSlug}/${prevSection.id}`}
                aria-label={`Previous section: ${prevSection.title}`}
                title={`Previous: ${prevSection.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-brand hover:border-brand/50 hover:bg-brand-soft transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border/60 bg-canvas text-ink-muted opacity-50"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
            )}

            {nextSection ? (
              <Link
                href={`/learn/${subjectSlug}/${levelSlug}/${nextSection.id}`}
                aria-label={`Next section: ${nextSection.title}`}
                title={`Next: ${nextSection.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-brand hover:border-brand/50 hover:bg-brand-soft transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border/60 bg-canvas text-ink-muted opacity-50"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
