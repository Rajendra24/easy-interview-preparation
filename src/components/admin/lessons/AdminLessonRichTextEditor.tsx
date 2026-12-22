'use client';

import {useId, useRef, useState} from 'react';
import {
  AlertCircle,
  Bold,
  Code,
  Italic,
  Link2,
  List,
  ListOrdered,
  Maximize2,
  Minimize2,
  Underline,
  X,
} from 'lucide-react';
import {isValidHttpUrl} from '@/data/adminLessons';

interface AdminLessonRichTextEditorProps {
  label: string;
  optionalTag?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  name?: string;
}

const BLOCK_FORMAT_OPTIONS = [
  {value: 'paragraph', label: 'Paragraph'},
  {value: 'h2', label: 'Heading 2'},
  {value: 'h3', label: 'Heading 3'},
  {value: 'quote', label: 'Quote'},
] as const;

export function AdminLessonRichTextEditor({
  label,
  optionalTag,
  required = false,
  value,
  onChange,
  placeholder = 'Add key notes, summary or transcript for this lesson...',
  error,
  name,
}: AdminLessonRichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [blockFormat, setBlockFormat] = useState<string>('paragraph');
  const [expanded, setExpanded] = useState(false);
  const [showLinkPopover, setShowLinkPopover] = useState(false);
  const [linkLabel, setLinkLabel] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  const editorId = useId();
  const errorId = `${editorId}-error`;
  const linkUrlId = `${editorId}-link-url`;
  const linkLabelId = `${editorId}-link-label`;

  function applySelectionTransform(
    transform: (selected: string) => {
      replacement: string;
      selectStartOffset: number;
      selectEndOffset: number;
    },
  ) {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end);
    const {replacement, selectStartOffset, selectEndOffset} =
      transform(selected);

    const nextValue = value.slice(0, start) + replacement + value.slice(end);
    onChange(nextValue);

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(
        start + selectStartOffset,
        start + selectEndOffset,
      );
    });
  }

  function wrapInline(prefix: string, suffix: string, fallbackText: string) {
    applySelectionTransform((selected) => {
      const content = selected || fallbackText;
      return {
        replacement: `${prefix}${content}${suffix}`,
        selectStartOffset: prefix.length,
        selectEndOffset: prefix.length + content.length,
      };
    });
  }

  function applyLinePrefix(prefix: string, fallbackText: string) {
    applySelectionTransform((selected) => {
      if (!selected) {
        const prefixWithNewline =
          value.length > 0 && !value.endsWith('\n') ? `\n${prefix}` : prefix;
        return {
          replacement: `${prefixWithNewline}${fallbackText}`,
          selectStartOffset: prefixWithNewline.length,
          selectEndOffset: prefixWithNewline.length + fallbackText.length,
        };
      }

      const lines = selected.split('\n');
      const transformed = lines
        .map((line, index) => {
          const itemPrefix =
            prefix === '1. ' ? `${index + 1}. ` : prefix;
          const cleaned = line.replace(/^(#{1,3}\s+|>\s+|-\s+|\d+\.\s+)/, '');
          return `${itemPrefix}${cleaned}`;
        })
        .join('\n');

      return {
        replacement: transformed,
        selectStartOffset: 0,
        selectEndOffset: transformed.length,
      };
    });
  }

  function handleBlockFormatChange(nextFormat: string) {
    setBlockFormat(nextFormat);
    if (nextFormat === 'h2') {
      applyLinePrefix('## ', 'Section heading');
    } else if (nextFormat === 'h3') {
      applyLinePrefix('### ', 'Subheading');
    } else if (nextFormat === 'quote') {
      applyLinePrefix('> ', 'Key takeaway');
    } else {
      applySelectionTransform((selected) => {
        if (!selected) {
          return {replacement: '', selectStartOffset: 0, selectEndOffset: 0};
        }
        const cleaned = selected
          .split('\n')
          .map((line) => line.replace(/^(#{1,3}\s+|>\s+)/, ''))
          .join('\n');
        return {
          replacement: cleaned,
          selectStartOffset: 0,
          selectEndOffset: cleaned.length,
        };
      });
    }
  }

  function handleInsertLink() {
    const trimmedUrl = linkUrl.trim();
    if (!isValidHttpUrl(trimmedUrl)) {
      setLinkError('Please enter a valid http:// or https:// URL.');
      return;
    }

    const displayLabel = linkLabel.trim() || trimmedUrl;
    const markdownLink = `[${displayLabel}](${trimmedUrl})`;
    applySelectionTransform(() => ({
      replacement: markdownLink,
      selectStartOffset: 1,
      selectEndOffset: 1 + displayLabel.length,
    }));

    setLinkLabel('');
    setLinkUrl('');
    setLinkError(null);
    setShowLinkPopover(false);
  }

  return (
    <div className="flex flex-col">
      <label
        htmlFor={editorId}
        className="mb-label-gap inline-flex items-center gap-1.5 type-small font-semibold text-ink"
      >
        <span>{label}</span>
        {required && (
          <span className="text-error" aria-hidden="true">
            *
          </span>
        )}
        {optionalTag && (
          <span className="font-normal text-ink-muted">{optionalTag}</span>
        )}
      </label>

      <div
        className={[
          'overflow-hidden rounded-control border bg-surface transition-colors duration-200 ease-out',
          error
            ? 'border-error'
            : 'border-border focus-within:border-brand focus-within:ring-2 focus-within:ring-focus',
        ].join(' ')}
      >
        {/* Functional Formatting Toolbar */}
        <div
          role="toolbar"
          aria-label={`${label} formatting toolbar`}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-canvas/70 px-2.5 py-2 dark:bg-subtle/35"
        >
          <div className="flex flex-wrap items-center gap-1">
            <select
              aria-label="Text block format"
              value={blockFormat}
              onChange={(event) => handleBlockFormatChange(event.target.value)}
              className="h-8 rounded-sm border border-border bg-surface px-2 type-caption font-medium text-ink transition-colors hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              {BLOCK_FORMAT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px bg-border"
            />

            <button
              type="button"
              onClick={() => wrapInline('**', '**', 'bold text')}
              aria-label="Bold"
              title="Bold (**text**)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Bold className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => wrapInline('*', '*', 'italic text')}
              aria-label="Italic"
              title="Italic (*text*)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Italic className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => wrapInline('__', '__', 'underlined text')}
              aria-label="Underline"
              title="Underline (__text__)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Underline className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => wrapInline('`', '`', 'code')}
              aria-label="Inline code"
              title="Inline code (`code`)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Code className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px bg-border"
            />

            <button
              type="button"
              onClick={() => applyLinePrefix('- ', 'List item')}
              aria-label="Bullet list"
              title="Bullet list"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <List className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => applyLinePrefix('1. ', 'List item')}
              aria-label="Numbered list"
              title="Numbered list"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <ListOrdered
                className="h-4 w-4"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setLinkError(null);
                setShowLinkPopover((prev) => !prev);
              }}
              aria-expanded={showLinkPopover}
              aria-label="Insert link"
              title="Insert link"
              className={[
                'inline-flex h-8 w-8 items-center justify-center rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                showLinkPopover
                  ? 'bg-brand-soft text-brand'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Link2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse editor' : 'Expand editor'}
            title={expanded ? 'Collapse editor' : 'Expand editor'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            {expanded ? (
              <Minimize2
                className="h-4 w-4"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            ) : (
              <Maximize2
                className="h-4 w-4"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        {/* Safe Inline Link Insertion Panel */}
        {showLinkPopover && (
          <div className="border-b border-border bg-brand-soft/40 px-3 py-2.5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor={linkLabelId} className="sr-only">
                Link text
              </label>
              <input
                id={linkLabelId}
                type="text"
                value={linkLabel}
                onChange={(event) => setLinkLabel(event.target.value)}
                placeholder="Link text (optional)"
                className="h-9 flex-1 rounded-control border border-border bg-surface px-3 type-caption text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              />

              <label htmlFor={linkUrlId} className="sr-only">
                Link URL
              </label>
              <input
                id={linkUrlId}
                type="url"
                value={linkUrl}
                onChange={(event) => {
                  setLinkUrl(event.target.value);
                  if (linkError) setLinkError(null);
                }}
                placeholder="https://example.com/resource"
                className="h-9 flex-1 rounded-control border border-border bg-surface px-3 type-caption text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              />

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleInsertLink}
                  className="h-9 rounded-control bg-brand px-3 type-caption font-semibold text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  Insert
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLinkPopover(false);
                    setLinkError(null);
                  }}
                  aria-label="Cancel link insertion"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            {linkError && (
              <p className="mt-1.5 type-caption text-error-text">{linkError}</p>
            )}
          </div>
        )}

        {/* Safe Structured Text Editing Surface */}
        <textarea
          ref={textareaRef}
          id={editorId}
          name={name}
          rows={expanded ? 12 : 5}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          className="w-full resize-y bg-surface px-3.5 py-3 type-small text-ink placeholder:text-ink-muted focus:outline-none"
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
        >
          <AlertCircle
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
