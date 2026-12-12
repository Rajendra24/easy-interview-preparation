'use client';

import {useState} from 'react';
import {Check, Code2, Copy, Info, Play} from 'lucide-react';
import {CodeSnippetBox} from '@/components/practice/test/CodeSnippetBox';
import type {RevisionCodeExample} from '@/types/revision';

interface CodeExampleProps {
  example: RevisionCodeExample;
  heading?: string;
  inShortText?: string;
  showExplanation?: boolean;
}

export function CodeExample({
  example,
  heading,
  inShortText,
  showExplanation = false,
}: CodeExampleProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <section
      aria-label={heading ?? example.title}
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Code Column */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <Code2
                className="h-icon-sm w-icon-sm shrink-0 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h3 className="truncate type-h4 text-ink">
                {heading ?? example.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-success"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <span className="text-success-text">Copied</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-brand"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <CodeSnippetBox code={example.code} language={example.language} />
        </div>

        {/* Output Column */}
        <div className="flex flex-col gap-3 rounded-card-compact border border-border bg-subtle/40 p-4 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Play
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h4 className="type-h4 text-ink">Output</h4>
          </div>

          <pre className="overflow-x-auto rounded-control border border-border bg-surface px-3.5 py-3 font-mono type-code text-ink">
            <code>{example.output}</code>
          </pre>

          {showExplanation && (
            <p className="type-small text-ink-secondary">{example.explanation}</p>
          )}
        </div>
      </div>

      {/* Optional In Short Callout */}
      {inShortText && (
        <div className="flex flex-col gap-2.5 rounded-card-compact border border-brand/20 bg-brand-soft/60 p-3.5 sm:flex-row sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-control bg-surface px-3 py-1.5 type-small font-bold text-brand border border-brand/20">
            <Info className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>In Short</span>
          </span>
          <p className="type-small text-ink">{inShortText}</p>
        </div>
      )}
    </section>
  );
}
