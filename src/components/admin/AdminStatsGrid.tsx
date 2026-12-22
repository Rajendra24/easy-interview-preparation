'use client';

import {
  BookOpen,
  CheckSquare,
  Clock,
  Folder,
  GitFork,
  Layers,
} from 'lucide-react';
import type {AdminMetricTone, AdminOverviewMetric} from '@/types/admin';

const METRIC_ICONS: Record<AdminOverviewMetric['id'], typeof Layers> = {
  categories: Folder,
  'learning-paths': GitFork,
  subjects: Layers,
  lessons: BookOpen,
  questions: CheckSquare,
  'pending-review': Clock,
};

const CARD_TONE_CLASSES: Record<
  AdminMetricTone,
  {card: string; iconBox: string}
> = {
  brand: {
    card: 'bg-brand-soft border-brand/20 hover:border-brand/50',
    iconBox: 'bg-brand/15 text-brand',
  },
  success: {
    card: 'bg-success-bg border-success/20 hover:border-success/50',
    iconBox: 'bg-success/15 text-success-text',
  },
  secondary: {
    card: 'bg-secondary-soft border-brand-secondary/25 hover:border-brand-secondary/60',
    iconBox: 'bg-brand-secondary/15 text-brand-secondary-text',
  },
  warning: {
    card: 'bg-warning-soft border-warning/25 hover:border-warning/60',
    iconBox: 'bg-warning/15 text-warning-text',
  },
  info: {
    card: 'bg-info-bg border-info/20 hover:border-info/50',
    iconBox: 'bg-info/15 text-info-text',
  },
  error: {
    card: 'bg-error-bg border-error/20 hover:border-error/50',
    iconBox: 'bg-error/15 text-error-text',
  },
};

interface AdminStatsGridProps {
  metrics: AdminOverviewMetric[];
  onMetricSelect?: (metric: AdminOverviewMetric) => void;
}

export function AdminStatsGrid({metrics, onMetricSelect}: AdminStatsGridProps) {
  return (
    <section aria-label="Content overview statistics">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => {
          const Icon = METRIC_ICONS[metric.id];
          const tone = CARD_TONE_CLASSES[metric.tone];

          return (
            <button
              key={metric.id}
              type="button"
              onClick={() => onMetricSelect?.(metric)}
              className={`group flex min-h-22 w-full items-center gap-3 rounded-card border p-3.5 text-left shadow-card transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer sm:p-4 ${tone.card}`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact transition-transform duration-200 ease-out group-hover:scale-105 ${tone.iconBox}`}
              >
                <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="type-h2 font-bold leading-tight tabular-nums text-ink">
                  {metric.value.toLocaleString('en-US')}
                </p>
                <p className="mt-0.5 truncate type-caption font-medium text-ink-secondary">
                  {metric.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
