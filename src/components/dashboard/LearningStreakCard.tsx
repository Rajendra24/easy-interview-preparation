'use client';

import {CalendarCheck2, ChevronRight, Flame} from 'lucide-react';
import type {LearningStreakSummary} from '@/types/dashboard';

interface LearningStreakCardProps {
  streak: LearningStreakSummary;
  onInspect: () => void;
}

export function LearningStreakCard({streak, onInspect}: LearningStreakCardProps) {
  return (
    <section
      aria-label="Learning streak"
      className="dashboard-streak-surface flex h-full flex-col justify-between rounded-card border border-warning/35 p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Flame
            className="h-icon-md w-icon-md text-brand-accent"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 className="type-h4 text-ink">Learning Streak</h2>
        </div>

        <button
          type="button"
          onClick={onInspect}
          aria-label="View learning streak history"
          className="inline-flex h-control w-control items-center justify-center rounded-control text-brand-accent-text hover:bg-accent-soft transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ChevronRight className="h-icon-md w-icon-md" strokeWidth={2} aria-hidden="true" />
        </button>
      </header>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono type-h1 tabular-nums text-brand-accent-text">
            {streak.days} Days
          </p>
          <p className="mt-1.5 max-w-44 type-caption text-ink-secondary">
            {streak.message}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-card border border-warning/40 bg-surface text-brand-accent shadow-header"
        >
          <CalendarCheck2 className="h-8 w-8" strokeWidth={1.75} />
        </div>
      </div>

      <p className="mt-4 border-t border-warning/25 pt-3 type-caption text-ink-muted">
        Weekly goal:{' '}
        <span className="font-mono font-semibold tabular-nums text-ink">
          {streak.weeklyGoalCompleted}/{streak.weeklyGoalTarget} days
        </span>
      </p>
    </section>
  );
}
