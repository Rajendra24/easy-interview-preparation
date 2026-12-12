import {BarChart3, CheckCircle2, Code2, Target} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {ProfileProgressSummary} from '@/types/profile';

interface ProfileLearningProgressCardProps {
  progress: ProfileProgressSummary;
}

export function ProfileLearningProgressCard({
  progress,
}: ProfileLearningProgressCardProps) {
  return (
    <DashboardCard
      title="Learning Progress"
      icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center lg:flex-col">
        <CircularProgress
          value={progress.overallPercent}
          subtitle="Overall Progress"
        />

        <ul className="flex w-full flex-1 flex-col divide-y divide-border/80">
          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex min-w-0 items-center gap-2 type-small text-ink-secondary">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="truncate">Topics Completed</span>
            </span>
            <span className="shrink-0 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.topicsCompleted} / {progress.totalTopics}
            </span>
          </li>

          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex min-w-0 items-center gap-2 type-small text-ink-secondary">
              <Target
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="truncate">Tests Completed</span>
            </span>
            <span className="shrink-0 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.testsCompleted} / {progress.totalTests}
            </span>
          </li>

          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex min-w-0 items-center gap-2 type-small text-ink-secondary">
              <Code2
                className="h-4 w-4 shrink-0 text-info-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="truncate">Questions Practiced</span>
            </span>
            <span className="shrink-0 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.questionsPracticed}
            </span>
          </li>
        </ul>
      </div>
    </DashboardCard>
  );
}
