'use client';

import {useId, useState, type KeyboardEvent} from 'react';
import {AlertCircle, Tag, X} from 'lucide-react';
import {INTERVIEW_TAGS_MAX_COUNT} from '@/data/adminInterviewQuestions';

interface AdminInterviewTagInputProps {
  id?: string;
  tags: string[];
  onChange: (nextTags: string[]) => void;
  error?: string;
}

export function AdminInterviewTagInput({
  id,
  tags,
  onChange,
  error,
}: AdminInterviewTagInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const [draftTag, setDraftTag] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const displayedError = error ?? localError;
  const isAtLimit = tags.length >= INTERVIEW_TAGS_MAX_COUNT;

  function addTagFromInput() {
    const trimmed = draftTag.trim();
    if (!trimmed) {
      setLocalError(null);
      return;
    }

    if (tags.length >= INTERVIEW_TAGS_MAX_COUNT) {
      setLocalError(
        `You can add up to ${INTERVIEW_TAGS_MAX_COUNT} tags maximum.`,
      );
      return;
    }

    const normalized = trimmed.toLowerCase();
    const isDuplicate = tags.some(
      (existing) => existing.toLowerCase() === normalized,
    );
    if (isDuplicate) {
      setLocalError(`"${trimmed}" is already added.`);
      return;
    }

    onChange([...tags, trimmed]);
    setDraftTag('');
    setLocalError(null);
  }

  function handleRemoveTag(targetTag: string) {
    onChange(tags.filter((item) => item !== targetTag));
    setLocalError(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      addTagFromInput();
      return;
    }

    if (event.key === 'Backspace' && draftTag.length === 0 && tags.length > 0) {
      event.preventDefault();
      onChange(tags.slice(0, -1));
      setLocalError(null);
    }
  }

  return (
    <div className="flex flex-col">
      <label
        htmlFor={inputId}
        className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
      >
        <span>Key Concepts / Tags</span>
      </label>

      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-muted"
        >
          <Tag className="h-4 w-4" strokeWidth={1.75} />
        </span>

        <input
          id={inputId}
          type="text"
          value={draftTag}
          disabled={isAtLimit}
          onChange={(event) => {
            setDraftTag(event.target.value);
            if (localError) setLocalError(null);
          }}
          onKeyDown={handleKeyDown}
          aria-invalid={displayedError ? 'true' : undefined}
          aria-describedby={displayedError ? `${helperId} ${errorId}` : helperId}
          placeholder={
            isAtLimit
              ? `Maximum ${INTERVIEW_TAGS_MAX_COUNT} tags reached`
              : 'Add tags (e.g. React, Virtual DOM, Performance)...'
          }
          className={[
            'min-h-control w-full rounded-control border bg-surface pr-3.5 pl-9 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-60',
            displayedError
              ? 'border-error focus-visible:ring-error'
              : 'border-border hover:border-brand/50',
          ].join(' ')}
        />
      </div>

      <div className="mt-hint-gap flex items-center justify-between gap-2">
        <p id={helperId} className="type-caption text-ink-muted">
          Press Enter to add a tag
        </p>
        <span className="shrink-0 font-mono type-caption tabular-nums text-ink-muted">
          {tags.length} / {INTERVIEW_TAGS_MAX_COUNT}
        </span>
      </div>

      {displayedError && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-center gap-1 type-caption text-error-text"
        >
          <AlertCircle
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{displayedError}</span>
        </p>
      )}

      {tags.length > 0 && (
        <ul
          aria-label="Added key concept tags"
          className="mt-2.5 flex flex-wrap items-center gap-2"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft/75 py-1 pr-1.5 pl-2.5 type-caption font-semibold text-brand"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                aria-label={`Remove tag ${tag}`}
                className="inline-flex h-4 w-4 items-center justify-center rounded-pill text-brand/80 transition-colors hover:bg-brand/15 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                <X className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
