import type {
  HistoryDateRangeId,
  HistoryPerformanceMetrics,
  HistoryTopicBreakdownItem,
  HistoryTrendPoint,
  TestHistoryFilterType,
  TestHistoryRecord,
} from '@/types/progress';

export const HISTORY_DATE_RANGES: {
  id: HistoryDateRangeId;
  label: string;
  shortWindowLabel: string;
  maxDays: number | null;
}[] = [
  {id: '7d', label: 'Last 7 Days', shortWindowLabel: 'Last 7 Days', maxDays: 7},
  {id: '30d', label: 'Last 30 Days', shortWindowLabel: 'Last 30 Days', maxDays: 30},
  {id: '90d', label: 'Last 90 Days', shortWindowLabel: 'Last 90 Days', maxDays: 90},
  {id: 'all', label: 'All Time', shortWindowLabel: 'All Time', maxDays: null},
];

/**
 * Deterministic mock test & interview history dataset linked to real
 * /practice/[testId] and /interview/[sessionId] routes.
 * Ordered newest-first for Test History table display.
 */
export const TEST_HISTORY_RECORDS: TestHistoryRecord[] = [
  {
    id: 'hist-1',
    title: 'JavaScript Basics – Test 1',
    topic: 'JavaScript Basics',
    subjectCode: 'JS',
    subjectTone: 'warning',
    type: 'mock',
    dateIso: '2026-12-10',
    dateLabel: 'Dec 10, 2026',
    daysAgo: 1,
    scorePercent: 86,
    status: 'completed',
    correctAnswers: 17,
    wrongAnswers: 2,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'js-basics-test-1',
  },
  {
    id: 'hist-2',
    title: 'Functions & Scope – Topic Test',
    topic: 'Functions & Scope',
    subjectCode: 'f()',
    subjectTone: 'info',
    type: 'topic',
    dateIso: '2026-12-08',
    dateLabel: 'Dec 08, 2026',
    daysAgo: 3,
    scorePercent: 82,
    status: 'completed',
    correctAnswers: 16,
    wrongAnswers: 3,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-functions-scope',
  },
  {
    id: 'hist-3',
    title: 'JavaScript – Interview Practice',
    topic: 'JavaScript Interview Q&A',
    subjectCode: 'JS',
    subjectTone: 'brand',
    type: 'interview',
    dateIso: '2026-12-06',
    dateLabel: 'Dec 06, 2026',
    daysAgo: 5,
    scorePercent: 80,
    status: 'completed',
    correctAnswers: 8,
    wrongAnswers: 2,
    unattemptedAnswers: 0,
    targetRouteType: 'interview',
    targetId: 'javascript-questions-1',
  },
  {
    id: 'hist-4',
    title: 'Objects & Arrays – Topic Test',
    topic: 'Objects & Arrays',
    subjectCode: '{ }',
    subjectTone: 'accent',
    type: 'topic',
    dateIso: '2026-12-03',
    dateLabel: 'Dec 03, 2026',
    daysAgo: 8,
    scorePercent: 76,
    status: 'completed',
    correctAnswers: 15,
    wrongAnswers: 4,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-objects-arrays',
  },
  {
    id: 'hist-5',
    title: 'Async JavaScript – Topic Test',
    topic: 'Async JavaScript',
    subjectCode: 'AS',
    subjectTone: 'secondary',
    type: 'topic',
    dateIso: '2026-11-30',
    dateLabel: 'Nov 30, 2026',
    daysAgo: 11,
    scorePercent: 72,
    status: 'completed',
    correctAnswers: 14,
    wrongAnswers: 5,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-async-js',
  },
  {
    id: 'hist-6',
    title: 'JavaScript Beginner – Full Mock 2',
    topic: 'Full JavaScript Mock',
    subjectCode: 'JS',
    subjectTone: 'warning',
    type: 'mock',
    dateIso: '2026-11-27',
    dateLabel: 'Nov 27, 2026',
    daysAgo: 14,
    scorePercent: null,
    status: 'in-progress',
    correctAnswers: 6,
    wrongAnswers: 2,
    unattemptedAnswers: 12,
    targetRouteType: 'practice',
    targetId: 'test-full-js-beginner-2',
  },
  {
    id: 'hist-7',
    title: 'DOM & Events – Topic Test',
    topic: 'DOM & Events',
    subjectCode: 'DM',
    subjectTone: 'info',
    type: 'topic',
    dateIso: '2026-11-24',
    dateLabel: 'Nov 24, 2026',
    daysAgo: 17,
    scorePercent: 70,
    status: 'completed',
    correctAnswers: 14,
    wrongAnswers: 5,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-dom-events',
  },
  {
    id: 'hist-8',
    title: 'JavaScript Coding – Interview Set',
    topic: 'Coding Practice',
    subjectCode: '</>',
    subjectTone: 'brand',
    type: 'interview',
    dateIso: '2026-11-20',
    dateLabel: 'Nov 20, 2026',
    daysAgo: 21,
    scorePercent: 74,
    status: 'completed',
    correctAnswers: 7,
    wrongAnswers: 2,
    unattemptedAnswers: 1,
    targetRouteType: 'interview',
    targetId: 'javascript-coding-1',
  },
  {
    id: 'hist-9',
    title: 'ES6+ Features – Topic Test',
    topic: 'ES6+ Features',
    subjectCode: 'E6',
    subjectTone: 'success',
    type: 'topic',
    dateIso: '2026-11-16',
    dateLabel: 'Nov 16, 2026',
    daysAgo: 25,
    scorePercent: 68,
    status: 'completed',
    correctAnswers: 13,
    wrongAnswers: 6,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-es6-features',
  },
  {
    id: 'hist-10',
    title: 'JavaScript Beginner – Full Mock 1',
    topic: 'Full JavaScript Mock',
    subjectCode: 'JS',
    subjectTone: 'warning',
    type: 'mock',
    dateIso: '2026-11-13',
    dateLabel: 'Nov 13, 2026',
    daysAgo: 28,
    scorePercent: 66,
    status: 'completed',
    correctAnswers: 13,
    wrongAnswers: 6,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-full-js-beginner-1',
  },
  {
    id: 'hist-11',
    title: 'Output & Core Concepts – Interview Test',
    topic: 'JavaScript Interview Q&A',
    subjectCode: 'JS',
    subjectTone: 'brand',
    type: 'interview',
    dateIso: '2026-11-04',
    dateLabel: 'Nov 04, 2026',
    daysAgo: 37,
    scorePercent: 64,
    status: 'completed',
    correctAnswers: 12,
    wrongAnswers: 6,
    unattemptedAnswers: 2,
    targetRouteType: 'practice',
    targetId: 'test-interview-output-qa',
  },
  {
    id: 'hist-12',
    title: 'Functions & Scope – Baseline Attempt',
    topic: 'Functions & Scope',
    subjectCode: 'f()',
    subjectTone: 'info',
    type: 'topic',
    dateIso: '2026-10-25',
    dateLabel: 'Oct 25, 2026',
    daysAgo: 47,
    scorePercent: 62,
    status: 'completed',
    correctAnswers: 12,
    wrongAnswers: 7,
    unattemptedAnswers: 1,
    targetRouteType: 'practice',
    targetId: 'test-functions-scope',
  },
  {
    id: 'hist-13',
    title: 'Async JavaScript – Initial Check',
    topic: 'Async JavaScript',
    subjectCode: 'AS',
    subjectTone: 'secondary',
    type: 'topic',
    dateIso: '2026-10-16',
    dateLabel: 'Oct 16, 2026',
    daysAgo: 56,
    scorePercent: 54,
    status: 'completed',
    correctAnswers: 10,
    wrongAnswers: 8,
    unattemptedAnswers: 2,
    targetRouteType: 'practice',
    targetId: 'test-async-js',
  },
  {
    id: 'hist-14',
    title: 'JavaScript System Design – Prep Session',
    topic: 'System Design Basics',
    subjectCode: 'SD',
    subjectTone: 'accent',
    type: 'interview',
    dateIso: '2026-10-08',
    dateLabel: 'Oct 08, 2026',
    daysAgo: 64,
    scorePercent: null,
    status: 'in-progress',
    correctAnswers: 4,
    wrongAnswers: 2,
    unattemptedAnswers: 4,
    targetRouteType: 'interview',
    targetId: 'javascript-system-design-1',
  },
  {
    id: 'hist-15',
    title: 'DOM & Events – Baseline Test',
    topic: 'DOM & Events',
    subjectCode: 'DM',
    subjectTone: 'info',
    type: 'topic',
    dateIso: '2026-09-28',
    dateLabel: 'Sep 28, 2026',
    daysAgo: 74,
    scorePercent: 58,
    status: 'completed',
    correctAnswers: 11,
    wrongAnswers: 7,
    unattemptedAnswers: 2,
    targetRouteType: 'practice',
    targetId: 'test-dom-events',
  },
  {
    id: 'hist-16',
    title: 'JavaScript Basics – Diagnostic Mock',
    topic: 'JavaScript Basics',
    subjectCode: 'JS',
    subjectTone: 'warning',
    type: 'mock',
    dateIso: '2026-09-05',
    dateLabel: 'Sep 05, 2026',
    daysAgo: 97,
    scorePercent: 52,
    status: 'completed',
    correctAnswers: 10,
    wrongAnswers: 8,
    unattemptedAnswers: 2,
    targetRouteType: 'practice',
    targetId: 'js-basics-test-1',
  },
];

export function filterHistoryByDateRange(
  records: TestHistoryRecord[],
  rangeId: HistoryDateRangeId,
): TestHistoryRecord[] {
  const range = HISTORY_DATE_RANGES.find((item) => item.id === rangeId);
  if (!range || range.maxDays === null) {
    return records;
  }
  return records.filter((record) => record.daysAgo <= range.maxDays!);
}

export function filterHistoryByType(
  records: TestHistoryRecord[],
  typeFilter: TestHistoryFilterType,
): TestHistoryRecord[] {
  if (typeFilter === 'all') {
    return records;
  }
  return records.filter((record) => record.type === typeFilter);
}

export function computeHistoryPerformanceMetrics(
  records: TestHistoryRecord[],
): HistoryPerformanceMetrics {
  const testsAttempted = records.length;
  const completed = records.filter(
    (item): item is TestHistoryRecord & {scorePercent: number} =>
      item.status === 'completed' && item.scorePercent !== null,
  );
  const testsCompleted = completed.length;

  const averageScore =
    testsCompleted > 0
      ? Math.round(
          completed.reduce((sum, item) => sum + item.scorePercent, 0) /
            testsCompleted,
        )
      : 0;

  // Sort chronological (oldest -> newest) for true improvement calculation
  const chronological = [...completed].sort((a, b) =>
    a.dateIso.localeCompare(b.dateIso),
  );
  const earliestScore = chronological[0]?.scorePercent ?? 0;
  const latestScore =
    chronological[chronological.length - 1]?.scorePercent ?? 0;
  const improvementDelta =
    chronological.length >= 2 ? latestScore - earliestScore : 0;

  const totalCorrect = records.reduce((sum, r) => sum + r.correctAnswers, 0);
  const totalWrong = records.reduce((sum, r) => sum + r.wrongAnswers, 0);
  const totalUnattempted = records.reduce(
    (sum, r) => sum + r.unattemptedAnswers,
    0,
  );

  const attemptedQuestions = totalCorrect + totalWrong;
  const accuracyPercent =
    attemptedQuestions > 0
      ? Math.round((totalCorrect / attemptedQuestions) * 100)
      : 0;

  return {
    testsAttempted,
    testsCompleted,
    averageScore,
    improvementDelta,
    earliestScore,
    latestScore,
    totalCorrect,
    totalWrong,
    totalUnattempted,
    accuracyPercent,
  };
}

export function computeHistoryTrendPoints(
  records: TestHistoryRecord[],
): HistoryTrendPoint[] {
  const completedChronological = records
    .filter(
      (item): item is TestHistoryRecord & {scorePercent: number} =>
        item.status === 'completed' && item.scorePercent !== null,
    )
    .sort((a, b) => a.dateIso.localeCompare(b.dateIso));

  return completedChronological.map((item) => {
    const shortDate = item.dateLabel.replace(/,\s*\d{4}$/, '');
    return {
      id: item.id,
      label: shortDate,
      dateLabel: item.dateLabel,
      score: item.scorePercent,
      testTitle: item.title,
    };
  });
}

export function computeHistoryTopicBreakdown(
  records: TestHistoryRecord[],
): HistoryTopicBreakdownItem[] {
  const buckets = new Map<
    string,
    {
      topic: string;
      subjectCode: string;
      tone: TestHistoryRecord['subjectTone'];
      scores: number[];
    }
  >();

  for (const record of records) {
    if (record.status !== 'completed' || record.scorePercent === null) continue;
    const existing = buckets.get(record.topic);
    if (existing) {
      existing.scores.push(record.scorePercent);
    } else {
      buckets.set(record.topic, {
        topic: record.topic,
        subjectCode: record.subjectCode,
        tone: record.subjectTone,
        scores: [record.scorePercent],
      });
    }
  }

  return Array.from(buckets.values())
    .map((bucket) => ({
      topic: bucket.topic,
      subjectCode: bucket.subjectCode,
      tone: bucket.tone,
      averageScore: Math.round(
        bucket.scores.reduce((sum, score) => sum + score, 0) /
          bucket.scores.length,
      ),
      attemptsCount: bucket.scores.length,
    }))
    .sort((a, b) => b.averageScore - a.averageScore);
}

export function resolveHistoryActionHref(record: TestHistoryRecord): string {
  if (record.targetRouteType === 'interview') {
    return record.status === 'completed'
      ? `/interview/${record.targetId}?view=result`
      : `/interview/${record.targetId}?view=setup`;
  }

  return record.status === 'completed'
    ? `/practice/${record.targetId}?view=result`
    : `/practice/${record.targetId}?view=instructions`;
}
