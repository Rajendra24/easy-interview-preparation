'use client';

import {Pencil} from 'lucide-react';

const MAX_ANSWER_LENGTH = 2000;

interface AnswerEditorProps {
  questionId: string;
  value: string;
  onChange: (nextText: string) => void;
  disabled?: boolean;
}

export function AnswerEditor({
  questionId,
  value,
  onChange,
  disabled = false,
}: AnswerEditorProps) {
  const charCount = value.length;

  return (
    <div className="flex flex-col gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-4">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={`interview-answer-${questionId}`}
          className="inline-flex items-center gap-2 type-small font-bold text-ink"
        >
          <Pencil
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Your Answer</span>
        </label>

        {charCount > 0 && (
          <span className="type-caption font-medium text-success-text">
            Saved automatically
          </span>
        )}
      </div>

      <textarea
        id={`interview-answer-${questionId}`}
        rows={6}
        maxLength={MAX_ANSWER_LENGTH}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Write your answer here..."
        className="w-full resize-y rounded-control border border-border bg-surface p-3.5 type-body text-ink placeholder:text-ink-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-75"
      />

      <div className="flex items-center justify-end">
        <span className="font-mono type-caption text-ink-muted tabular-nums">
          {charCount} / {MAX_ANSWER_LENGTH}
        </span>
      </div>
    </div>
  );
}
