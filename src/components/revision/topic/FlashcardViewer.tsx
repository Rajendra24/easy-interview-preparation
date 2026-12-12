'use client';

import {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ProgressBar} from '@/components/ui/ProgressBar';
import type {RevisionFlashcard} from '@/types/revision';

interface FlashcardViewerProps {
  flashcards: RevisionFlashcard[];
  masteredIds: string[];
  onToggleMastered: (cardId: string) => void;
}

export function FlashcardViewer({
  flashcards,
  masteredIds,
  onToggleMastered,
}: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  if (flashcards.length === 0) {
    return (
      <section className="rounded-card border border-border bg-surface p-card-desktop text-center shadow-card">
        <p className="type-small text-ink-secondary">
          No flashcards available for this topic yet.
        </p>
      </section>
    );
  }

  const safeIndex = Math.max(0, Math.min(currentIndex, flashcards.length - 1));
  const card = flashcards[safeIndex];
  const isMastered = masteredIds.includes(card.id);
  const progressPercent = Math.round(((safeIndex + 1) / flashcards.length) * 100);

  function goToIndex(nextIndex: number) {
    setCurrentIndex(Math.max(0, Math.min(nextIndex, flashcards.length - 1)));
    setFlipped(false);
    setShowHint(false);
  }

  return (
    <section
      aria-label="Quick recall flashcards"
      className="flex flex-col gap-5 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Top Progress Row */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="type-small font-semibold text-ink">
            Flashcard {safeIndex + 1} of {flashcards.length}
          </span>
          <span className="font-mono type-caption font-semibold text-success-text tabular-nums">
            {masteredIds.length} / {flashcards.length} recalled
          </span>
        </div>
        <ProgressBar value={progressPercent} tone="brand" showValue={false} />
      </div>

      {/* Interactive Card Surface */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        onClick={() => setFlipped((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        className={[
          'flex min-h-56 flex-col justify-between gap-4 rounded-card border p-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
          flipped
            ? 'border-success/35 bg-success-bg/40'
            : 'border-brand/25 bg-brand-soft/40 hover:border-brand/50',
        ].join(' ')}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={[
              'rounded-control px-2.5 py-1 type-caption font-semibold',
              flipped
                ? 'bg-success-bg text-success-text'
                : 'bg-surface text-brand border border-brand/20',
            ].join(' ')}
          >
            {flipped ? 'Answer' : 'Question Prompt'}
          </span>

          {isMastered && (
            <span className="inline-flex items-center gap-1 type-caption font-semibold text-success-text">
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Got It</span>
            </span>
          )}
        </div>

        <p className="type-h3 text-ink">
          {flipped ? card.back : card.front}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <span className="type-caption text-ink-muted">
            Click card or press Flip Answer to toggle
          </span>

          {!flipped && card.hint && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setShowHint((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 type-caption font-semibold text-brand hover:underline cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
            </button>
          )}
        </div>

        {!flipped && showHint && card.hint && (
          <p className="rounded-control border border-border bg-surface px-3 py-2 type-caption text-ink-secondary">
            Hint: {card.hint}
          </p>
        )}
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setFlipped((prev) => !prev)}
            leftIcon={<Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            {flipped ? 'Show Question' : 'Flip Answer'}
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => onToggleMastered(card.id)}
            leftIcon={
              <CheckCircle2
                className={`h-4 w-4 ${isMastered ? 'text-success' : 'text-ink-muted'}`}
                strokeWidth={2}
                aria-hidden="true"
              />
            }
          >
            {isMastered ? 'Marked Recalled' : 'Mark Got It'}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            disabled={safeIndex === 0}
            onClick={() => goToIndex(safeIndex - 1)}
            leftIcon={<ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            Prev
          </Button>
          {safeIndex < flashcards.length - 1 ? (
            <Button
              variant="secondary"
              size="md"
              onClick={() => goToIndex(safeIndex + 1)}
              rightIcon={<ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="md"
              onClick={() => goToIndex(0)}
              leftIcon={<RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            >
              Restart
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
