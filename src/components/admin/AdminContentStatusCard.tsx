'use client';

import {PieChart} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {AdminContentStatusItem, AdminContentStatusKey} from '@/types/admin';

const STATUS_STYLES: Record<
  AdminContentStatusKey,
  {strokeVar: string; dotClass: string}
> = {
  published: {
    strokeVar: 'var(--status-success)',
    dotClass: 'bg-success',
  },
  draft: {
    strokeVar: 'var(--action-primary)',
    dotClass: 'bg-brand',
  },
  'in-review': {
    strokeVar: 'var(--status-warning)',
    dotClass: 'bg-warning',
  },
  archived: {
    strokeVar: 'var(--border-default)',
    dotClass: 'bg-ink-muted/40',
  },
};

interface AdminContentStatusCardProps {
  items: AdminContentStatusItem[];
  onStatusSelect?: (item: AdminContentStatusItem) => void;
}

export function AdminContentStatusCard({
  items,
  onStatusSelect,
}: AdminContentStatusCardProps) {
  const total = items.reduce((sum, item) => sum + item.count, 0);

  const radius = 58;
  const strokeWidth = 18;
  const size = 152;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = items.reduce<
    Array<
      AdminContentStatusItem & {
        percentage: number;
        length: number;
        offset: number;
      }
    >
  >((acc, item) => {
    const previousTotal = acc.reduce((sum, seg) => sum + seg.length, 0);
    const ratio = total > 0 ? item.count / total : 0;
    const length = ratio * circumference;
    acc.push({
      ...item,
      percentage: ratio * 100,
      length,
      offset: -previousTotal,
    });
    return acc;
  }, []);

  return (
    <DashboardCard
      title="Content Status"
      icon={<PieChart className="h-icon-md w-icon-md" strokeWidth={1.85} />}
      className="h-full"
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Multi-segment Donut Chart using semantic CSS variables */}
        <div
          className="relative inline-flex shrink-0 items-center justify-center"
          role="img"
          aria-label={`Content status distribution out of ${total.toLocaleString('en-US')} total items`}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="var(--bg-subtle)"
              strokeWidth={strokeWidth}
            />

            {segments.map((segment) => (
              <circle
                key={segment.key}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={STATUS_STYLES[segment.key].strokeVar}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segment.length} ${circumference}`}
                strokeDashoffset={segment.offset}
                strokeLinecap="butt"
              />
            ))}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="type-h2 font-bold leading-none tabular-nums text-ink">
              {total.toLocaleString('en-US')}
            </span>
            <span className="mt-1 type-caption text-ink-secondary">
              Total Items
            </span>
          </div>
        </div>

        {/* Status Breakdown Legend */}
        <ul className="flex w-full flex-1 flex-col gap-1.5">
          {segments.map((item) => {
            const style = STATUS_STYLES[item.key];

            return (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => onStatusSelect?.(item)}
                  className="flex min-h-control w-full items-center justify-between gap-3 rounded-control px-2.5 py-1.5 text-left transition-colors duration-200 ease-out hover:bg-canvas/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer dark:hover:bg-subtle/60"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-pill ${style.dotClass}`}
                    />
                    <span className="type-small font-medium text-ink">
                      {item.label}
                    </span>
                  </span>

                  <span className="flex items-baseline gap-2.5 font-mono tabular-nums">
                    <span className="type-small font-semibold text-ink">
                      {item.count.toLocaleString('en-US')}
                    </span>
                    <span className="w-12 text-right type-caption text-ink-secondary">
                      {item.percentage.toFixed(1)}%
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </DashboardCard>
  );
}
