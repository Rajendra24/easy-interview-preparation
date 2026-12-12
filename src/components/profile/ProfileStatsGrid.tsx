import {BookOpen, ClipboardCheck, Code2, Trophy} from 'lucide-react';
import type {ProfileStatItem} from '@/types/profile';

interface ProfileStatsGridProps {
  stats: ProfileStatItem[];
}

const STAT_ICONS: Record<ProfileStatItem['id'], typeof BookOpen> = {
  topics: BookOpen,
  tests: ClipboardCheck,
  questions: Code2,
  score: Trophy,
};

const STAT_ICON_TONES: Record<ProfileStatItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success-bg text-success-text',
  info: 'bg-info-bg text-info-text',
  warning: 'bg-warning-soft text-warning-text',
};

export function ProfileStatsGrid({stats}: ProfileStatsGridProps) {
  return (
    <section
      aria-label="Learning and practice statistics"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = STAT_ICONS[stat.id];

        return (
          <article
            key={stat.id}
            className="flex items-center gap-3.5 rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet"
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${STAT_ICON_TONES[stat.tone]}`}
            >
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
            </span>

            <div className="min-w-0">
              <p className="font-mono type-h2 font-bold leading-none tabular-nums text-ink">
                {stat.value}
              </p>
              <p className="mt-1 type-caption font-medium text-ink-secondary truncate">
                {stat.label}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
