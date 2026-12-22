import {ArrowRight, Flag} from 'lucide-react';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {NextLearningGoal} from '@/types/progress';

interface NextGoalCardProps {
  goal: NextLearningGoal | null;
  learnHref?: string;
}

export function NextGoalCard({goal, learnHref = '/learn'}: NextGoalCardProps) {
  return (
    <DashboardCard
      title="Next Goal"
      icon={<Flag className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      {!goal ? (
        <EmptyStateCard
          icon={<Flag className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No active goal set"
          description="Start learning to track your progress."
          actionLabel="Explore Learn Tracks"
          actionHref={learnHref}
        />
      ) : (
        <div className="flex flex-col gap-3.5">
          <p className="type-small font-semibold text-ink">{goal.title}</p>

          <ProgressBar
            value={goal.progressPercent}
            label={goal.title}
            tone="secondary"
            showValue={false}
          />

          <div className="flex items-center justify-between gap-2">
            <span className="type-caption text-ink-muted tabular-nums">
              {goal.completedCount} of {goal.totalCount} topics
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-ink">
              {goal.progressPercent}%
            </span>
          </div>

          <ButtonLink
            href={goal.ctaHref}
            variant="secondary"
            size="md"
            fullWidth
            rightIcon={<ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />}
          >
            {goal.ctaLabel}
          </ButtonLink>
        </div>
      )}
    </DashboardCard>
  );
}
