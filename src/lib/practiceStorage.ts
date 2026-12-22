import {
  PRACTICE_TEST_DEFINITIONS,
  resolvePracticeTestById,
} from '@/data/practiceTestsCatalog';
import {buildTestResult} from '@/lib/practiceScoring';
import type {
  PracticeTestDefinition,
  QuestionAnswerValue,
  StoredTestRecord,
  TestAttempt,
  TestResult,
} from '@/types/practice';

const STORAGE_KEY = 'eip-practice-tests-state-v1';
const CUSTOM_TESTS_STORAGE_KEY = 'eip-custom-practice-tests-v1';

type StoredStateMap = Record<string, StoredTestRecord>;

function createSeededState(): StoredStateMap {
  const state: StoredStateMap = {};

  for (const test of PRACTICE_TEST_DEFINITIONS) {
    state[test.id] = {
      status: 'not-started',
      attemptsCount: 0,
      activeAttempt: null,
      latestResult: null,
    };
  }

  // Completed Test 1: JavaScript Basics – Test 1 (9/10 = 90%, Q3 incorrect matching reference UI)
  const jsBasics = resolvePracticeTestById('js-basics-test-1');
  if (jsBasics) {
    const seededAnswers: Record<string, QuestionAnswerValue> = {
      'jsb-q1': 'A',
      'jsb-q2': 'C',
      'jsb-q3': 'B', // Intentionally incorrect so Q3 shows as Incorrect in review
      'jsb-q4': ['A', 'B', 'D'],
      'jsb-q5': 'B',
      'jsb-q6': '===',
      'jsb-q7': 'B',
      'jsb-q8': 'const price = "10";\nconst tax = 5;\nconst total = Number(price) + tax;\nconsole.log(total);',
      'jsb-q9': 'undefined means a variable is declared without a value assigned, while null is an intentional empty value.',
      'jsb-q10': 'C',
    };
    const result = buildTestResult({
      test: jsBasics,
      attemptNumber: 1,
      answers: seededAnswers,
      timeTakenSeconds: 512,
      submittedAt: '2026-12-10T11:24:00.000Z',
    });
    state[jsBasics.id] = {
      status: 'completed',
      attemptsCount: 1,
      activeAttempt: null,
      latestResult: result,
    };
  }

  // Completed Test: DOM & Events – Test 1 (80%)
  const domTest = resolvePracticeTestById('test-dom-events');
  if (domTest) {
    const seededAnswers: Record<string, QuestionAnswerValue> = {
      'dom-q1': 'A',
      'dom-q2': 'B',
      'dom-q3': 'preventDefault',
      'dom-q4': 'A',
      'dom-q5': 'A', // 1 wrong -> 80%
    };
    state[domTest.id] = {
      status: 'completed',
      attemptsCount: 1,
      activeAttempt: null,
      latestResult: buildTestResult({
        test: domTest,
        attemptNumber: 1,
        answers: seededAnswers,
        timeTakenSeconds: 420,
        submittedAt: '2026-12-07T09:40:00.000Z',
      }),
    };
  }

  // Completed Test: Full Mock 1
  const fullMock1 = resolvePracticeTestById('test-full-js-beginner-1');
  if (fullMock1) {
    const seededAnswers: Record<string, QuestionAnswerValue> = {
      'fm1-q1': 'A',
      'fm1-q2': 'A',
      'fm1-q3': ['A', 'B', 'D'],
      'fm1-q4': 'A',
      'fm1-q5': 'C',
      'fm1-q6': 'A',
      'fm1-q7': 'B',
      'fm1-q8': 'const copy = user;', // 1 wrong -> 88%
    };
    state[fullMock1.id] = {
      status: 'completed',
      attemptsCount: 1,
      activeAttempt: null,
      latestResult: buildTestResult({
        test: fullMock1,
        attemptNumber: 1,
        answers: seededAnswers,
        timeTakenSeconds: 980,
        submittedAt: '2026-12-05T14:15:00.000Z',
      }),
    };
  }

  // In-Progress Test: Functions & Scope – Test 1 (restores answers, Q3 index, remaining timer)
  const fnTest = resolvePracticeTestById('test-functions-scope');
  if (fnTest) {
    state[fnTest.id] = {
      status: 'in-progress',
      attemptsCount: 1,
      activeAttempt: {
        testId: fnTest.id,
        attemptNumber: 1,
        startedAt: '2026-12-09T10:00:00.000Z',
        updatedAt: '2026-12-09T10:03:00.000Z',
        currentQuestionIndex: 2,
        remainingSeconds: 744,
        answers: {
          'fs-q1': 'A',
          'fs-q2': 'B',
        },
      },
      latestResult: null,
    };
  }

  // In-Progress Test: ES6+ Essentials
  const es6Test = resolvePracticeTestById('test-es6-features');
  if (es6Test) {
    state[es6Test.id] = {
      status: 'in-progress',
      attemptsCount: 1,
      activeAttempt: {
        testId: es6Test.id,
        attemptNumber: 1,
        startedAt: '2026-12-08T16:10:00.000Z',
        updatedAt: '2026-12-08T16:12:30.000Z',
        currentQuestionIndex: 1,
        remainingSeconds: 780,
        answers: {
          'es6-q1': 'B',
        },
      },
      latestResult: null,
    };
  }

  // In-Progress Test: Output & Hoisting Round
  const outputTest = resolvePracticeTestById('test-interview-output-qa');
  if (outputTest) {
    state[outputTest.id] = {
      status: 'in-progress',
      attemptsCount: 1,
      activeAttempt: {
        testId: outputTest.id,
        attemptNumber: 1,
        startedAt: '2026-12-08T12:00:00.000Z',
        updatedAt: '2026-12-08T12:04:00.000Z',
        currentQuestionIndex: 2,
        remainingSeconds: 960,
        answers: {
          'io-q1': 'A',
          'io-q2': 'B',
        },
      },
      latestResult: null,
    };
  }

  return state;
}

export function loadPracticeState(isMockData: boolean = true): StoredStateMap {
  if (!isMockData) {
    return {};
  }

  const seeded = createSeededState();
  if (typeof window === 'undefined') {
    return seeded;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as StoredStateMap;
    // Merge with seeded defaults so any newly added tests are always present
    return {...seeded, ...parsed};
  } catch {
    return seeded;
  }
}

export function savePracticeState(nextState: StoredStateMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore quota or storage restriction errors cleanly
  }
}

export function loadCustomPracticeTests(
  isMockData: boolean = true,
): PracticeTestDefinition[] {
  if (!isMockData || typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CUSTOM_TESTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as PracticeTestDefinition[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomPracticeTest(test: PracticeTestDefinition): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = loadCustomPracticeTests(true).filter(
      (item) => item.id !== test.id,
    );
    const updated = [test, ...existing];
    window.localStorage.setItem(
      CUSTOM_TESTS_STORAGE_KEY,
      JSON.stringify(updated),
    );
  } catch {
    // Ignore quota/storage errors cleanly
  }
}

export function resolveAnyPracticeTestById(
  testId: string,
): PracticeTestDefinition | null {
  const staticMatch = resolvePracticeTestById(testId);
  if (staticMatch) return staticMatch;
  const normalized = testId.trim().toLowerCase();
  const customTests = loadCustomPracticeTests(true);
  return (
    customTests.find((item) => item.id.toLowerCase() === normalized) ?? null
  );
}

export function getStoredTestRecord(testId: string): StoredTestRecord {
  const resolved = resolveAnyPracticeTestById(testId);
  const canonicalId = resolved?.id ?? testId;
  const all = loadPracticeState();
  return (
    all[canonicalId] ?? {
      status: 'not-started',
      attemptsCount: 0,
      activeAttempt: null,
      latestResult: null,
    }
  );
}

/**
 * Starts a brand new attempt (used by Start Test and Retake flows).
 * Resets selected answers, question index to 0, and timer to full test duration.
 */
export function startFreshTestAttempt(testId: string): StoredTestRecord {
  const test = resolveAnyPracticeTestById(testId);
  if (!test) {
    throw new Error(`Unknown practice test: ${testId}`);
  }

  const all = loadPracticeState();
  const prev = all[test.id] ?? {
    status: 'not-started',
    attemptsCount: 0,
    activeAttempt: null,
    latestResult: null,
  };

  const now = new Date().toISOString();
  const nextAttemptNumber = prev.attemptsCount + 1;

  const freshAttempt: TestAttempt = {
    testId: test.id,
    attemptNumber: nextAttemptNumber,
    startedAt: now,
    updatedAt: now,
    currentQuestionIndex: 0,
    remainingSeconds: test.durationMinutes * 60,
    answers: {},
  };

  const updatedRecord: StoredTestRecord = {
    status: 'in-progress',
    attemptsCount: nextAttemptNumber,
    activeAttempt: freshAttempt,
    latestResult: prev.latestResult,
  };

  all[test.id] = updatedRecord;
  savePracticeState(all);
  return updatedRecord;
}

/**
 * Auto-saves the active attempt state (selected answers, current question, remaining timer).
 */
export function saveActiveTestAttempt(attempt: TestAttempt): StoredTestRecord {
  const all = loadPracticeState();
  const prev = all[attempt.testId] ?? {
    status: 'in-progress',
    attemptsCount: attempt.attemptNumber,
    activeAttempt: attempt,
    latestResult: null,
  };

  const updatedRecord: StoredTestRecord = {
    ...prev,
    status: 'in-progress',
    activeAttempt: {
      ...attempt,
      updatedAt: new Date().toISOString(),
    },
  };

  all[attempt.testId] = updatedRecord;
  savePracticeState(all);
  return updatedRecord;
}

/**
 * Evaluates and submits an active attempt, persisting the TestResult and marking Completed.
 */
export function submitActiveTestAttempt(attempt: TestAttempt): {
  record: StoredTestRecord;
  result: TestResult;
} {
  const test = resolveAnyPracticeTestById(attempt.testId);
  if (!test) {
    throw new Error(`Unknown practice test: ${attempt.testId}`);
  }

  const totalDurationSeconds = test.durationMinutes * 60;
  const timeTakenSeconds = Math.max(
    1,
    totalDurationSeconds - attempt.remainingSeconds,
  );

  const result = buildTestResult({
    test,
    attemptNumber: attempt.attemptNumber,
    answers: attempt.answers,
    codingPassed: attempt.codingPassed,
    timeTakenSeconds,
    submittedAt: new Date().toISOString(),
  });

  const all = loadPracticeState();
  const prev = all[test.id];
  const updatedRecord: StoredTestRecord = {
    status: 'completed',
    attemptsCount: Math.max(prev?.attemptsCount ?? 0, attempt.attemptNumber),
    activeAttempt: null,
    latestResult: result,
  };

  all[test.id] = updatedRecord;
  savePracticeState(all);

  return {record: updatedRecord, result};
}
