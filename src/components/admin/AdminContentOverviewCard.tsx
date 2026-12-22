'use client';

import {BarChart3} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {AdminCatalogDistributionItem} from '@/types/admin';

const BAR_FILL_VARS: Record<AdminCatalogDistributionItem['tone'], string> = {
  brand: 'var(--action-primary)',
  secondary: 'var(--progress-fill)',
  info: 'var(--status-info)',
  warning: 'var(--status-warning)',
  success: 'var(--status-success)',
};

const Y_AXIS_TICKS = [0, 200, 400, 600, 800, 1000] as const;

interface AdminContentOverviewCardProps {
  items: AdminCatalogDistributionItem[];
  onItemSelect?: (item: AdminCatalogDistributionItem) => void;
}

export function AdminContentOverviewCard({
  items,
  onItemSelect,
}: AdminContentOverviewCardProps) {
  const maxItemCount = Math.max(...items.map((item) => item.count), 1);
  const maxTick = Math.max(1000, Math.ceil(maxItemCount / 200) * 200);

  const chartWidth = 480;
  const chartHeight = 232;
  const padLeft = 48;
  const padRight = 16;
  const padTop = 24;
  const padBottom = 42;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;
  const slotWidth = plotWidth / Math.max(items.length, 1);
  const barWidth = Math.min(54, slotWidth * 0.62);

  return (
    <DashboardCard className="h-full">
      <div className="mb-4 flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex shrink-0 text-brand"
        >
          <BarChart3 className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <h2 className="type-h4 text-ink">Content Overview</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Content distribution across your catalog.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-label="Content distribution bar chart across Categories, Learning Paths, Subjects, Lessons, and Questions"
          className="h-auto w-full"
        >
          {/* Horizontal grid lines & Y-axis ticks */}
          {Y_AXIS_TICKS.map((tick) => {
            const ratio = tick / maxTick;
            const y = padTop + plotHeight - ratio * plotHeight;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  x2={chartWidth - padRight}
                  y1={y}
                  y2={y}
                  stroke="var(--border-default)"
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--text-muted)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  {tick.toLocaleString('en-US')}
                </text>
              </g>
            );
          })}

          {/* Vertical distribution bars */}
          {items.map((item, index) => {
            const ratio = item.count / maxTick;
            const rawBarHeight = ratio * plotHeight;
            const barHeight = item.count > 0 ? Math.max(4, rawBarHeight) : 0;
            const x = padLeft + index * slotWidth + (slotWidth - barWidth) / 2;
            const y = padTop + plotHeight - barHeight;
            const centerX = x + barWidth / 2;
            const labelLines = item.label.split(' ');

            return (
              <g
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`${item.label}: ${item.count.toLocaleString('en-US')}`}
                onClick={() => onItemSelect?.(item)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onItemSelect?.(item);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={4}
                  fill={BAR_FILL_VARS[item.tone]}
                />
                <text
                  x={centerX}
                  y={y - 7}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {item.count.toLocaleString('en-US')}
                </text>

                {labelLines.map((line, lineIndex) => (
                  <text
                    key={line}
                    x={centerX}
                    y={padTop + plotHeight + 16 + lineIndex * 13}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="var(--font-sans)"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </DashboardCard>
  );
}
