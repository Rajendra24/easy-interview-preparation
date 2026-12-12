'use client';

import {FileText} from 'lucide-react';

interface SessionSummaryProps {
  subjectName: string;
  preparationType: string;
  difficultyLabel: string;
  topicsSelectedCount: number;
  totalQuestions: number;
  estimatedMinutes: number;
}

export function SessionSummary({
  subjectName,
  preparationType,
  difficultyLabel,
  topicsSelectedCount,
  totalQuestions,
  estimatedMinutes,
}: SessionSummaryProps) {
  const rows = [
    {label: 'Subject', value: subjectName, mono: false},
    {label: 'Preparation Type', value: preparationType, mono: false},
    {label: 'Difficulty Level', value: difficultyLabel, mono: false},
    {
      label: 'Topics Selected',
      value: String(topicsSelectedCount),
      mono: true,
    },
    {
      label: 'Total Questions',
      value: String(totalQuestions),
      mono: true,
    },
    {
      label: 'Estimated Time',
      value: `${estimatedMinutes} Minutes`,
      mono: false,
    },
  ];

  return (
    <section
      aria-labelledby="session-summary-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <FileText
          className="h-icon-md w-icon-md shrink-0 text-brand"
          strokeWidth={1.85}
          aria-hidden="true"
        />
        <h2 id="session-summary-heading" className="type-h4 text-ink">
          Session Summary
        </h2>
      </div>

      <dl className="mt-4 divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <dt className="type-small text-ink-secondary">{row.label}</dt>
            <dd
              className={[
                'text-right type-small font-semibold text-ink tabular-nums',
                row.mono ? 'font-mono' : '',
              ].join(' ')}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
