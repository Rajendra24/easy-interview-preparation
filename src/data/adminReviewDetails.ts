import type {EstimatedAnswerTime} from '@/types/adminInterviewQuestions';
import type {PracticeQuestionType} from '@/types/adminPracticeQuestions';
import type {
  ResolvedHierarchyInfo,
  ReviewAction,
  ReviewChecklist,
  ReviewContentPreviewData,
  ReviewHistoryEvent,
  ReviewInterviewQuestionPreview,
  ReviewLessonPreview,
  ReviewNote,
  ReviewPracticeQuestionPreview,
  ReviewQueueRecord,
  ReviewStatus,
} from '@/types/adminReview';

export const EMPTY_REVIEW_CHECKLIST: ReviewChecklist = {
  technicalAccuracy: false,
  explanationClarity: false,
  examplesCorrect: false,
  contentComplete: false,
  noDuplicates: false,
  formattingGuidelines: false,
};

export const COMPLETED_REVIEW_CHECKLIST: ReviewChecklist = {
  technicalAccuracy: true,
  explanationClarity: true,
  examplesCorrect: true,
  contentComplete: true,
  noDuplicates: true,
  formattingGuidelines: true,
};

export const REVIEW_CHECKLIST_ITEMS: Array<{
  key: keyof ReviewChecklist;
  label: string;
}> = [
  {
    key: 'technicalAccuracy',
    label: 'Content is technically accurate.',
  },
  {
    key: 'explanationClarity',
    label: 'Explanation is clear and easy to understand.',
  },
  {
    key: 'examplesCorrect',
    label: 'Examples and code (if any) are correct.',
  },
  {
    key: 'contentComplete',
    label: 'Content is complete and well-structured.',
  },
  {
    key: 'noDuplicates',
    label: 'No duplicate or similar content exists.',
  },
  {
    key: 'formattingGuidelines',
    label: 'Follows content and formatting guidelines.',
  },
];

export const REVIEW_EVENT_LABELS: Record<
  ReviewAction | 'submitted' | 'note_added',
  string
> = {
  submitted: 'Content Submitted',
  start_review: 'Review Started',
  note_added: 'Review Note Added',
  request_changes: 'Changes Requested',
  approve: 'Review Approved',
  reject: 'Review Rejected',
};

export const ESTIMATED_ANSWER_TIME_LABELS: Record<EstimatedAnswerTime, string> = {
  under_1_min: 'Under 1 min',
  '1_2_min': '1–2 mins',
  '3_5_min': '3–5 mins',
  '5_10_min': '5–10 mins',
  over_10_min: '10+ mins',
};

export function createInitialChecklistForStatus(
  status: ReviewStatus,
): ReviewChecklist {
  if (status === 'approved') {
    return {...COMPLETED_REVIEW_CHECKLIST};
  }
  return {...EMPTY_REVIEW_CHECKLIST};
}

export function countCompletedChecklistItems(
  checklist: ReviewChecklist,
): number {
  return Object.values(checklist).filter(Boolean).length;
}

export function isReviewChecklistComplete(checklist: ReviewChecklist): boolean {
  return countCompletedChecklistItems(checklist) === REVIEW_CHECKLIST_ITEMS.length;
}

export function canStartReviewStatus(status: ReviewStatus): boolean {
  return status === 'pending';
}

export function canRequestChangesStatus(status: ReviewStatus): boolean {
  return status === 'pending' || status === 'in_review';
}

export function canRejectReviewStatus(status: ReviewStatus): boolean {
  return status === 'in_review';
}

export function canApproveReviewStatus(status: ReviewStatus): boolean {
  return status === 'in_review';
}

export function parseHierarchyLevels(
  rawHierarchy?: string,
): ResolvedHierarchyInfo {
  const parts = (rawHierarchy ?? '')
    .split('→')
    .map((segment) => segment.trim())
    .filter(Boolean);

  return {
    categoryName: parts[0] ?? 'Working Professional',
    subcategoryName: parts[1] ?? 'Software Development',
    learningPathName: parts[2] ?? 'Core Track',
    subjectName: parts[3] ?? 'General Engineering',
    sectionName: parts[4] ?? 'Core Fundamentals',
    topicName: parts[5] ?? 'Overview',
  };
}

function getNumericContentSeed(contentId: string): number {
  const match = /\d+/.exec(contentId);
  return match ? Number(match[0]) : 1000;
}

const PRIMARY_CONTENT_PREVIEWS: Record<string, ReviewContentPreviewData> = {
  'CNT-1089': {
    kind: 'lesson',
    title: 'JavaScript Closures Explained',
    description:
      'A closure is a feature in JavaScript where an inner function has access to the variables of its outer function, even after the outer function has finished executing.',
    lessonContentType: 'article',
    durationMinutes: 18,
    sections: [
      {
        id: 'sec-how-closures-work',
        heading: 'How Closures Work?',
        explanation:
          'Closures work by keeping a reference to the lexical environment of the outer function.',
        codeExample: {
          language: 'JavaScript',
          code: `function outer() {
  let count = 0;

  return function inner() {
    count++;
    return count;
  };
}`,
        },
      },
      {
        id: 'sec-counter-example',
        heading: 'Example: Counter using Closure',
        explanation:
          'The following example creates a simple counter using closure:',
        codeExample: {
          language: 'JavaScript',
          code: `const counter = outer();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`,
          expectedOutput: `1
2
3`,
        },
      },
    ],
    supportingNotes:
      'Useful for state encapsulation, factory functions, debouncing, and memoization without polluting the global scope.',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Frontend Development → JavaScript → JavaScript Basics → Variables & Scope',
    ),
  },

  'CNT-1088': {
    kind: 'practice_question',
    questionText:
      'Which statements accurately describe the behavior of React useEffect cleanup and dependency arrays?',
    questionType: 'multiple_select',
    difficulty: 'intermediate',
    originalStatus: 'in_review',
    optionItems: [
      {
        id: 'opt-a',
        text: 'The cleanup function runs before the effect re-executes on dependency change and when the component unmounts.',
        isCorrect: true,
      },
      {
        id: 'opt-b',
        text: 'Passing an empty dependency array [] causes the effect to run only once after the initial mount (excluding StrictMode double invocation in dev).',
        isCorrect: true,
      },
      {
        id: 'opt-c',
        text: 'Omitting the dependency array causes the effect to execute only when props change.',
        isCorrect: false,
      },
      {
        id: 'opt-d',
        text: 'useEffect runs synchronously before browser paint, blocking layout updates.',
        isCorrect: false,
      },
    ],
    correctAnswerSummary: 'Options A and B are correct.',
    explanation:
      'React invokes the returned cleanup function prior to running the next effect and during unmount. An empty array restricts execution to mount/unmount, whereas omitting the array runs the effect after every commit. Browser paint happens before useEffect fires asynchronously (unlike useLayoutEffect).',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Frontend Development → React → Hooks & Lifecycle → Effect Dependencies',
    ),
  },

  'CNT-1087': {
    kind: 'interview_question',
    questionText:
      'Explain Database Indexing: How do B-Tree and Hash indexes differ, and when can an index hurt write performance?',
    detailedAnswer: `A database index is a separate lookup data structure that minimizes disk I/O during query execution by storing sorted keys or hashed pointers to table rows.

1. B-Tree Indexes (Default in PostgreSQL, MySQL InnoDB):
Maintain keys in balanced sorted order across tree nodes. Ideal for equality (=), range queries (<, >, BETWEEN), ORDER BY, and prefix LIKE 'abc%' searches.

2. Hash Indexes:
Map keys using a hash function to fixed buckets. Extremely fast O(1) average lookup for strict equality (=) filters, but cannot accelerate range comparisons or sorting operations.

3. Trade-offs & Write Overhead:
Every INSERT, UPDATE, or DELETE on an indexed column must update both the base table and each associated index structure, increasing write amplification, lock contention, and storage footprint.`,
    codeExample: {
      title: 'Composite B-Tree Index & Query Plan Check',
      language: 'SQL',
      code: `CREATE INDEX idx_orders_customer_created
  ON orders (customer_id, created_at DESC);

EXPLAIN ANALYZE
SELECT id, total_amount
FROM orders
WHERE customer_id = 402
ORDER BY created_at DESC
LIMIT 20;`,
    },
    difficulty: 'intermediate',
    tags: ['Databases', 'SQL', 'Indexing', 'B-Tree', 'Query Optimization'],
    estimatedAnswerTime: '3_5_min',
    includeInInterviewPreparation: true,
    isFeatured: true,
    originalStatus: 'in_review',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Backend Development → SQL → Query Optimization → B-Tree & Hash Indexes',
    ),
  },

  'CNT-1086': {
    kind: 'lesson',
    title: 'JavaScript Event Loop Basics',
    description:
      'Understand how the single-threaded JavaScript runtime coordinates synchronous calls, the microtask queue, and macrotasks without blocking the UI.',
    lessonContentType: 'article',
    durationMinutes: 15,
    sections: [
      {
        id: 'sec-call-stack',
        heading: 'Call Stack vs Task Queues',
        explanation:
          'JavaScript executes synchronous frames on the Call Stack. Once the stack clears, the Event Loop drains every pending Microtask (Promise callbacks, queueMicrotask) before pulling the next Macrotask (setTimeout, I/O callbacks).',
        codeExample: {
          language: 'JavaScript',
          code: `console.log('1: script start');

setTimeout(() => console.log('4: setTimeout macrotask'), 0);

Promise.resolve().then(() => console.log('3: promise microtask'));

console.log('2: script end');`,
          expectedOutput: `1: script start
2: script end
3: promise microtask
4: setTimeout macrotask`,
        },
      },
    ],
    supportingNotes:
      'Keep microtask chains bounded; an infinite microtask loop starves macrotasks and UI rendering.',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Frontend Development → JavaScript → Asynchronous JavaScript → Event Loop & Microtasks',
    ),
  },

  'CNT-1085': {
    kind: 'interview_question',
    questionText:
      'System Design: How would you design a scalable URL Shortener handling 100M daily redirects with sub-20ms latency?',
    detailedAnswer: `Design Requirements & Scale:
Assume read-heavy traffic (~100:1 read-to-write ratio). Focus on low-latency lookups, collision-free short codes, and horizontal scalability.

Core Architecture:
- Write Path: Generate a unique 64-bit ID via distributed sequence/Snowflake service or pre-allocated key-generation ranges, then encode to 7-character Base62 (~3.5 trillion combinations).
- Storage: Partition relational/KV store (e.g., PostgreSQL shard or DynamoDB) keyed on short_code for O(1) lookup with optional TTL expiration.
- Read Path & Caching: Place Redis read-through cache in front of DB (80/20 hot URLs kept in memory) and return HTTP 302 (if click analytics matter) or 301 (for edge CDN caching).
- Analytics Pipeline: Emit click events asynchronously to Kafka / worker consumers so analytics never blocks redirect latency.`,
    codeExample: {
      title: 'Deterministic Base62 Encoder',
      language: 'TypeScript',
      code: `const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function encodeBase62(num: number): string {
  if (num === 0) return ALPHABET[0];
  let value = num;
  let result = '';
  while (value > 0) {
    result = ALPHABET[value % 62] + result;
    value = Math.floor(value / 62);
  }
  return result.padStart(7, '0');
}`,
    },
    difficulty: 'advanced',
    tags: ['System Design', 'Caching', 'Base62', 'Distributed Systems'],
    estimatedAnswerTime: '5_10_min',
    includeInInterviewPreparation: true,
    isFeatured: true,
    originalStatus: 'in_review',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Backend & Architecture → System Design → Distributed Storage → URL Shortening Architecture',
    ),
  },

  'CNT-1084': {
    kind: 'practice_question',
    questionText:
      'What is the output row count when running a LEFT JOIN with an equality filter placed inside the WHERE clause on the right table?',
    questionType: 'output_based',
    difficulty: 'intermediate',
    originalStatus: 'draft',
    codeSnippet: `-- Table users: (1, 'Asha'), (2, 'Rohan'), (3, 'Meera')
-- Table orders: (101, user_id=1, status='paid'), (102, user_id=2, status='pending')

SELECT u.id, o.id AS order_id
FROM users u
LEFT JOIN orders o
  ON u.id = o.user_id
WHERE o.status = 'paid';`,
    expectedOutput: `1 | 101`,
    correctAnswerSummary: 'Returns 1 row: (1, 101).',
    explanation:
      'Filtering o.status = \'paid\' inside WHERE eliminates non-matching NULL rows produced by the LEFT JOIN, effectively turning the query into an INNER JOIN. Placing o.status = \'paid\' in the ON clause preserves unmatched users.',
    hierarchy: parseHierarchyLevels(
      'Working Professional → Software Development → Backend Development → SQL → Joins & Subqueries → Outer Joins',
    ),
  },
};

function buildArchiveLessonPreview(
  record: ReviewQueueRecord,
  hierarchy: ResolvedHierarchyInfo,
): ReviewLessonPreview {
  return {
    kind: 'lesson',
    title: record.contentTitle,
    description: `Structured curriculum lesson covering ${hierarchy.topicName} inside ${hierarchy.subjectName}. Designed to build practical problem-solving intuition and interview readiness.`,
    lessonContentType: 'article',
    durationMinutes: 12 + (getNumericContentSeed(record.contentId) % 14),
    sections: [
      {
        id: `${record.contentId}-sec-1`,
        heading: `Core Concepts: ${hierarchy.topicName}`,
        explanation: `${record.contentTitle} breaks down foundational rules, common edge cases, and practical patterns encountered in ${hierarchy.subjectName} technical interviews.`,
        codeExample: {
          title: `${hierarchy.subjectName} Applied Pattern`,
          language: hierarchy.subjectName.includes('SQL') ? 'SQL' : 'TypeScript',
          code: `// ${record.contentTitle} (${record.contentId})
function evaluateTopic(input: number[]): number {
  let accumulator = 0;
  for (const item of input) {
    accumulator += item;
  }
  return accumulator;
}`,
          expectedOutput: `evaluateTopic([2, 4, 6]) => 12`,
        },
      },
      {
        id: `${record.contentId}-sec-2`,
        heading: 'Key Takeaways & Pitfalls',
        explanation:
          'Verify boundary conditions, memory retention implications, and clean readability before applying this pattern in production or interview coding rounds.',
      },
    ],
    supportingNotes: `Aligned with ${hierarchy.learningPathName} curriculum standards.`,
    hierarchy,
  };
}

function buildArchivePracticePreview(
  record: ReviewQueueRecord,
  hierarchy: ResolvedHierarchyInfo,
): ReviewPracticeQuestionPreview {
  const seed = getNumericContentSeed(record.contentId);
  const typeCycle: PracticeQuestionType[] = [
    'mcq',
    'multiple_select',
    'true_false',
    'coding',
    'output_based',
  ];
  const questionType =
    typeCycle[(seed + Math.floor(seed / 10)) % typeCycle.length];
  const difficulties = ['beginner', 'intermediate', 'advanced'] as const;
  const difficulty = difficulties[seed % difficulties.length];

  switch (questionType) {
    case 'mcq':
      return {
        kind: 'practice_question',
        questionText: `${record.contentTitle}: Which approach provides the optimal worst-case time complexity while preserving correctness?`,
        questionType: 'mcq',
        difficulty,
        originalStatus: record.publicationStatus,
        optionItems: [
          {
            id: 'opt-1',
            text: 'Use an iterative invariant check with bounded extra space.',
            isCorrect: true,
          },
          {
            id: 'opt-2',
            text: 'Re-scan the entire collection on every iteration without caching.',
            isCorrect: false,
          },
          {
            id: 'opt-3',
            text: 'Mutate shared global state across recursive invocations.',
            isCorrect: false,
          },
          {
            id: 'opt-4',
            text: 'Skip empty-input and single-element validation guards.',
            isCorrect: false,
          },
        ],
        correctAnswerSummary: 'Option A',
        explanation: `Applying a single-pass invariant keeps operations predictable and handles edge cases cleanly for ${hierarchy.topicName}.`,
        hierarchy,
      };

    case 'multiple_select':
      return {
        kind: 'practice_question',
        questionText: `${record.contentTitle}: Select ALL practices that are valid when implementing ${hierarchy.topicName}.`,
        questionType: 'multiple_select',
        difficulty,
        originalStatus: record.publicationStatus,
        optionItems: [
          {
            id: 'ms-1',
            text: 'Handle empty inputs and boundary values explicitly.',
            isCorrect: true,
          },
          {
            id: 'ms-2',
            text: 'Preserve deterministic ordering when breaking equal ties.',
            isCorrect: true,
          },
          {
            id: 'ms-3',
            text: 'Assume input arrays are always non-empty and pre-sorted.',
            isCorrect: false,
          },
          {
            id: 'ms-4',
            text: 'Verify asymptotic space bounds alongside time complexity.',
            isCorrect: true,
          },
        ],
        correctAnswerSummary: 'Options A, B, and D',
        explanation:
          'Production-ready and interview-grade solutions validate boundaries, preserve stable tie-breaking, and document time/space trade-offs.',
        hierarchy,
      };

    case 'true_false':
      return {
        kind: 'practice_question',
        questionText: `True or False (${record.contentTitle}): Maintaining loop or type invariants guarantees correctness even on boundary inputs in ${hierarchy.subjectName}.`,
        questionType: 'true_false',
        difficulty,
        originalStatus: record.publicationStatus,
        trueFalseAnswer: 'true',
        correctAnswerSummary: 'True',
        explanation:
          'Explicit invariants establish correctness across base cases, inductive steps, and termination states.',
        hierarchy,
      };

    case 'coding':
      return {
        kind: 'practice_question',
        questionText: `${record.contentTitle}: Implement a function that solves the core ${hierarchy.topicName} problem in O(n) time.`,
        questionType: 'coding',
        difficulty,
        originalStatus: record.publicationStatus,
        programmingLanguage: 'typescript',
        starterCode: `export function solveTask(items: number[]): number {
  // Implement your solution here
  return 0;
}`,
        referenceSolution: `export function solveTask(items: number[]): number {
  if (items.length === 0) return 0;
  let best = items[0];
  for (let i = 1; i < items.length; i += 1) {
    best = Math.max(best, items[i]);
  }
  return best;
}`,
        testCases: [
          {id: 'tc-1', input: '[3, 9, 2, 7]', expectedOutput: '9'},
          {id: 'tc-2', input: '[-5, -1, -8]', expectedOutput: '-1'},
          {id: 'tc-3', input: '[]', expectedOutput: '0'},
        ],
        explanation:
          'Track the running state in a single linear pass rather than sorting first, achieving O(n) time and O(1) auxiliary space.',
        hierarchy,
      };

    case 'output_based':
    default:
      return {
        kind: 'practice_question',
        questionText: `${record.contentTitle}: Determine the exact console output produced by the snippet below.`,
        questionType: 'output_based',
        difficulty,
        originalStatus: record.publicationStatus,
        programmingLanguage: 'javascript',
        codeSnippet: `const values = [10, 20, 30];
const doubled = values.map((n, idx) => n + idx * 5);
console.log(doubled.join(', '));`,
        expectedOutput: '10, 25, 40',
        correctAnswerSummary: '10, 25, 40',
        explanation:
          'Array.prototype.map passes both element value and zero-based index: 10+0=10, 20+5=25, and 30+10=40.',
        hierarchy,
      };
  }
}

function buildArchiveInterviewPreview(
  record: ReviewQueueRecord,
  hierarchy: ResolvedHierarchyInfo,
): ReviewInterviewQuestionPreview {
  const seed = getNumericContentSeed(record.contentId);
  const difficulties = ['beginner', 'intermediate', 'advanced'] as const;
  const times: EstimatedAnswerTime[] = ['1_2_min', '3_5_min', '5_10_min'];

  return {
    kind: 'interview_question',
    questionText: record.contentTitle,
    detailedAnswer: `In technical interviews for ${hierarchy.subjectName}, interviewers evaluate both conceptual precision and architectural trade-offs around ${hierarchy.topicName}.

1. Core Definition & Mechanism:
Explain the fundamental problem ${hierarchy.topicName} solves, how data or control flows step by step, and what guarantees the runtime or protocol provides.

2. Performance & Edge-Case Trade-offs:
Discuss latency, memory footprint, consistency guarantees, and concrete failure modes when scaling under high concurrency or uneven workloads.

3. Real-World Application:
Contrast where this design shines versus simpler alternatives so the interviewer sees pragmatic engineering judgment.`,
    codeExample: {
      title: `${hierarchy.subjectName} Illustration`,
      language: 'TypeScript',
      code: `interface DecisionMatrix {
  topic: string;
  primaryTradeoff: string;
  recommendedContext: string;
}

const summary: DecisionMatrix = {
  topic: '${record.contentTitle.replace(/'/g, '')}',
  primaryTradeoff: 'Predictable correctness vs implementation complexity',
  recommendedContext: '${hierarchy.sectionName}',
};`,
    },
    difficulty: difficulties[seed % difficulties.length],
    tags: [hierarchy.subjectName, hierarchy.sectionName, 'Architecture'],
    estimatedAnswerTime: times[seed % times.length],
    includeInInterviewPreparation: true,
    isFeatured: seed % 2 === 0,
    originalStatus: record.publicationStatus,
    hierarchy,
  };
}

export function resolveReviewContentPreview(
  record: ReviewQueueRecord,
): ReviewContentPreviewData {
  const primary = PRIMARY_CONTENT_PREVIEWS[record.contentId];
  if (primary) {
    return primary;
  }

  const hierarchy = parseHierarchyLevels(record.targetHierarchy);
  switch (record.contentType) {
    case 'lesson':
      return buildArchiveLessonPreview(record, hierarchy);
    case 'practice_question':
      return buildArchivePracticePreview(record, hierarchy);
    case 'interview_question':
      return buildArchiveInterviewPreview(record, hierarchy);
  }
}

export function buildInitialReviewNotes(
  record: ReviewQueueRecord,
): ReviewNote[] {
  const notes: ReviewNote[] = [];

  if (record.rejectionReason) {
    notes.push({
      id: `note-${record.contentId}-reject`,
      reviewId: record.id,
      reviewerName: record.reviewerName ?? 'Admin',
      text: record.rejectionReason,
      createdAt: record.reviewedAt ?? record.submittedAt,
      action: 'reject',
    });
  } else if (record.reviewNotes) {
    notes.push({
      id: `note-${record.contentId}-1`,
      reviewId: record.id,
      reviewerName: record.reviewerName ?? 'Admin',
      text: record.reviewNotes,
      createdAt: record.reviewedAt ?? record.submittedAt,
      action:
        record.reviewStatus === 'approved'
          ? 'approve'
          : record.reviewStatus === 'in_review'
            ? 'start_review'
            : undefined,
    });
  }

  return notes;
}

export function buildInitialReviewHistory(
  record: ReviewQueueRecord,
): ReviewHistoryEvent[] {
  const submittedMs = Date.parse(record.submittedAt);
  const safeSubmittedMs = Number.isNaN(submittedMs) ? Date.now() : submittedMs;

  const events: ReviewHistoryEvent[] = [
    {
      id: `hist-${record.contentId}-submitted`,
      reviewId: record.id,
      action: 'submitted',
      actorName: record.submittedByName,
      createdAt: record.submittedAt,
      description:
        record.source === 'bulk_import'
          ? 'Submitted via Bulk Content Import for editorial review.'
          : 'Submitted manually for editorial review.',
    },
  ];

  if (record.reviewStatus !== 'pending') {
    const startIso = new Date(safeSubmittedMs + 45 * 60 * 1000).toISOString();
    events.push({
      id: `hist-${record.contentId}-started`,
      reviewId: record.id,
      action: 'start_review',
      actorName: record.reviewerName ?? 'Admin',
      createdAt: startIso,
      description: 'Assigned reviewer began inspecting submitted content.',
    });
  }

  if (record.reviewStatus === 'approved') {
    events.push({
      id: `hist-${record.contentId}-approved`,
      reviewId: record.id,
      action: 'approve',
      actorName: record.reviewerName ?? 'Admin',
      createdAt:
        record.reviewedAt ??
        new Date(safeSubmittedMs + 2 * 60 * 60 * 1000).toISOString(),
      description:
        record.reviewNotes ??
        'Marked Approved after quality verification. Publication remains separate.',
    });
  }

  if (record.reviewStatus === 'rejected') {
    events.push({
      id: `hist-${record.contentId}-rejected`,
      reviewId: record.id,
      action: 'reject',
      actorName: record.reviewerName ?? 'Admin',
      createdAt:
        record.reviewedAt ??
        new Date(safeSubmittedMs + 2 * 60 * 60 * 1000).toISOString(),
      description:
        record.rejectionReason ?? 'Rejected with feedback for author revision.',
    });
  }

  return events;
}
