/**
 * Shared types for the sandboxed in-browser JavaScript code runner
 * used across Interview Coding Practice, Practice Test coding questions,
 * and interactive Learn code examples.
 */

export type CodeTestMode = 'function' | 'console' | 'expression';

export interface CodeTestCase {
  id: string;
  label: string;
  inputDisplay: string;
  expectedDisplay: string;
  mode: CodeTestMode;
  /** Function name defined by user code (required when mode === 'function'). */
  functionName?: string;
  /** Arguments passed to functionName(...args) when mode === 'function'. */
  args?: unknown[];
  /** Expected deep-equal return value when mode === 'function'. */
  expectedValue?: unknown;
  /** Expected trimmed console output (lines joined by '\n') when mode === 'console'. */
  expectedConsoleOutput?: string;
  /**
   * Expression evaluated in the same scope as user code when mode === 'expression'.
   * Must return truthy (or match expectedValue when provided) to pass.
   */
  assertExpression?: string;
}

export interface CodeChallengeConfig {
  starterCode: string;
  language?: 'javascript';
  hint?: string;
  testCases: CodeTestCase[];
}

export interface CodeConsoleEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
}

export interface CodeTestCaseResult {
  id: string;
  label: string;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  passed: boolean;
  error?: string;
}

export type CodeRunStatus = 'passed' | 'failed' | 'executed' | 'error' | 'timeout';

export interface CodeRunResult {
  status: CodeRunStatus;
  consoleOutput: CodeConsoleEntry[];
  testResults: CodeTestCaseResult[];
  passedCount: number;
  totalTests: number;
  errorMessage?: string;
  durationMs: number;
}
