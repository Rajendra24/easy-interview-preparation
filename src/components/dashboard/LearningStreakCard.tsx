'use client';

import Link from 'next/link';
import {CalendarCheck2, ChevronRight, Flame} from 'lucide-react';
import type {LearningStreakSummary} from '@/types/dashboard';

interface LearningStreakCardProps {
  streak: LearningStreakSummary;
  href?: string;
}

export function LearningStreakCard({
  streak,
  href = '/profile',
}: LearningStreakCardProps) {
  return (
    <Link
      href={href}
      aria-label="Learning Streak — view profile and recent learning activity"
      className="group block h-full rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      <section
        aria-label="Learning streak"
        className="dashboard-streak-surface flex h-full flex-col justify-between rounded-card border border-warning/35 p-card-mobile shadow-card transition-colors duration-200 ease-out group-hover:border-warning/60 sm:p-card-tablet lg:p-card-desktop"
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

          <span
            aria-hidden="true"
            className="inline-flex h-control w-control items-center justify-center rounded-control text-brand-accent-text transition-colors duration-200 ease-out group-hover:bg-accent-soft"
          >
            <ChevronRight
              className="h-icon-md w-icon-md transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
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
    </Link>
  );
}
