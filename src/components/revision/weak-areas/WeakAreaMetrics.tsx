'use client';

import {
  BarChart3,
  Clock,
  HelpCircle,
  Target,
  TrendingUp,
} from 'lucide-react';

interface WeakAreaMetricsProps {
  totalWeakTopics: number;
  totalQuestions: number;
  estimatedMinutes: number;
  averageScorePercent: number;
  estimatedPotentialGain: number;
}

export function WeakAreaMetrics({
  totalWeakTopics,
  totalQuestions,
  estimatedMinutes,
  averageScorePercent,
  estimatedPotentialGain,
}: WeakAreaMetricsProps) {
  const cards = [
    {
      label: 'Weak Topics',
      value: String(totalWeakTopics),
      icon: BarChart3,
      cardClass: 'border-brand/20 bg-brand-soft/60',
      iconClass: 'bg-surface text-brand border-brand/20',
    },
    {
      label: 'Practice Questions',
      value: String(totalQuestions),
      icon: HelpCircle,
      cardClass: 'border-info/20 bg-info-bg/60',
      iconClass: 'bg-surface text-info-text border-info/20',
    },
    {
      label: 'Estimated Time',
      value: `~${estimatedMinutes} mins`,
      icon: Clock,
      cardClass: 'border-warning/25 bg-warning-soft',
      iconClass: 'bg-surface text-warning-text border-warning/25',
    },
    {
      label: 'Avg. Baseline Score',
      value: `${averageScorePercent}%`,
      icon: TrendingUp,
      cardClass: 'border-success/25 bg-success-bg/60',
      iconClass: 'bg-surface text-success-text border-success/25',
    },
    {
      label: 'Mock Target Gain',
      value: `+${estimatedPotentialGain}%`,
      icon: Target,
      cardClass: 'border-brand-secondary/25 bg-secondary-soft',
      iconClass: 'bg-surface text-brand-secondary-text border-brand-secondary/25',
    },
  ];

  return (
    <section
      aria-label="Weak area overview metrics"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`flex items-center gap-3 rounded-card-compact border p-3.5 shadow-card ${card.cardClass}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border ${card.iconClass}`}
            >
              <Icon className="h-icon-sm w-icon-sm" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="font-mono type-h4 font-bold leading-tight text-ink tabular-nums truncate">
                {card.value}
              </p>
              <p className="mt-0.5 type-caption text-ink-secondary truncate">
                {card.label}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
