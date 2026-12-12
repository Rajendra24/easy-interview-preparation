'use client';

import {useEffect, useState, type KeyboardEvent} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  FlaskConical,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import {runJavaScriptInSandbox} from '@/lib/codeRunner';
import type {CodeRunResult, CodeTestCase} from '@/types/codeRunner';

interface InteractiveCodeRunnerProps {
  editorId: string;
  label?: string;
  code: string;
  starterCode?: string;
  placeholder?: string;
  hint?: string;
  testCases?: CodeTestCase[];
  disabled?: boolean;
  onChange: (nextCode: string) => void;
  onRunComplete?: (result: CodeRunResult) => void;
}

export function InteractiveCodeRunner({
  editorId,
  label = 'JavaScript Code Editor',
  code,
  starterCode,
  placeholder = 'Write your JavaScript code here...',
  hint,
  testCases = [],
  disabled = false,
  onChange,
  onRunComplete,
}: InteractiveCodeRunnerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<CodeRunResult | null>(null);

  // Clear previous execution output whenever switching to a different question/challenge
  useEffect(() => {
    setResult(null);
    setIsRunning(false);
  }, [editorId]);

  const hasTests = testCases.length > 0;

  async function executeCode(withTests: boolean) {
    if (isRunning) return;
    setIsRunning(true);
    try {
      const activeTests = withTests ? testCases : [];
      const runResult = await runJavaScriptInSandbox(code, activeTests);
      setResult(runResult);
      if (withTests) {
        onRunComplete?.(runResult);
      }
    } finally {
      setIsRunning(false);
    }
  }

  function handleResetStarter() {
    if (starterCode === undefined || disabled) return;
    onChange(starterCode);
    setResult(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Support Ctrl+Enter / Cmd+Enter quick run
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      void executeCode(hasTests);
      return;
    }

    // Support 2-space indentation on Tab inside code editor
    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      onChange(updated);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  }

  const isPassed = result?.status === 'passed';
  const isFailed = result?.status === 'failed';
  const isError = result?.status === 'error' || result?.status === 'timeout';

  return (
    <div className="flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/50 p-3.5 sm:p-4">
      {/* Editor Header & Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Code2
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <label
            htmlFor={`code-runner-${editorId}`}
            className="type-small font-bold text-ink"
          >
            {label}
          </label>
          <span className="rounded-control bg-brand-soft px-2 py-0.5 font-mono type-caption font-semibold text-brand">
            JavaScript
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {starterCode !== undefined && !disabled && (
            <button
              type="button"
              onClick={handleResetStarter}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink-secondary hover:border-brand/50 hover:bg-subtle hover:text-ink transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Reset Starter</span>
            </button>
          )}

          <button
            type="button"
            disabled={isRunning}
            onClick={() => void executeCode(false)}
            className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Play className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>

          {hasTests && (
            <button
              type="button"
              disabled={isRunning}
              onClick={() => void executeCode(true)}
              className="inline-flex min-h-control items-center gap-1.5 rounded-control bg-brand px-3.5 type-caption font-semibold text-brand-foreground shadow-header hover:bg-brand-hover transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <FlaskConical
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                {isRunning
                  ? 'Checking...'
                  : `Run & Check (${testCases.length})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Dark Code Surface Textarea */}
      <div className="overflow-hidden rounded-control border border-border bg-code-bg">
        <textarea
          id={`code-runner-${editorId}`}
          rows={8}
          value={code}
          disabled={disabled}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onKeyDown={handleKeyDown}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="block w-full resize-y bg-code-bg p-3.5 type-code text-code-ink placeholder:text-code-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus disabled:opacity-75"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/25 px-3.5 py-1.5 type-caption text-code-muted">
          <span>
            {hint ??
              'Runs safely in your browser sandbox (2s timeout). Use Ctrl/Cmd + Enter to run.'}
          </span>
          <span className="font-mono tabular-nums">{code.split('\n').length} lines</span>
        </div>
      </div>

      {/* Execution Feedback & Live Output Panel */}
      {result && (
        <div
          aria-live="polite"
          className="flex flex-col gap-3 rounded-control border border-border bg-surface p-3.5"
        >
          {/* Verdict Summary Bar */}
          <div
            className={[
              'flex flex-wrap items-center justify-between gap-2 rounded-control border px-3 py-2',
              isPassed
                ? 'border-success/35 bg-success-bg text-success-text'
                : isFailed || isError
                  ? 'border-error/35 bg-error-bg text-error-text'
                  : 'border-brand/30 bg-brand-soft text-brand',
            ].join(' ')}
          >
            <div className="flex items-center gap-2 type-small font-bold">
              {isPassed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              ) : isFailed || isError ? (
                <XCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Terminal className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              )}
              <span>
                {isPassed
                  ? `All ${result.passedCount}/${result.totalTests} test cases passed — Correct!`
                  : isFailed
                    ? `${result.passedCount}/${result.totalTests} test cases passed — Output mismatch`
                    : result.status === 'timeout'
                      ? 'Execution Timed Out'
                      : isError
                        ? 'Code Error'
                        : 'Code executed in browser'}
              </span>
            </div>

            <span className="font-mono type-caption tabular-nums opacity-85">
              {result.durationMs} ms
            </span>
          </div>

          {/* Runtime / Syntax / Timeout Error Details */}
          {result.errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-control border border-error/30 bg-error-bg px-3 py-2.5 type-code text-error-text"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-error"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="break-words">{result.errorMessage}</span>
            </div>
          )}

          {/* Captured Console Output */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 type-caption font-semibold text-ink-secondary">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Console Output</span>
            </div>

            <div className="rounded-control border border-border bg-code-bg px-3.5 py-2.5 type-code text-code-ink">
              {result.consoleOutput.length > 0 ? (
                <div className="flex flex-col gap-1">
                  {result.consoleOutput.map((entry, idx) => (
                    <div
                      key={`${entry.level}-${idx}`}
                      className={[
                        'whitespace-pre-wrap break-words',
                        entry.level === 'error'
                          ? 'text-error'
                          : entry.level === 'warn'
                            ? 'text-warning'
                            : 'text-code-ink',
                      ].join(' ')}
                    >
                      {entry.level === 'warn' && '[warn] '}
                      {entry.level === 'error' && '[error] '}
                      {entry.text}
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-code-muted">
                  (No console.log output — add console.log(...) to inspect values)
                </span>
              )}
            </div>
          </div>

          {/* Automated Test Cases Breakdown */}
          {result.testResults.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="type-caption font-semibold text-ink-secondary">
                Test Cases ({result.passedCount} / {result.totalTests} Passed)
              </p>

              <ul className="flex flex-col gap-2">
                {result.testResults.map((tc, index) => (
                  <li
                    key={tc.id}
                    className={[
                      'rounded-control border p-3',
                      tc.passed
                        ? 'border-success/30 bg-success-bg/60'
                        : 'border-error/30 bg-error-bg/60',
                    ].join(' ')}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {tc.passed ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-success-text"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-error-text"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        )}
                        <span className="type-small font-semibold text-ink">
                          Case {index + 1}: {tc.label}
                        </span>
                      </div>

                      <span
                        className={[
                          'rounded-control px-2 py-0.5 type-caption font-bold',
                          tc.passed
                            ? 'bg-success-bg text-success-text'
                            : 'bg-error-bg text-error-text',
                        ].join(' ')}
                      >
                        {tc.passed ? 'Passed' : 'Failed'}
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-1 gap-1.5 font-mono type-caption sm:grid-cols-3">
                      <div className="rounded-control border border-border/70 bg-surface px-2.5 py-1.5">
                        <span className="block text-ink-muted">Input / Check</span>
                        <span className="text-ink break-words">{tc.inputDisplay}</span>
                      </div>
                      <div className="rounded-control border border-border/70 bg-surface px-2.5 py-1.5">
                        <span className="block text-ink-muted">Expected</span>
                        <span className="text-success-text break-words">
                          {tc.expectedDisplay}
                        </span>
                      </div>
                      <div className="rounded-control border border-border/70 bg-surface px-2.5 py-1.5">
                        <span className="block text-ink-muted">Your Output</span>
                        <span
                          className={[
                            'break-words',
                            tc.passed ? 'text-success-text' : 'text-error-text',
                          ].join(' ')}
                        >
                          {tc.actualDisplay}
                        </span>
                      </div>
                    </div>

                    {tc.error && (
                      <p className="mt-2 font-mono type-caption text-error-text break-words">
                        {tc.error}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Preview Expected Test Cases Before First Run */}
      {!result && hasTests && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-border bg-surface px-3 py-2 type-caption text-ink-secondary">
          <span>
            Ready to test against{' '}
            <strong className="font-semibold text-ink">
              {testCases.length} automated test{' '}
              {testCases.length === 1 ? 'case' : 'cases'}
            </strong>
            . Click <strong className="font-semibold text-brand">Run &amp; Check</strong>{' '}
            to verify output immediately.
          </span>
        </div>
      )}
    </div>
  );
}
