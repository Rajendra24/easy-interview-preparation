'use client';

import {useState} from 'react';
import {TrendingUp} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {PerformanceTrendSeries, TrendRangeId} from '@/types/progress';

interface PerformanceTrendCardProps {
  seriesList: PerformanceTrendSeries[];
  practiceHref?: string;
}

const Y_TICKS = [100, 80, 60, 40, 20, 0];

export function PerformanceTrendCard({
  seriesList,
  practiceHref = '/practice',
}: PerformanceTrendCardProps) {
  const [selectedRange, setSelectedRange] = useState<TrendRangeId>(
    seriesList[0]?.id ?? '5-weeks',
  );
  const [activePointIndex, setActivePointIndex] = useState<number>(
    Math.max(0, (seriesList[0]?.points.length ?? 1) - 1),
  );

  const activeSeries =
    seriesList.find((series) => series.id === selectedRange) ?? seriesList[0];

  if (!activeSeries || activeSeries.points.length === 0) {
    return (
      <DashboardCard
        title="Performance Trend"
        icon={<TrendingUp className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      >
        <EmptyStateCard
          icon={<TrendingUp className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No performance trend data yet"
          description="Complete a Practice Test to see your performance."
          actionLabel="Start a Practice Test"
          actionHref={practiceHref}
        />
      </DashboardCard>
    );
  }

  const points = activeSeries.points;
  const safeIndex = Math.min(activePointIndex, points.length - 1);
  const selectedPoint = points[safeIndex];

  // SVG coordinate system (responsive viewBox, zero hardcoded colors)
  const chartWidth = 420;
  const chartHeight = 200;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 16;
  const padBottom = 30;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;

  const coords = points.map((point, index) => {
    const x =
      points.length > 1
        ? padLeft + (index / (points.length - 1)) * plotWidth
        : padLeft + plotWidth / 2;
    const y = padTop + ((100 - point.score) / 100) * plotHeight;
    return {...point, x, y};
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const baselineY = padTop + plotHeight;
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`
      : '';

  return (
    <DashboardCard
      title="Performance Trend"
      icon={<TrendingUp className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      headerAction={
        <div className="flex items-center">
          <label htmlFor="performance-trend-range" className="sr-only">
            Select performance trend time range
          </label>
          <select
            id="performance-trend-range"
            value={selectedRange}
            onChange={(event) => {
              const nextId = event.target.value as TrendRangeId;
              setSelectedRange(nextId);
              const nextSeries = seriesList.find((s) => s.id === nextId);
              if (nextSeries) {
                setActivePointIndex(Math.max(0, nextSeries.points.length - 1));
              }
            }}
            className="min-h-control rounded-control border border-border bg-canvas px-3 type-caption font-semibold text-ink transition-colors duration-200 ease-out hover:border-brand/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {seriesList.map((series) => (
              <option key={series.id} value={series.id}>
                {series.label}
              </option>
            ))}
          </select>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        {/* Selected Point Readout */}
        {selectedPoint && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-border bg-canvas/60 px-3 py-2">
            <span className="type-caption font-medium text-ink-secondary">
              {selectedPoint.label} · {selectedPoint.testsCount} tests
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-brand">
              {selectedPoint.score}% Avg Score
            </span>
          </div>
        )}

        {/* Responsive Semantic SVG Line Chart */}
        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            role="img"
            aria-label={`Performance trend chart for ${activeSeries.label}`}
            className="h-auto w-full"
          >
            <defs>
              <linearGradient id="progressTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--action-primary)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--action-primary)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines & Y Labels */}
            {Y_TICKS.map((tick) => {
              const y = padTop + ((100 - tick) / 100) * plotHeight;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={chartWidth - padRight}
                    y2={y}
                    stroke="var(--border-default)"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--text-muted)"
                    fontSize="11"
                    className="font-mono tabular-nums"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {/* Area Fill */}
            {areaPath && <path d={areaPath} fill="url(#progressTrendFill)" />}

            {/* Trend Line */}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="var(--action-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive Data Points & X Labels */}
            {coords.map((pt, index) => {
              const isSelected = index === safeIndex;
              return (
                <g key={pt.label}>
                  <text
                    x={pt.x}
                    y={chartHeight - 8}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--text-primary)' : 'var(--text-muted)'}
                    fontSize="11"
                    fontWeight={isSelected ? '600' : '400'}
                  >
                    {pt.label}
                  </text>

                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6 : 4.5}
                    fill="var(--bg-surface)"
                    stroke="var(--action-primary)"
                    strokeWidth={isSelected ? 3 : 2.25}
                    role="button"
                    tabIndex={0}
                    aria-label={`${pt.label}: ${pt.score}% across ${pt.testsCount} tests`}
                    onClick={() => setActivePointIndex(index)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setActivePointIndex(index);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </DashboardCard>
  );
}
