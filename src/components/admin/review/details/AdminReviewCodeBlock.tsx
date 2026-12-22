'use client';

import {useState} from 'react';
import {Check, Copy} from 'lucide-react';

interface AdminReviewCodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  expectedOutput?: string;
}

export function AdminReviewCodeBlock({
  code,
  language,
  title,
  expectedOutput,
}: AdminReviewCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="overflow-hidden rounded-card-compact border border-border bg-canvas/85 dark:bg-code-bg">
        {/* Top Bar with Optional Title / Language & Copy Button */}
        <div className="flex items-center justify-between gap-2 border-b border-border bg-surface/75 px-3.5 py-2 dark:bg-surface/40">
          <div className="flex min-w-0 items-center gap-2">
            {title && (
              <span className="truncate type-caption font-semibold text-ink">
                {title}
              </span>
            )}
            {language && (
              <span className="rounded-control border border-border bg-canvas px-2 py-0.5 font-mono type-caption font-medium text-ink-secondary">
                {language}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-label={copied ? 'Code copied to clipboard' : 'Copy code snippet'}
            className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-2.5 py-1 type-caption font-semibold text-ink-secondary transition-colors duration-150 ease-out hover:border-brand/45 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            {copied ? (
              <>
                <Check
                  className="h-3.5 w-3.5 shrink-0 text-success"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span className="text-success-text">Copied</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Read-only Numbered Monospace Code */}
        <pre className="overflow-x-auto px-4 py-3.5 font-mono type-code text-ink dark:text-code-ink">
          <code>
            {lines.map((line, index) => (
              <span key={index} className="flex gap-4 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 select-none text-right text-ink-muted tabular-nums"
                >
                  {index + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>

      {expectedOutput && (
        <div className="rounded-card-compact border border-success/25 bg-success-bg p-3">
          <p className="type-caption font-semibold text-success-text">
            Expected Output
          </p>
          <pre className="mt-1.5 overflow-x-auto rounded-control border border-success/20 bg-surface px-3 py-2 font-mono type-code text-ink">
            <code>{expectedOutput}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
