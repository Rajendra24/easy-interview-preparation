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
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="shrink-0">
          <CircularProgress
            value={progress.overallPercent}
            subtitle="Overall Progress"
          />
        </div>

        <ul className="grid w-full flex-1 grid-cols-1 gap-4 border-t border-border/80 pt-4 sm:grid-cols-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="type-caption text-ink-secondary">Topics Completed</p>
              <p className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
                {progress.topicsCompleted} / {progress.totalTopics}
              </p>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <PlayCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="type-caption text-ink-secondary">
                Questions Practiced
              </p>
              <p className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
                {progress.questionsPracticed} / {progress.totalQuestions}
              </p>
            </div>
          </li>

          <li className="flex items-start gap-2.5">
            <Trophy
              className="mt-0.5 h-4 w-4 shrink-0 text-warning-text"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="type-caption text-ink-secondary">Interview Sets</p>
              <p className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink whitespace-nowrap">
                {progress.interviewSetsCompleted}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </DashboardCard>
  );
}

