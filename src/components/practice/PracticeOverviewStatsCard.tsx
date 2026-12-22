import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Clock,
  Percent,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {PracticeOverviewSummary} from '@/types/practice';

interface PracticeOverviewStatsCardProps {
  overview: PracticeOverviewSummary;
}

export function PracticeOverviewStatsCard({
  overview,
}: PracticeOverviewStatsCardProps) {
  const averageDisplay =
    overview.averageScorePercent !== null
      ? `${overview.averageScorePercent}%`
      : '—';

  const stats = [
    {
      id: 'available',
      label: 'Available Tests',
      value: overview.availableTests,
      icon: ClipboardList,
      surfaceClass: 'bg-brand-soft border-brand/20',
      iconClass: 'text-brand',
      valueClass: 'text-ink',
    },
    {
      id: 'completed',
      label: 'Completed Tests',
      value: overview.completedTests,
      icon: CheckCircle2,
      surfaceClass: 'bg-success-bg border-success/25',
      iconClass: 'text-success-text',
      valueClass: 'text-success-text',
    },
    {
      id: 'average-score',
      label: 'Average Score',
      value: averageDisplay,
      icon: Percent,
      surfaceClass: 'bg-secondary-soft border-brand-secondary/25',
      iconClass: 'text-brand-secondary-text',
      valueClass: 'text-ink',
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: overview.inProgressTests,
      icon: Clock,
      surfaceClass: 'bg-info-bg border-info/25',
      iconClass: 'text-info-text',
      valueClass: 'text-info-text',
    },
  ];

  return (
    <DashboardCard
      title="Your Practice Stats"
      icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.85} />}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className={`flex flex-col items-center justify-center rounded-card-compact border p-4 text-center transition-colors duration-200 ease-out ${stat.surfaceClass}`}
            >
              <Icon
                className={`h-icon-md w-icon-md shrink-0 ${stat.iconClass}`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span
                className={`mt-2 font-mono type-h2 font-bold leading-none tabular-nums ${stat.valueClass}`}
              >
                {stat.value}
              </span>
              <span className="mt-1.5 type-caption font-medium text-ink-secondary">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}
