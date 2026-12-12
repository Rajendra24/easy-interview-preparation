import {
  BarChart3,
  BookOpen,
  CheckSquare,
  CircleDot,
  Clock,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {RevisionOverviewStats} from '@/types/revision';

interface RevisionStatsCardProps {
  stats: RevisionOverviewStats;
}

export function RevisionStatsCard({stats}: RevisionStatsCardProps) {
  const items = [
    {
      id: 'topics',
      label: 'Topics',
      value: `${stats.totalTopics}`,
      icon: BookOpen,
      surfaceClass: 'bg-brand-soft border-brand/20',
      iconClass: 'text-brand',
      valueClass: 'text-ink',
    },
    {
      id: 'revised',
      label: 'Revised',
      value: `${stats.revisedCount}`,
      icon: CheckSquare,
      surfaceClass: 'bg-success-bg border-success/25',
      iconClass: 'text-success-text',
      valueClass: 'text-success-text',
    },
    {
      id: 'need-focus',
      label: 'Need Focus',
      value: `${stats.needFocusCount}`,
      icon: Clock,
      surfaceClass: 'bg-warning-bg border-warning/25',
      iconClass: 'text-warning-text',
      valueClass: 'text-warning-text',
    },
    {
      id: 'progress',
      label: 'Revision Progress',
      value: `${stats.progressPercent}%`,
      icon: CircleDot,
      surfaceClass: 'bg-info-bg border-info/25',
      iconClass: 'text-info-text',
      valueClass: 'text-ink',
    },
  ];

  return (
    <DashboardCard
      title="Your Revision Overview"
      icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`flex flex-col items-center justify-center rounded-card-compact border px-3 py-4 text-center transition-colors duration-200 ease-out ${item.surfaceClass}`}
            >
              <Icon
                className={`h-icon-md w-icon-md shrink-0 ${item.iconClass}`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span
                className={`mt-2.5 font-mono type-h2 font-bold leading-none tabular-nums ${item.valueClass}`}
              >
                {item.value}
              </span>
              <span className="mt-1.5 type-caption font-medium text-ink-secondary">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}
