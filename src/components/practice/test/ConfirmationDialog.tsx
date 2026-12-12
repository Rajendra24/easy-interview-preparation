'use client';

import {useEffect} from 'react';
import {AlertTriangle, CheckCircle2, Clock, X} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  description: string;
  answeredCount: number;
  totalQuestions: number;
  remainingSeconds: number;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmationDialog({
  open,
  title,
  description,
  answeredCount,
  totalQuestions,
  remainingSeconds,
  confirmLabel = 'Submit Test',
  cancelLabel = 'Continue Test',
  onConfirm,
  onCancel,
}: ConfirmationDialogProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) {
    return null;
  }

  const unansweredCount = Math.max(0, totalQuestions - answeredCount);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Dialog Surface */}
      <div className="relative z-10 w-full max-w-lg rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-desktop">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
            >
              <CheckCircle2 className="h-icon-md w-icon-md" strokeWidth={2} />
            </span>
            <div>
              <h2 id="confirm-dialog-title" className="type-h3 text-ink">
                {title}
              </h2>
              <p className="mt-0.5 type-small text-ink-secondary">
                {description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Attempt Summary Metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-card-compact border border-success/25 bg-success-bg p-3 text-center">
            <p className="font-mono type-h3 font-bold text-success-text tabular-nums">
              {answeredCount}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Answered</p>
          </div>
          <div className="rounded-card-compact border border-warning/25 bg-warning-bg p-3 text-center">
            <p className="font-mono type-h3 font-bold text-warning-text tabular-nums">
              {unansweredCount}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Unanswered</p>
          </div>
          <div className="rounded-card-compact border border-border bg-canvas p-3 text-center">
            <p className="inline-flex items-center justify-center gap-1 font-mono type-h3 font-bold text-ink tabular-nums">
              <Clock className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>{formatTimerSeconds(remainingSeconds)}</span>
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Time Left</p>
          </div>
        </div>

        {unansweredCount > 0 && (
          <div className="mt-4 flex items-start gap-2.5 rounded-card-compact border border-warning/30 bg-warning-bg p-3.5 type-small text-warning-text">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <p>
              You still have <span className="font-semibold">{unansweredCount}</span>{' '}
              unanswered {unansweredCount === 1 ? 'question' : 'questions'}. Unanswered questions will be marked as skipped.
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
