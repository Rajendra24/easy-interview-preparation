'use client';

import type {ReactNode} from 'react';

interface PerformanceMetricCardProps {
  value: string;
  label: string;
  subLabel?: string;
  icon: ReactNode;
  tone: 'brand' | 'success' | 'warning' | 'info';
  valueTone?: 'default' | 'success' | 'warning';
}

const CARD_TONE_CLASSES: Record<PerformanceMetricCardProps['tone'], string> = {
  brand: 'border-brand/20 bg-brand-soft/60',
  success: 'border-success/25 bg-success-bg/60',
  warning: 'border-warning/25 bg-warning-soft',
  info: 'border-info/20 bg-info-bg/60',
};

const ICON_TONE_CLASSES: Record<PerformanceMetricCardProps['tone'], string> = {
  brand: 'border-brand/20 bg-surface text-brand',
  success: 'border-success/25 bg-surface text-success-text',
  warning: 'border-warning/30 bg-surface text-warning-text',
  info: 'border-info/25 bg-surface text-info-text',
};

const VALUE_TONE_CLASSES = {
  default: 'text-ink',
  success: 'text-success-text',
  warning: 'text-warning-text',
} as const;

export function PerformanceMetricCard({
  value,
  label,
  subLabel,
  icon,
  tone,
  valueTone = 'default',
}: PerformanceMetricCardProps) {
  return (
    <div
      className={`flex items-center gap-3.5 rounded-card-compact border p-4 shadow-card ${CARD_TONE_CLASSES[tone]}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border ${ICON_TONE_CLASSES[tone]}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p
          className={`font-mono type-h2 font-bold leading-tight tabular-nums ${VALUE_TONE_CLASSES[valueTone]}`}
        >
          {value}
        </p>
        <p className="mt-0.5 type-caption font-semibold text-ink truncate">
          {label}
        </p>
        {subLabel && (
          <p className="type-caption text-ink-secondary truncate">{subLabel}</p>
        )}
      </div>
    </div>
  );
}
