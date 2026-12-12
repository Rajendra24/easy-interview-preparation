import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Code2,
  Trophy,
} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {ProgressKpiCardItem} from '@/types/progress';

interface ProgressStatsGridProps {
  items: ProgressKpiCardItem[];
}

const KPI_ICONS: Record<ProgressKpiCardItem['id'], typeof BookOpen> = {
  topics: BookOpen,
  tests: ClipboardCheck,
  questions: Code2,
  score: Trophy,
  learning: BarChart3,
};

const KPI_ICON_TONES: Record<ProgressKpiCardItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success-bg text-success-text',
  info: 'bg-info-bg text-info-text',
  warning: 'bg-warning-soft text-warning-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
};

export function ProgressStatsGrid({items}: ProgressStatsGridProps) {
  return (
    <section
      aria-label="Learning and practice statistics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5"
    >
      {items.map((item) => {
        const Icon = KPI_ICONS[item.id];
        return (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-3 rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${KPI_ICON_TONES[item.tone]}`}
              >
                <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
              </span>

              <div className="min-w-0">
                <p className="font-mono type-h2 font-bold leading-none tabular-nums text-ink">
                  {item.value}
                </p>
                <p className="mt-1 type-caption font-medium text-ink-secondary truncate">
                  {item.label}
                </p>
              </div>
            </div>

            {item.subLabel ? (
              <div className="rounded-control bg-success-bg px-2.5 py-1 type-caption font-semibold text-success-text tabular-nums">
                {item.subLabel}
              </div>
            ) : item.progressBarValue !== undefined ? (
              <ProgressBar
                value={item.progressBarValue}
                label={item.label}
                tone={item.tone === 'warning' ? 'accent' : 'secondary'}
                showValue={false}
              />
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
