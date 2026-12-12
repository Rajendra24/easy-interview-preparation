import {CheckCircle2, Code2, Target, Trophy} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {OverallProgressBreakdown} from '@/types/progress';

interface OverallProgressCardProps {
  breakdown: OverallProgressBreakdown;
}

export function OverallProgressCard({breakdown}: OverallProgressCardProps) {
  const rows = [
    {
      id: 'topics-completed',
      label: 'Topics Completed',
      value: `${breakdown.topicsCompleted} / ${breakdown.totalTopics}`,
      icon: CheckCircle2,
      iconClass: 'text-success-text',
    },
    {
      id: 'tests-completed',
      label: 'Tests Completed',
      value: `${breakdown.testsCompleted} / ${breakdown.totalTests}`,
      icon: Target,
      iconClass: 'text-brand',
    },
    {
      id: 'questions-practiced',
      label: 'Questions Practiced',
      value: `${breakdown.questionsPracticed}`,
      icon: Code2,
      iconClass: 'text-info-text',
    },
    {
      id: 'overall-score',
      label: 'Overall Score',
      value: `${breakdown.overallScorePercent}%`,
      icon: Trophy,
      iconClass: 'text-warning-text',
    },
  ];

  return (
    <DashboardCard
      title="Overall Progress"
      icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center lg:flex-col">
        <CircularProgress
          value={breakdown.overallPercent}
          subtitle="Completed"
        />

        <ul className="flex w-full flex-1 flex-col divide-y divide-border/80">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <li
                key={row.id}
                className="flex items-center justify-between gap-2 py-2.5"
              >
                <span className="inline-flex min-w-0 items-center gap-2 type-small text-ink-secondary">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${row.iconClass}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="truncate">{row.label}</span>
                </span>
                <span className="shrink-0 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </DashboardCard>
  );
}
