'use client';

import {ChevronRight, ClipboardCheck} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {PracticeTestStats} from '@/types/dashboard';

interface PracticeStatsCardProps {
  stats: PracticeTestStats;
  onInspect: () => void;
}

export function PracticeStatsCard({stats, onInspect}: PracticeStatsCardProps) {
  const tiles = [
    {
      label: 'Tests Taken',
      value: stats.testsTaken,
      containerClass: 'bg-brand-soft border-brand/20',
      valueClass: 'text-ink',
    },
    {
      label: 'Passed',
      value: stats.passed,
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
    <DashboardCard
      title="Practice Tests"
      icon={<ClipboardCheck className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        <button
          type="button"
          onClick={onInspect}
          aria-label="View practice test breakdown"
          className="inline-flex h-control w-control items-center justify-center rounded-control text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronRight className="h-icon-md w-icon-md" strokeWidth={2} aria-hidden="true" />
        </button>
      }
      className="h-full"
    >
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
    </DashboardCard>
  );
}
