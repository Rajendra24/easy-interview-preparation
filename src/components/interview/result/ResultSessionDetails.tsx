'use client';

import {
  Clock,
  Layers,
  ListChecks,
  SignalMedium,
  Target,
  Trophy,
} from 'lucide-react';
import {formatTimerSeconds} from '@/lib/practiceScoring';
import type {
  InterviewResultAnalytics,
  SessionConfiguration,
} from '@/types/interview';

interface ResultSessionDetailsProps {
  config: SessionConfiguration;
  analytics: InterviewResultAnalytics;
}

export function ResultSessionDetails({
  config,
  analytics,
}: ResultSessionDetailsProps) {
  const timeTakenLabel = `${formatTimerSeconds(analytics.timeTakenSeconds)} / ${formatTimerSeconds(analytics.totalEstimatedSeconds)}`;

  const rows = [
    {
      label: 'Subject',
      value: config.subjectName,
      icon: ListChecks,
      mono: false,
    },
    {
      label: 'Preparation Type',
      value: config.preparationType,
      icon: Layers,
      mono: false,
    },
    {
      label: 'Difficulty Level',
      value: config.difficultyLabel,
      icon: SignalMedium,
      mono: false,
    },
    {
      label: 'Total Questions',
      value: String(analytics.totalQuestions),
      icon: Target,
      mono: true,
    },
    {
      label: 'Time Taken',
      value: timeTakenLabel,
      icon: Clock,
      mono: true,
    },
  ];

  return (
    <section
      aria-labelledby="result-session-details-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Trophy
          className="h-icon-sm w-icon-sm shrink-0 text-warning-text"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="result-session-details-heading" className="type-h4 text-ink">
          Session Details
        </h2>
      </div>

      <dl className="mt-4 divide-y divide-border">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <dt className="flex items-center gap-2 type-small text-ink-secondary">
                <Icon
                  className="h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{row.label}</span>
              </dt>
              <dd
                className={[
                  'text-right type-small font-semibold text-ink tabular-nums',
                  row.mono ? 'font-mono' : '',
                ].join(' ')}
              >
                {row.value}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
