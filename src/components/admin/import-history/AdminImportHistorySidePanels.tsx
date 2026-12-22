import {BarChart3, Info} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  IMPORT_HISTORY_STATUS_GUIDE_ITEMS,
  computeImportHistoryStats,
} from '@/data/adminImportHistory';
import type {ImportHistoryRecord} from '@/types/adminImportHistory';
import {ImportStatusBadge} from './AdminImportHistoryBadges';

interface AdminImportHistorySidePanelsProps {
  records: ImportHistoryRecord[];
}

function formatPercent(count: number, total: number): string {
  if (total === 0) return '0.0%';
  return `${((count / total) * 100).toFixed(1)}%`;
}

export function AdminImportHistorySidePanels({
  records,
}: AdminImportHistorySidePanelsProps) {
  const stats = computeImportHistoryStats(records);
  const total = stats.totalImports;

  const segments = [
    {
      id: 'completed',
      label: 'Completed',
      count: stats.completedCount,
      percentage: formatPercent(stats.completedCount, total),
      strokeVar: 'var(--status-success)',
      dotClass: 'bg-success',
    },
    {
      id: 'partial',
      label: 'Partial',
      count: stats.partiallyCompletedCount,
      percentage: formatPercent(stats.partiallyCompletedCount, total),
      strokeVar: 'var(--status-warning)',
      dotClass: 'bg-warning',
    },
    {
      id: 'failed',
      label: 'Failed',
      count: stats.failedCount,
      percentage: formatPercent(stats.failedCount, total),
      strokeVar: 'var(--status-error)',
      dotClass: 'bg-error',
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      count: stats.inProgressCount,
      percentage: formatPercent(stats.inProgressCount, total),
      strokeVar: 'var(--action-primary)',
      dotClass: 'bg-brand',
    },
  ];

  // Lightweight pure-SVG donut geometry (radius 44 -> circumference ~ 276.46)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let accumulatedLength = 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Import Overview Donut Chart */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <BarChart3 className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Import Overview</h3>
        </div>

        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              role="img"
              aria-label={`Import distribution donut chart showing ${total} total imports`}
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="var(--border-default)"
                strokeWidth="16"
              />
              {total > 0 &&
                segments.map((segment) => {
                  if (segment.count === 0) return null;
                  const arcLength = (segment.count / total) * circumference;
                  const dashOffset = -accumulatedLength;
                  accumulatedLength += arcLength;

                  return (
                    <circle
                      key={segment.id}
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke={segment.strokeVar}
                      strokeWidth="16"
                      strokeDasharray={`${arcLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono type-h2 font-bold leading-none tabular-nums text-ink">
                {total.toLocaleString('en-US')}
              </span>
              <span className="mt-1 type-caption font-medium text-ink-secondary">
                Imports
              </span>
            </div>
          </div>

          <ul className="flex w-full flex-1 flex-col gap-2.5">
            {segments.map((segment) => (
              <li
                key={segment.id}
                className="flex items-center justify-between gap-2 type-small"
              >
                <span className="flex min-w-0 items-center gap-2 text-ink">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-pill ${segment.dotClass}`}
                  />
                  <span className="truncate font-medium">
                    {segment.label} ({segment.count.toLocaleString('en-US')})
                  </span>
                </span>
                <span className="shrink-0 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                  {segment.percentage}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DashboardCard>

      {/* Status Guide */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <Info className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Status Guide</h3>
        </div>

        <ul className="mt-4 flex flex-col gap-3.5">
          {IMPORT_HISTORY_STATUS_GUIDE_ITEMS.map((item) => (
            <li key={item.status} className="flex items-start gap-3">
              <div className="w-28 shrink-0 pt-0.5">
                <ImportStatusBadge
                  status={item.status}
                  customLabel={item.badgeLabel}
                />
              </div>
              <p className="type-caption leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  );
}
