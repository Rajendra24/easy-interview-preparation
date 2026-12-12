'use client';

import {
  Clock,
  FileCheck2,
  FileText,
  HelpCircle,
  Repeat,
  Star,
} from 'lucide-react';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface TestDetailsProps {
  mode: 'instructions' | 'attempt';
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  questionTypesLabel?: string;
  attemptsLabel?: string;
  remainingSeconds?: number;
  attemptNumber?: number;
}

export function TestDetails({
  mode,
  totalQuestions,
  totalMarks,
  durationMinutes,
  questionTypesLabel = 'MCQ, Output, Q&A',
  attemptsLabel = 'Unlimited',
  remainingSeconds,
  attemptNumber = 1,
}: TestDetailsProps) {
  const rows =
    mode === 'attempt'
      ? [
          {
            label: 'Time Left',
            value: formatTimerSeconds(remainingSeconds ?? durationMinutes * 60),
            icon: Clock,
            mono: true,
          },
          {
            label: 'Total Questions',
            value: String(totalQuestions),
            icon: FileText,
            mono: true,
          },
          {
            label: 'Total Marks',
            value: String(totalMarks),
            icon: Star,
            mono: true,
          },
          {
            label: 'Attempt',
            value: String(attemptNumber),
            icon: Repeat,
            mono: true,
          },
        ]
      : [
          {
            label: 'Total Questions',
            value: String(totalQuestions),
            icon: FileText,
            mono: true,
          },
          {
            label: 'Total Marks',
            value: String(totalMarks),
            icon: Star,
            mono: true,
          },
          {
            label: 'Duration',
            value: `${durationMinutes} Minutes`,
            icon: Clock,
            mono: false,
          },
          {
            label: 'Question Types',
            value: questionTypesLabel,
            icon: HelpCircle,
            mono: false,
          },
          {
            label: 'Attempts',
            value: attemptsLabel,
            icon: Repeat,
            mono: false,
          },
        ];

  return (
    <section
      aria-labelledby="test-details-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <FileCheck2
          className="h-icon-md w-icon-md shrink-0 text-brand"
          strokeWidth={1.85}
          aria-hidden="true"
        />
        <h2 id="test-details-heading" className="type-h4 text-ink">
          Test Details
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
