'use client';

import {Play} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {LearningLanguage, SubjectOverviewData} from '@/types/learn';

interface SubjectOverviewCardProps {
  subject: SubjectOverviewData;
  language: LearningLanguage;
  onContinueLearning: () => void;
}

export function SubjectOverviewCard({
  subject,
  language,
  onContinueLearning,
}: SubjectOverviewCardProps) {
  const description =
    language === 'hinglish' ? subject.hinglishDescription : subject.description;

  return (
    <section
      aria-label={`${subject.subjectName} subject overview`}
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        {/* Left: Subject Identity & Overview */}
        <div className="flex items-start gap-4 lg:flex-1 lg:min-w-0">
          <div
            aria-hidden="true"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h3 font-bold text-warning-text"
          >
            {subject.subjectCode}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="type-h2 text-ink">{subject.subjectName}</h2>
              <span className="inline-flex items-center rounded-control bg-brand-soft px-2.5 py-0.5 type-caption font-semibold text-brand">
                {subject.trackBadge}
              </span>
            </div>
            <p className="mt-1.5 type-small text-ink-secondary">{description}</p>
          </div>
        </div>

        {/* Center: Progress Summary */}
        <div className="flex flex-col gap-2 border-t border-border pt-4 lg:w-72 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex items-center justify-between gap-2">
            <span className="type-small font-semibold text-ink">Your Progress</span>
            <span className="font-mono type-h4 font-bold tabular-nums text-ink">
              {subject.overallProgressPercent}%
            </span>
          </div>

          <ProgressBar
            value={subject.overallProgressPercent}
            tone="secondary"
            showValue={false}
          />

          <p className="type-caption text-ink-muted tabular-nums">
            {subject.completedSections} of {subject.totalSections} sections completed
          </p>
        </div>

        {/* Right: Primary Standout CTA */}
        <div className="lg:shrink-0">
          <Button
            variant="accent"
            size="lg"
            onClick={onContinueLearning}
            leftIcon={<Play className="h-icon-sm w-icon-sm fill-current" strokeWidth={1.75} aria-hidden="true" />}
            className="w-full lg:w-auto"
          >
            Continue Learning
          </Button>
        </div>
      </div>
    </section>
  );
}
