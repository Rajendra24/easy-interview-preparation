'use client';

import {Clock} from 'lucide-react';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface SessionTimerProps {
  remainingSeconds: number;
  isCompleted?: boolean;
}

export function SessionTimer({
  remainingSeconds,
  isCompleted = false,
}: SessionTimerProps) {
  const isExpired = remainingSeconds <= 0 && !isCompleted;
  const isCritical = !isCompleted && remainingSeconds > 0 && remainingSeconds <= 60;
  const isWarning =
    !isCompleted && !isCritical && remainingSeconds > 0 && remainingSeconds <= 180;

  const toneClasses = isExpired || isCritical
    ? 'border-error/40 bg-error-bg text-error-text'
    : isWarning
      ? 'border-warning/40 bg-warning-bg text-warning-text'
      : 'border-border bg-surface text-ink';

  const iconTone = isExpired || isCritical
    ? 'text-error-text'
    : isWarning
      ? 'text-warning-text'
      : 'text-brand';

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Remaining session time ${formatTimerSeconds(remainingSeconds)}`}
      className={`flex items-center justify-center gap-2.5 rounded-card border px-card-desktop py-3.5 shadow-card lg:w-80 lg:shrink-0 transition-colors duration-200 ${toneClasses}`}
    >
      <Clock
        className={`h-icon-md w-icon-md shrink-0 ${iconTone}`}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span className="font-mono type-h3 font-bold tabular-nums whitespace-nowrap">
        {isExpired ? '00:00' : formatTimerSeconds(remainingSeconds)}
      </span>
    </div>
  );
}
