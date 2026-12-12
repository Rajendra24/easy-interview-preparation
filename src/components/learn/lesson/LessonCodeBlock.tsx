'use client';

import {useState, type KeyboardEvent} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Lightbulb,
  Pencil,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import {runJavaScriptInSandbox} from '@/lib/codeRunner';
import type {CodeRunResult} from '@/types/codeRunner';
import type {LearningLanguage} from '@/types/learn';
import type {LessonCodeExample} from '@/types/lesson';

interface LessonCodeBlockProps {
  example: LessonCodeExample;
  language?: LearningLanguage;
}

/**
 * Reusable interactive code example card with Copy button, in-browser Run / Edit sandbox,
 * Output panel, and Explanation box.
 */
export function LessonCodeBlock({
  example,
  language = 'english',
}: LessonCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editableCode, setEditableCode] = useState(example.code);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<CodeRunResult | null>(null);

  const isJavaScript =
    example.language.toLowerCase().includes('javascript') ||
    example.language.toLowerCase() === 'js';

  const isModified = editableCode !== example.code;
  const codeLines = editableCode.split('\n');
  const explanationText =
    language === 'hinglish' && example.hinglishExplanation
      ? example.hinglishExplanation
      : example.explanation;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(editableCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleRunCode() {
    if (!isJavaScript || isRunning) return;
    setIsRunning(true);
    try {
      const result = await runJavaScriptInSandbox(editableCode);
      setRunResult(result);
    } finally {
      setIsRunning(false);
    }
  }

  function handleReset() {
    setEditableCode(example.code);
    setRunResult(null);
  }

  function handleEditorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      void handleRunCode();
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${editableCode.slice(0, start)}  ${editableCode.slice(end)}`;
      setEditableCode(updated);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  }

  const liveOutputText = runResult
    ? runResult.consoleOutput.map((entry) => entry.text).join('\n').trim()
    : '';
  const matchesExpected =
    runResult !== null &&
    runResult.status === 'executed' &&
    liveOutputText.length > 0 &&
    liveOutputText === example.output.trim();

  return (
    <div className="flex flex-col gap-3.5">
      {/* Code Card */}
      <div className="overflow-hidden rounded-card-compact border border-border bg-surface">
        {/* Soft Tinted Header */}
        <div className="flex items-center gap-2 border-b border-border bg-brand-soft/70 px-4 py-2.5">
          <Code2
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h4 className="type-small font-semibold text-ink">{example.title}</h4>
        </div>

        {/* Dark Code Surface */}
        <div className="bg-code-bg text-code-ink">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/20 px-4 py-2">
            <span className="font-mono type-caption text-code-muted">
              {example.language}
              {isModified ? ' · edited' : ''}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {isJavaScript && isModified && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-control border border-border/30 bg-surface/10 px-2.5 py-1 type-caption font-medium text-code-ink hover:bg-surface/20 transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}

              {isJavaScript && (
                <button
                  type="button"
                  onClick={() => setIsEditing((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-control border border-border/30 bg-surface/10 px-2.5 py-1 type-caption font-medium text-code-ink hover:bg-surface/20 transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <Pencil className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span>{isEditing ? 'View Code' : 'Try & Edit'}</span>
                </button>
              )}

              {isJavaScript && (
                <button
                  type="button"
                  disabled={isRunning}
                  onClick={() => void handleRunCode()}
                  className="inline-flex items-center gap-1 rounded-control bg-brand px-2.5 py-1 type-caption font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 ease-out cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.85} aria-hidden="true" />
                  <span>{isRunning ? 'Running...' : 'Run'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? 'Code copied' : 'Copy code snippet'}
                className="inline-flex items-center gap-1.5 rounded-control border border-border/30 bg-surface/10 px-2.5 py-1 type-caption font-medium text-code-ink hover:bg-surface/20 transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {isEditing ? (
            <textarea
              rows={Math.max(5, Math.min(14, codeLines.length + 1))}
              value={editableCode}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              onKeyDown={handleEditorKeyDown}
              onChange={(event) => setEditableCode(event.target.value)}
              aria-label={`Editable JavaScript code for ${example.title}`}
              className="block w-full resize-y bg-code-bg px-4 py-3.5 type-code text-code-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
            />
          ) : (
            <pre className="overflow-x-auto px-4 py-3.5 type-code">
              <code>
                {codeLines.map((line, index) => (
                  <span key={index} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="w-5 shrink-0 select-none text-right text-code-muted/70 tabular-nums"
                    >
                      {index + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          )}
        </div>
      </div>

      {/* Live Browser Execution Output (shown after clicking Run) */}
      {runResult && (
        <div
          aria-live="polite"
          className={[
            'rounded-card-compact border p-3.5 sm:p-4',
            runResult.status === 'error' || runResult.status === 'timeout'
              ? 'border-error/30 bg-error-bg'
              : 'border-brand/30 bg-brand-soft/60',
          ].join(' ')}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Terminal
                className={[
                  'h-4 w-4 shrink-0',
                  runResult.status === 'error' || runResult.status === 'timeout'
                    ? 'text-error-text'
                    : 'text-brand',
                ].join(' ')}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="type-small font-semibold text-ink">
                Live Browser Output
              </span>
              {matchesExpected && (
                <span className="inline-flex items-center gap-1 rounded-control bg-success-bg px-2 py-0.5 type-caption font-semibold text-success-text">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Matches Expected</span>
                </span>
              )}
            </div>
            <span className="font-mono type-caption text-ink-muted tabular-nums">
              {runResult.durationMs} ms
            </span>
          </div>

          {runResult.errorMessage ? (
            <div
              role="alert"
              className="mt-2 flex items-start gap-2 rounded-control border border-error/30 bg-surface px-3.5 py-2.5 type-code text-error-text"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-error"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="break-words">{runResult.errorMessage}</span>
            </div>
          ) : (
            <pre className="mt-2 overflow-x-auto rounded-control border border-border bg-code-bg px-3.5 py-2.5 type-code text-code-ink">
              <code>
                {liveOutputText.length > 0
                  ? liveOutputText
                  : '(No console.log output)'}
              </code>
            </pre>
          )}
        </div>
      )}

      {/* Expected Output Box */}
      <div className="rounded-card-compact border border-success/25 bg-success-bg p-3.5 sm:p-4">
        <div className="flex items-center gap-2 text-success-text">
          <Play className="h-4 w-4 shrink-0 fill-current" strokeWidth={1.85} aria-hidden="true" />
          <span className="type-small font-semibold">Expected Output</span>
        </div>
        <pre className="mt-2 overflow-x-auto rounded-control border border-success/20 bg-surface px-3.5 py-2.5 type-code text-ink">
          <code>{example.output}</code>
        </pre>
      </div>

      {/* Explanation Box */}
      <div className="rounded-card-compact border border-warning/25 bg-warning-bg p-3.5 sm:p-4">
        <div className="flex items-center gap-2 text-warning-text">
          <Lightbulb className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="type-small font-semibold text-ink">Explanation</span>
        </div>
        <p className="mt-1.5 type-small text-ink-secondary">{explanationText}</p>
      </div>
    </div>
  );
}
