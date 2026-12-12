import {ProgressBar} from '@/components/ui/ProgressBar';

interface SectionProgressCardProps {
  completedCount: number;
  totalCount: number;
}

export function SectionProgressCard({
  completedCount,
  totalCount,
}: SectionProgressCardProps) {
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section
      aria-label="Section progress"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="type-small font-bold text-ink">Section Progress</h2>
          <p className="mt-0.5 type-caption text-ink-secondary tabular-nums">
            {completedCount} of {totalCount} topics completed
          </p>
        </div>
        <span className="font-mono type-small font-bold text-ink tabular-nums">
          {percent}%
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar value={percent} tone="secondary" showValue={false} />
      </div>
    </section>
  );
}
