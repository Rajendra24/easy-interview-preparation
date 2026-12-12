import {BarChart3, CheckCircle2, PlayCircle, Trophy} from 'lucide-react';
import {CircularProgress} from '@/components/ui/CircularProgress';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {InterviewProgressSummary} from '@/types/interview';

interface InterviewProgressCardProps {
  progress: InterviewProgressSummary;
}

export function InterviewProgressCard({progress}: InterviewProgressCardProps) {
  return (
    <DashboardCard
      title="Your Interview Prep Progress"
      icon={<BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center lg:flex-col xl:flex-row">
        <CircularProgress
          value={progress.overallPercent}
          subtitle="Overall Progress"
        />

        <ul className="flex w-full flex-1 flex-col divide-y divide-border/80">
          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex items-center gap-2 type-small text-ink-secondary">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Topics Completed</span>
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.topicsCompleted} / {progress.totalTopics}
            </span>
          </li>

          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex items-center gap-2 type-small text-ink-secondary">
              <PlayCircle
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Questions Practiced</span>
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.questionsPracticed} / {progress.totalQuestions}
            </span>
          </li>

          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="inline-flex items-center gap-2 type-small text-ink-secondary">
              <Trophy
                className="h-4 w-4 shrink-0 text-warning-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Interview Sets</span>
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
              {progress.interviewSetsCompleted}
            </span>
          </li>
        </ul>
      </div>
    </DashboardCard>
  );
}
