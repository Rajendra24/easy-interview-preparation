'use client';

import {Timer} from 'lucide-react';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface TestTimerProps {
  remainingSeconds: number;
}

export function TestTimer({remainingSeconds}: TestTimerProps) {
  const isCritical = remainingSeconds <= 60;
  const isWarning = !isCritical && remainingSeconds <= 180;

  const toneClasses = isCritical
    ? 'border-error/40 bg-error-bg text-error-text'
    : isWarning
      ? 'border-warning/40 bg-warning-bg text-warning-text'
      : 'border-brand/25 bg-brand-soft text-brand';

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Time remaining ${formatTimerSeconds(remainingSeconds)}`}
      className={`inline-flex min-h-control items-center gap-2 rounded-control border px-3.5 font-mono type-h4 font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-200 ${toneClasses}`}
    >
      <Timer className="h-icon-sm w-icon-sm shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{formatTimerSeconds(remainingSeconds)}</span>
    </div>
  );
}
