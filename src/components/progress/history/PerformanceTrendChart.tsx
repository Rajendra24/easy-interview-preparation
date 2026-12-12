'use client';

import {useEffect, useState} from 'react';
import {TrendingUp} from 'lucide-react';
import type {HistoryDateRangeId, HistoryTrendPoint} from '@/types/progress';
import {DateRangeFilter} from './DateRangeFilter';

interface PerformanceTrendChartProps {
  points: HistoryTrendPoint[];
  dateRange: HistoryDateRangeId;
  onDateRangeChange: (next: HistoryDateRangeId) => void;
}

const Y_TICKS = [100, 80, 60, 40, 20, 0];

export function PerformanceTrendChart({
  points,
  dateRange,
  onDateRangeChange,
}: PerformanceTrendChartProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(
    Math.max(0, points.length - 1),
  );

  useEffect(() => {
    setSelectedIndex(Math.max(0, points.length - 1));
  }, [points.length, dateRange]);

  const safeIndex = Math.max(0, Math.min(selectedIndex, Math.max(0, points.length - 1)));
  const activePoint = points[safeIndex] ?? null;

  const chartWidth = 640;
  const chartHeight = 230;
  const padLeft = 44;
  const padRight = 28;
  const padTop = 34;
  const padBottom = 32;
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
    coords.length > 1
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`
      : '';

  const activeCoord = coords[safeIndex] ?? null;

  return (
    <section
      aria-labelledby="history-performance-trend-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <TrendingUp
            className="h-icon-md w-icon-md shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2
            id="history-performance-trend-heading"
            className="type-h4 text-ink"
          >
            Performance Trend
          </h2>
        </div>

        <DateRangeFilter
          id="trend-date-range"
          label="Performance trend date range"
          value={dateRange}
          onChange={onDateRangeChange}
        />
      </div>

      {points.length === 0 ? (
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-6 text-center">
          <p className="type-small text-ink-secondary">
            No completed test scores found in the selected date range.
          </p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {activePoint && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-border bg-canvas/60 px-3.5 py-2">
              <span className="type-caption font-medium text-ink-secondary truncate">
                {activePoint.dateLabel} &middot; {activePoint.testTitle}
              </span>
              <span className="font-mono type-small font-bold text-brand tabular-nums">
                {activePoint.score}%
              </span>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              role="img"
              aria-label="Test score performance trend over time"
              className="h-auto w-full min-w-80"
            >
              <defs>
                <linearGradient id="historyTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--action-primary)" stopOpacity="0.24" />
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
              {areaPath && <path d={areaPath} fill="url(#historyTrendFill)" />}

              {/* Line Path */}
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

              {/* Active Point Score Callout Badge */}
              {activeCoord && (
                <g>
                  <rect
                    x={Math.max(padLeft, Math.min(activeCoord.x - 24, chartWidth - padRight - 48))}
                    y={Math.max(4, activeCoord.y - 30)}
                    width="48"
                    height="22"
                    rx="6"
                    fill="var(--action-primary)"
                  />
                  <text
                    x={Math.max(padLeft + 24, Math.min(activeCoord.x, chartWidth - padRight - 24))}
                    y={Math.max(19, activeCoord.y - 15)}
                    textAnchor="middle"
                    fill="var(--action-primary-foreground)"
                    fontSize="11"
                    fontWeight="700"
                    className="font-mono tabular-nums"
                  >
                    {activeCoord.score}%
                  </text>
                </g>
              )}

              {/* Interactive Data Points & X Labels */}
              {coords.map((pt, index) => {
                const isSelected = index === safeIndex;
                // Avoid X label overlap when many points exist
                const showXLabel =
                  coords.length <= 8 ||
                  index === 0 ||
                  index === coords.length - 1 ||
                  index % 2 === 0;

                return (
                  <g key={pt.id}>
                    {showXLabel && (
                      <text
                        x={pt.x}
                        y={chartHeight - 8}
                        textAnchor="middle"
                        fill={
                          isSelected
                            ? 'var(--text-primary)'
                            : 'var(--text-muted)'
                        }
                        fontSize="11"
                        fontWeight={isSelected ? '600' : '400'}
                      >
                        {pt.label}
                      </text>
                    )}

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6 : 4.5}
                      fill={
                        isSelected
                          ? 'var(--action-primary)'
                          : 'var(--bg-surface)'
                      }
                      stroke="var(--action-primary)"
                      strokeWidth={isSelected ? 3 : 2.25}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pt.dateLabel}: ${pt.score}% on ${pt.testTitle}`}
                      onClick={() => setSelectedIndex(index)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setSelectedIndex(index);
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
      )}
    </section>
  );
}
