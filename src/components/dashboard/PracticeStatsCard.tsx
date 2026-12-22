'use client';

import Link from 'next/link';
import {ChevronRight, ClipboardCheck} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {PracticeTestStats} from '@/types/dashboard';

interface PracticeStatsCardProps {
  stats: PracticeTestStats;
  href?: string;
  hasTests?: boolean;
}

export function PracticeStatsCard({
  stats,
  href = '/practice',
  hasTests = true,
}: PracticeStatsCardProps) {
  const availableCount = stats.availableTests ?? stats.testsTaken;
  const completedCount = stats.completedTests ?? stats.passed;

  const tiles = [
    {
      label: 'Tests Available',
      value: availableCount,
      containerClass: 'bg-brand-soft border-brand/20',
      valueClass: 'text-ink',
    },
    {
      label: 'Completed',
      value: completedCount,
      containerClass: 'bg-success-bg border-success/25',
      valueClass: 'text-success-text',
    },
    {
      label: 'To Improve',
      value: stats.toImprove,
      containerClass: 'bg-error-bg border-error/25',
      valueClass: 'text-error-text',
    },
  ];

  return (
    <Link
      href={href}
      aria-label="Practice Tests — view available practice tests and results"
      className="group block h-full rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      <DashboardCard
        title="Practice Tests"
        icon={<ClipboardCheck className="h-icon-md w-icon-md" strokeWidth={1.75} />}
        headerAction={
          <span
            aria-hidden="true"
            className="inline-flex h-control w-control items-center justify-center rounded-control text-brand transition-colors duration-200 ease-out group-hover:bg-subtle"
          >
            <ChevronRight
              className="h-icon-md w-icon-md transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
        }
        className="h-full group-hover:border-brand/50"
      >
        {!hasTests && availableCount === 0 ? (
          <EmptyStateCard
            icon={<ClipboardCheck className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="Practice tests will appear here when available."
            description="Check back once tests are published for this subject."
          />
        ) : (
          <div className="grid flex-1 grid-cols-3 gap-3">
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className={`flex flex-col items-center justify-center rounded-card-compact border px-2 py-4 text-center transition-colors duration-200 ease-out ${tile.containerClass}`}
              >
                <span className={`font-mono type-h1 tabular-nums ${tile.valueClass}`}>
                  {tile.value}
                </span>
                <span className="mt-1 type-caption font-medium text-ink-secondary">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>
    </Link>
  );
}
