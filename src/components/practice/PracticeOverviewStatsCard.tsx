import {
  BarChart3,
  CheckSquare,
  ClipboardList,
  Clock,
  Hourglass,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {PracticeOverviewSummary} from '@/types/practice';

interface PracticeOverviewStatsCardProps {
  overview: PracticeOverviewSummary;
}

export function PracticeOverviewStatsCard({
  overview,
}: PracticeOverviewStatsCardProps) {
  const stats = [
    {
      id: 'total',
      label: 'Total Tests',
      value: overview.totalTests,
      icon: ClipboardList,
      surfaceClass: 'bg-brand-soft border-brand/20',
      iconClass: 'text-brand',
      valueClass: 'text-ink',
    },
    {
      id: 'completed',
      label: 'Completed',
      value: overview.completedTests,
      icon: CheckSquare,
      surfaceClass: 'bg-success-bg border-success/25',
      iconClass: 'text-success-text',
      valueClass: 'text-success-text',
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: overview.inProgressTests,
      icon: Clock,
      surfaceClass: 'bg-warning-bg border-warning/25',
      iconClass: 'text-warning-text',
      valueClass: 'text-warning-text',
    },
    {
      id: 'not-started',
      label: 'Not Started',
      value: overview.notStartedTests,
      icon: Hourglass,
      surfaceClass: 'bg-subtle border-border',
      iconClass: 'text-ink-secondary',
      valueClass: 'text-ink',
    },
  ];

  return (
    <DashboardCard
      title="Your Practice Overview"
      icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className={`flex flex-col items-center justify-center rounded-card-compact border p-3.5 text-center transition-colors duration-200 ease-out ${stat.surfaceClass}`}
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
