'use client';

import {
  Clock,
  Hourglass,
  Layers,
  ListChecks,
  SignalMedium,
  Target,
} from 'lucide-react';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface SessionDetailsProps {
  totalQuestions: number;
  topicsCount: number;
  difficultyLabel: string;
  estimatedMinutes: number;
  remainingSeconds: number;
}

export function SessionDetails({
  totalQuestions,
  topicsCount,
  difficultyLabel,
  estimatedMinutes,
  remainingSeconds,
}: SessionDetailsProps) {
  const rows = [
    {
      label: 'Total Questions',
      value: String(totalQuestions),
      icon: Target,
      mono: true,
    },
    {
      label: 'Topics',
      value: String(topicsCount),
      icon: ListChecks,
      mono: true,
    },
    {
      label: 'Difficulty Level',
      value: difficultyLabel,
      icon: SignalMedium,
      mono: false,
    },
    {
      label: 'Estimated Time',
      value: `${estimatedMinutes} Minutes`,
      icon: Clock,
      mono: false,
    },
    {
      label: 'Time Remaining',
      value: formatTimerSeconds(remainingSeconds),
      icon: Hourglass,
      mono: true,
    },
  ];

  return (
    <section
      aria-labelledby="session-details-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Layers
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={1.85}
          aria-hidden="true"
        />
        <h2 id="session-details-heading" className="type-h4 text-ink">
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
