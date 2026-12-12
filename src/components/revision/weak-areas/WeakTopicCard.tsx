'use client';

import {HelpCircle, Play} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {WeakAreaTopicDetail} from '@/types/revision';

interface WeakTopicCardProps {
  topic: WeakAreaTopicDetail;
  isSelected: boolean;
  attemptedCount: number;
  correctCount: number;
  onPractice: (slug: string) => void;
}

const BADGE_TONES: Record<WeakAreaTopicDetail['tone'], string> = {
  warning: 'border border-warning/30 bg-warning-soft text-warning-text',
  accent: 'border border-brand-accent/25 bg-accent-soft text-brand-accent-text',
  info: 'border border-info/25 bg-info-bg text-info-text',
  secondary: 'border border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text',
};

export function WeakTopicCard({
  topic,
  isSelected,
  attemptedCount,
  correctCount,
  onPractice,
}: WeakTopicCardProps) {
  const totalQuestions = topic.questions.length;

  return (
    <li
      className={[
        'flex flex-col gap-3.5 rounded-card-compact border p-4 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between',
        isSelected
          ? 'border-brand bg-brand-soft/50 ring-1 ring-brand/25'
          : 'border-border bg-canvas/50 hover:border-brand/40',
      ].join(' ')}
    >
      {/* Left: Badge + Topic Details + Baseline Bar */}
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span
          aria-hidden="true"
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control font-mono type-small font-bold ${BADGE_TONES[topic.tone]}`}
        >
          {topic.badgeText}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="type-small font-bold text-ink">{topic.title}</h3>
            {isSelected && (
              <span className="rounded-control bg-brand px-2 py-0.5 type-caption font-semibold text-brand-foreground">
                Active
              </span>
            )}
          </div>
          <p className="mt-0.5 type-caption text-ink-secondary">
            {topic.subtitle}
          </p>

          <div className="mt-2.5 flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <ProgressBar
                value={topic.previousScorePercent}
                tone={topic.severity === 'critical' ? 'accent' : 'brand'}
                showValue={false}
              />
            </div>
            <span className="shrink-0 font-mono type-caption font-bold text-ink tabular-nums">
              {topic.previousScorePercent}%
            </span>
          </div>

          {attemptedCount > 0 && (
            <p className="mt-1.5 type-caption text-ink-secondary">
              Practiced{' '}
              <span className="font-mono font-semibold text-ink tabular-nums">
                {attemptedCount}/{totalQuestions}
              </span>{' '}
              &middot;{' '}
              <span className="font-mono font-semibold text-success-text tabular-nums">
                {correctCount} correct
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Right: Question Count + Practice CTA */}
      <div className="flex items-center justify-between gap-4 border-t border-border pt-3 sm:shrink-0 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
        <div className="flex items-center gap-2">
          <HelpCircle
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <div>
            <p className="font-mono type-small font-bold leading-none text-ink tabular-nums">
              {totalQuestions}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Questions</p>
          </div>
        </div>

        <Button
          variant={isSelected ? 'primary' : 'secondary'}
          size="md"
          onClick={() => onPractice(topic.slug)}
          leftIcon={
            <Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
        >
          {isSelected ? 'Practicing' : 'Practice'}
        </Button>
      </div>
    </li>
  );
}
