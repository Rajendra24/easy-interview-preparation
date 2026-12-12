'use client';

import {useEffect} from 'react';
import {Bookmark, CheckCircle2, Clock, Flag, X} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {formatTimerSeconds} from '@/lib/practiceScoring';

interface FinishSessionDialogProps {
  open: boolean;
  answeredCount: number;
  totalQuestions: number;
  confidentCount: number;
  revisionCount: number;
  remainingSeconds: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function FinishSessionDialog({
  open,
  answeredCount,
  totalQuestions,
  confidentCount,
  revisionCount,
  remainingSeconds,
  onConfirm,
  onCancel,
}: FinishSessionDialogProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="finish-session-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-desktop">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
            >
              <Flag className="h-icon-md w-icon-md" strokeWidth={2} />
            </span>
            <div>
              <h2 id="finish-session-title" className="type-h3 text-ink">
                Finish Interview Preparation?
              </h2>
              <p className="mt-0.5 type-small text-ink-secondary">
                Your answers, confidence ratings, and revision bookmarks will be saved for review.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close finish dialog"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Summary Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-card-compact border border-border bg-brand-soft/60 p-3 text-center">
            <p className="font-mono type-h4 font-bold text-ink tabular-nums">
              {answeredCount}/{totalQuestions}
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Answered</p>
          </div>

          <div className="rounded-card-compact border border-success/25 bg-success-bg p-3 text-center">
            <p className="inline-flex items-center justify-center gap-1 font-mono type-h4 font-bold text-success-text tabular-nums">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{confidentCount}</span>
            </p>
            <p className="mt-0.5 type-caption text-success-text">Confident</p>
          </div>

          <div className="rounded-card-compact border border-warning/30 bg-warning-bg p-3 text-center">
            <p className="inline-flex items-center justify-center gap-1 font-mono type-h4 font-bold text-warning-text tabular-nums">
              <Bookmark className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{revisionCount}</span>
            </p>
            <p className="mt-0.5 type-caption text-warning-text">For Revision</p>
          </div>

          <div className="rounded-card-compact border border-border bg-canvas p-3 text-center">
            <p className="inline-flex items-center justify-center gap-1 font-mono type-h4 font-bold text-ink tabular-nums">
              <Clock className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>{formatTimerSeconds(remainingSeconds)}</span>
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">Time Left</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onCancel}>
            Continue Practicing
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            Finish Preparation
          </Button>
        </div>
      </div>
    </div>
  );
}
