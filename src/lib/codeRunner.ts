'use client';

import type {
  CodeConsoleEntry,
  CodeRunResult,
  CodeTestCase,
  CodeTestCaseResult,
} from '@/types/codeRunner';

const DEFAULT_TIMEOUT_MS = 2000;

interface WorkerResponseMessage {
  ok: boolean;
  consoleOutput: CodeConsoleEntry[];
  testResults: CodeTestCaseResult[];
  errorMessage?: string;
}

/**
 * Self-contained Web Worker script that executes user JavaScript inside an isolated
 * worker context (no host DOM/window/localStorage access, network globals shadowed)
 * with captured console output and automated test-case verification.
 */
const WORKER_SOURCE = `
"use strict";

var MAX_CONSOLE_ENTRIES = 100;

function formatValue(val, depth) {
  if (depth === undefined) depth = 0;
  if (val === null) return "null";
  if (val === undefined) return "undefined";
  if (typeof val === "string") return depth === 0 ? val : JSON.stringify(val);
  if (typeof val === "number") {
    if (Number.isNaN(val)) return "NaN";
    if (Object.is(val, -0)) return "-0";
    return String(val);
  }
  if (typeof val === "boolean" || typeof val === "bigint") return String(val);
  if (typeof val === "symbol") return val.toString();
  if (typeof val === "function") return "[Function" + (val.name ? ": " + val.name : "") + "]";
  if (val instanceof Error) return val.name + ": " + val.message;
  if (val instanceof Date) return val.toISOString();
  if (val instanceof RegExp) return val.toString();
  if (depth > 4) return "[Nested]";

  if (Array.isArray(val)) {
    return "[" + val.map(function (item) { return formatValue(item, depth + 1); }).join(", ") + "]";
  }

  if (val instanceof Set) {
    return "Set(" + val.size + ") { " + Array.from(val).map(function (item) { return formatValue(item, depth + 1); }).join(", ") + " }";
  }

  if (val instanceof Map) {
    var entries = Array.from(val.entries()).map(function (pair) {
      return formatValue(pair[0], depth + 1) + " => " + formatValue(pair[1], depth + 1);
    });
    return "Map(" + val.size + ") { " + entries.join(", ") + " }";
  }

  try {
    var keys = Object.keys(val);
    var pairs = keys.map(function (k) {
      return k + ": " + formatValue(val[k], depth + 1);
    });
    return "{ " + pairs.join(", ") + " }";
  } catch (e) {
    return String(val);
  }
}

function formatForComparison(val) {
  if (typeof val === "string") return JSON.stringify(val);
  return formatValue(val, 0);
}

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  var keysA = Object.keys(a);
  var keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (var j = 0; j < keysA.length; j++) {
    var key = keysA[j];
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

function cloneArg(val) {
  if (val === null || typeof val !== "object") return val;
  if (typeof structuredClone === "function") {
    try {
      return structuredClone(val);
    } catch (e) {
      return val;
    }
  }
  return JSON.parse(JSON.stringify(val));
}

function createSandboxConsole(bucket) {
  function push(level, args) {
    if (bucket.length >= MAX_CONSOLE_ENTRIES) return;
    var parts = [];
    for (var i = 0; i < args.length; i++) {
      parts.push(formatValue(args[i], 0));
    }
    bucket.push({ level: level, text: parts.join(" ") });
  }
  return {
    log: function () { push("log", arguments); },
    info: function () { push("info", arguments); },
    warn: function () { push("warn", arguments); },
    error: function () { push("error", arguments); }
  };
}

function executeUserScript(code, consoleObj, extraReturnExpr) {
  var body = '"use strict";\\n' + code + (extraReturnExpr ? '\\nreturn (' + extraReturnExpr + ');' : '');
  var runner = new Function(
    "console",
    "fetch",
    "XMLHttpRequest",
    "WebSocket",
    "EventSource",
    "importScripts",
    "self",
    "postMessage",
    body
  );
  return runner(
    consoleObj,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined
  );
}

self.onmessage = async function (event) {
  var payload = event.data || {};
  var code = typeof payload.code === "string" ? payload.code : "";
  var testCases = Array.isArray(payload.testCases) ? payload.testCases : [];
  var consoleOutput = [];
  var testResults = [];

  try {
    // 1. Always run user code once to capture top-level console output and syntax/runtime errors
    var mainConsole = createSandboxConsole(consoleOutput);
    var topLevelResult = executeUserScript(code, mainConsole, null);
    if (topLevelResult && typeof topLevelResult.then === "function") {
      await topLevelResult;
    }
    // Flush microtasks so Promise.resolve().then(console.log) snippets capture output
    await Promise.resolve();
    await Promise.resolve();

    // 2. Run automated test cases when provided
    for (var i = 0; i < testCases.length; i++) {
      var tc = testCases[i];
      try {
        if (tc.mode === "console") {
          var actualLines = consoleOutput
            .filter(function (entry) { return entry.level === "log" || entry.level === "info"; })
            .map(function (entry) { return entry.text.trim(); })
            .join("\\n")
            .trim();
          var expectedText = String(tc.expectedConsoleOutput || "").trim();
          var consolePassed = actualLines === expectedText;
          testResults.push({
            id: tc.id,
            label: tc.label,
            inputDisplay: tc.inputDisplay,
            expectedDisplay: tc.expectedDisplay,
            actualDisplay: actualLines.length > 0 ? actualLines : "(no console output)",
            passed: consolePassed
          });
        } else if (tc.mode === "expression") {
          var exprConsole = createSandboxConsole([]);
          var exprResult = executeUserScript(code, exprConsole, tc.assertExpression || "false");
          if (exprResult && typeof exprResult.then === "function") {
            exprResult = await exprResult;
          }
          var exprPassed = tc.expectedValue !== undefined
            ? deepEqual(exprResult, tc.expectedValue)
            : Boolean(exprResult);
          testResults.push({
            id: tc.id,
            label: tc.label,
            inputDisplay: tc.inputDisplay,
            expectedDisplay: tc.expectedDisplay,
            actualDisplay: tc.expectedValue !== undefined
              ? formatForComparison(exprResult)
              : (exprPassed ? "Condition satisfied (true)" : "Condition failed (false)"),
            passed: exprPassed
          });
        } else if (tc.mode === "function") {
          var fnName = tc.functionName;
          var lookupConsole = createSandboxConsole([]);
          var fnRef = executeUserScript(
            code,
            lookupConsole,
            'typeof ' + fnName + ' === "function" ? ' + fnName + ' : undefined'
          );

          if (typeof fnRef !== "function") {
            testResults.push({
              id: tc.id,
              label: tc.label,
              inputDisplay: tc.inputDisplay,
              expectedDisplay: tc.expectedDisplay,
              actualDisplay: "Not defined",
              passed: false,
              error: 'Function "' + fnName + '" is not defined. Keep the required function name.'
            });
            continue;
          }

          var args = Array.isArray(tc.args) ? tc.args.map(cloneArg) : [];
          var actualVal = fnRef.apply(undefined, args);
          if (actualVal && typeof actualVal.then === "function") {
            actualVal = await actualVal;
          }
          var fnPassed = deepEqual(actualVal, tc.expectedValue);
          testResults.push({
            id: tc.id,
            label: tc.label,
            inputDisplay: tc.inputDisplay,
            expectedDisplay: tc.expectedDisplay,
            actualDisplay: formatForComparison(actualVal),
            passed: fnPassed
          });
        }
      } catch (caseErr) {
        testResults.push({
          id: tc.id,
          label: tc.label,
          inputDisplay: tc.inputDisplay,
          expectedDisplay: tc.expectedDisplay,
          actualDisplay: "Runtime Error",
          passed: false,
          error: caseErr instanceof Error ? caseErr.name + ": " + caseErr.message : String(caseErr)
        });
      }
    }

    self.postMessage({
      ok: true,
      consoleOutput: consoleOutput,
      testResults: testResults
    });
  } catch (err) {
    self.postMessage({
      ok: false,
      consoleOutput: consoleOutput,
      testResults: testResults,
      errorMessage: err instanceof Error ? err.name + ": " + err.message : String(err)
    });
  }
};
`;

/**
 * Executes JavaScript code in a short-lived Web Worker sandbox with a strict timeout.
 * Never executes on the main UI thread and blocks host DOM/window/network access.
 */
export function runJavaScriptInSandbox(
  code: string,
  testCases: CodeTestCase[] = [],
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<CodeRunResult> {
  const startedAt =
    typeof performance !== 'undefined' ? performance.now() : Date.now();

  if (typeof window === 'undefined' || typeof Worker === 'undefined') {
    return Promise.resolve({
      status: 'error',
      consoleOutput: [],
      testResults: [],
      passedCount: 0,
      totalTests: testCases.length,
      errorMessage: 'In-browser code execution requires a browser environment with Web Workers.',
      durationMs: 0,
    });
  }

  return new Promise<CodeRunResult>((resolve) => {
    const blob = new Blob([WORKER_SOURCE], {type: 'application/javascript'});
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    let settled = false;

    const cleanup = () => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    };

    const elapsedMs = () => {
      const now =
        typeof performance !== 'undefined' ? performance.now() : Date.now();
      return Math.max(1, Math.round(now - startedAt));
    };

    const timerId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        status: 'timeout',
        consoleOutput: [],
        testResults: [],
        passedCount: 0,
        totalTests: testCases.length,
        errorMessage:
          'Execution timed out after 2 seconds. Check for an infinite loop or unresolved Promise.',
        durationMs: timeoutMs,
      });
    }, timeoutMs);

    worker.onmessage = (event: MessageEvent<WorkerResponseMessage>) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timerId);
      cleanup();

      const data = event.data;
      const durationMs = elapsedMs();
      const totalTests = testCases.length;

      if (!data.ok) {
        resolve({
          status: 'error',
          consoleOutput: data.consoleOutput ?? [],
          testResults: data.testResults ?? [],
          passedCount: 0,
          totalTests,
          errorMessage: data.errorMessage ?? 'Runtime error while executing code.',
          durationMs,
        });
        return;
      }

      const testResults = data.testResults ?? [];
      const passedCount = testResults.filter((item) => item.passed).length;

      const status =
        totalTests === 0
          ? 'executed'
          : passedCount === totalTests
            ? 'passed'
            : 'failed';

      resolve({
        status,
        consoleOutput: data.consoleOutput ?? [],
        testResults,
        passedCount,
        totalTests,
        durationMs,
      });
    };

    worker.onerror = (event: ErrorEvent) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timerId);
      cleanup();
      resolve({
        status: 'error',
        consoleOutput: [],
        testResults: [],
        passedCount: 0,
        totalTests: testCases.length,
        errorMessage: event.message || 'Syntax or runtime error while executing code.',
        durationMs: elapsedMs(),
      });
    };

    worker.postMessage({code, testCases});
  });
}
