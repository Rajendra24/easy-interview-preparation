import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import {
  ADMIN_LEARNING_PATHS_MOCK_DATA,
  resolveLearningPaths,
} from '@/data/adminLearningPaths';
import {
  ADMIN_LESSON_SECTIONS_MOCK_DATA,
  ADMIN_LESSON_TOPICS_MOCK_DATA,
} from '@/data/adminLessons';
import {
  ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA,
  ADMIN_SUBJECTS_MOCK_DATA,
} from '@/data/adminSubjects';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  AddInterviewQuestionFormData,
  EstimatedAnswerTime,
  InterviewQuestion,
  InterviewQuestionDifficulty,
  InterviewQuestionDifficultyFilter,
  InterviewQuestionStatusFilter,
  ResolvedInterviewQuestion,
} from '@/types/adminInterviewQuestions';

const RESOLVED_LEARNING_PATHS = resolveLearningPaths(
  ADMIN_LEARNING_PATHS_MOCK_DATA,
);

const LEARNING_PATH_BY_ID = new Map(
  RESOLVED_LEARNING_PATHS.map((path) => [path.id, path]),
);

const SUBJECT_BY_ID = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject]),
);

const SECTION_BY_ID = new Map(
  ADMIN_LESSON_SECTIONS_MOCK_DATA.map((section) => [section.id, section]),
);

const TOPIC_BY_ID = new Map(
  ADMIN_LESSON_TOPICS_MOCK_DATA.map((topic) => [topic.id, topic]),
);

const SECTIONS_BY_PATH_SUBJECT = new Map<string, string[]>();
for (const section of ADMIN_LESSON_SECTIONS_MOCK_DATA) {
  const key = `${section.learningPathId}::${section.subjectId}`;
  const list = SECTIONS_BY_PATH_SUBJECT.get(key) ?? [];
  list.push(section.id);
  SECTIONS_BY_PATH_SUBJECT.set(key, list);
}

const TOPICS_BY_SECTION = new Map<string, string[]>();
for (const topic of ADMIN_LESSON_TOPICS_MOCK_DATA) {
  const list = TOPICS_BY_SECTION.get(topic.sectionId) ?? [];
  list.push(topic.id);
  TOPICS_BY_SECTION.set(topic.sectionId, list);
}

export const INTERVIEW_QUESTION_DIFFICULTY_ORDER: Record<
  InterviewQuestionDifficulty,
  number
> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export const ADMIN_INTERVIEW_CATEGORY_FILTER_OPTIONS = [
  {value: 'all', label: 'All Categories'},
  ...ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  })),
];

export const ADMIN_INTERVIEW_DIFFICULTY_FILTER_OPTIONS: Array<{
  value: InterviewQuestionDifficultyFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Difficulties'},
  {value: 'beginner', label: 'Beginner'},
  {value: 'intermediate', label: 'Intermediate'},
  {value: 'advanced', label: 'Advanced'},
];

export const ADMIN_INTERVIEW_STATUS_FILTER_OPTIONS: Array<{
  value: InterviewQuestionStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'published', label: 'Published'},
  {value: 'draft', label: 'Draft'},
  {value: 'in_review', label: 'In Review'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_INTERVIEW_PAGE_SIZE_OPTIONS = [
  {value: '10', label: '10'},
  {value: '20', label: '20'},
  {value: '50', label: '50'},
] as const;

function findSectionAndTopic(
  learningPathId: string,
  subjectId: string,
  seed: number,
): {sectionId?: string; topicId?: string} {
  const secIds = SECTIONS_BY_PATH_SUBJECT.get(
    `${learningPathId}::${subjectId}`,
  );
  if (!secIds || secIds.length === 0) return {};
  const sectionId = secIds[seed % secIds.length];
  const topicIds = TOPICS_BY_SECTION.get(sectionId);
  const topicId =
    topicIds && topicIds.length > 0
      ? topicIds[seed % topicIds.length]
      : undefined;
  return {sectionId, topicId};
}

interface InterviewTemplate {
  questionText: string;
  answer: string;
  difficulty: InterviewQuestionDifficulty;
  tags: string[];
}

const INTERVIEW_TEMPLATES_BY_SUBJECT: Record<string, InterviewTemplate[]> = {
  'subject-009': [
    {
      questionText: 'How does React reconciliation and the Fiber architecture improve UI responsiveness?',
      answer:
        'React Fiber breaks rendering work into incremental units that can be paused, prioritized, and resumed so high-priority updates like user input stay smooth.',
      difficulty: 'advanced',
      tags: ['React', 'Fiber', 'Reconciliation', 'Frontend'],
    },
    {
      questionText: 'When should you use useMemo and useCallback in React, and when can they hurt performance?',
      answer:
        'Use them to stabilize referential equality for memoized children or expensive derived calculations; overusing them adds memory and dependency comparison overhead.',
      difficulty: 'intermediate',
      tags: ['React', 'Hooks', 'Performance'],
    },
    {
      questionText: 'Explain controlled vs uncontrolled components in React forms.',
      answer:
        'Controlled components store form state in React state via value/onChange, while uncontrolled components rely on the DOM and refs to read input values on demand.',
      difficulty: 'beginner',
      tags: ['React', 'Forms', 'State'],
    },
  ],
  'subject-002': [
    {
      questionText: 'Explain the JavaScript event loop, microtask queue, and macrotask queue.',
      answer:
        'After the call stack clears, the runtime drains all queued microtasks (Promises, queueMicrotask) before executing the next macrotask (setTimeout, I/O callbacks).',
      difficulty: 'intermediate',
      tags: ['JavaScript', 'Event Loop', 'Async'],
    },
    {
      questionText: 'How does prototypal inheritance work in JavaScript?',
      answer:
        'Objects delegate property lookups along an internal [[Prototype]] chain until the property is found or null is reached.',
      difficulty: 'intermediate',
      tags: ['JavaScript', 'Prototypes', 'OOP'],
    },
    {
      questionText: 'What is hoisting in JavaScript and how does the Temporal Dead Zone affect let and const?',
      answer:
        'Declarations are registered during compilation; var initializes to undefined, whereas let and const stay uninitialized in the Temporal Dead Zone until execution reaches them.',
      difficulty: 'beginner',
      tags: ['JavaScript', 'Scope', 'Hoisting'],
    },
  ],
  'subject-003': [
    {
      questionText: 'Compare hash tables and balanced binary search trees for lookup, insertion, and range queries.',
      answer:
        'Hash tables offer O(1) average lookup/insert without ordering, whereas balanced BSTs guarantee O(log n) worst-case operations and support ordered range queries.',
      difficulty: 'intermediate',
      tags: ['Data Structures', 'Hashing', 'BST'],
    },
    {
      questionText: 'How would you design an LRU Cache with O(1) get and put operations?',
      answer:
        'Combine a hash map for O(1) key-to-node lookup with a doubly linked list to promote recently used nodes and evict the tail in O(1) time.',
      difficulty: 'advanced',
      tags: ['Data Structures', 'LRU Cache', 'System Design'],
    },
  ],
  'subject-012': [
    {
      questionText: 'Explain the difference between clustered and non-clustered indexes in SQL databases.',
      answer:
        'A clustered index determines the physical storage order of table rows (one per table), while non-clustered indexes store pointers to data rows and allow multiple indexes.',
      difficulty: 'intermediate',
      tags: ['SQL', 'Indexing', 'Database'],
    },
    {
      questionText: 'What are SQL window functions and how do they differ from GROUP BY?',
      answer:
        'Window functions compute aggregates across partitions without collapsing individual rows, whereas GROUP BY reduces each group into a single summary row.',
      difficulty: 'advanced',
      tags: ['SQL', 'Window Functions', 'Analytics'],
    },
  ],
  'subject-011': [
    {
      questionText: 'How does Node.js handle concurrency with a single-threaded event loop?',
      answer:
        'Node.js delegates non-blocking I/O to the OS kernel and libuv thread pool, executing JavaScript callbacks on the main thread when operations complete.',
      difficulty: 'intermediate',
      tags: ['Node.js', 'Backend', 'Event Loop'],
    },
    {
      questionText: 'How do you design idempotent REST API endpoints for payment or order processing?',
      answer:
        'Require clients to send an Idempotency-Key header, store processed key outcomes atomically with the transaction, and replay the saved response on retries.',
      difficulty: 'advanced',
      tags: ['Node.js', 'Backend', 'REST API', 'System Design'],
    },
  ],
  'subject-019': [
    {
      questionText: 'Explain how Garbage Collection works in the Java Virtual Machine (JVM).',
      answer:
        'The JVM reclaims unreachable heap objects using generational collectors (Young/Old regions) with mark-sweep-compact or concurrent collectors like G1 and ZGC.',
      difficulty: 'advanced',
      tags: ['Java', 'JVM', 'Memory Management'],
    },
    {
      questionText: 'What is the difference between HashMap and ConcurrentHashMap in Java?',
      answer:
        'HashMap is not thread-safe and allows null keys/values, while ConcurrentHashMap supports safe concurrent access using fine-grained bucket synchronization and disallows nulls.',
      difficulty: 'intermediate',
      tags: ['Java', 'Collections', 'Concurrency'],
    },
  ],
  'subject-014': [
    {
      questionText: 'Explain ACID properties and transaction isolation levels in DBMS.',
      answer:
        'ACID guarantees Atomicity, Consistency, Isolation, and Durability; isolation levels trade concurrency against anomalies like dirty reads, non-repeatable reads, and phantoms.',
      difficulty: 'intermediate',
      tags: ['DBMS', 'Transactions', 'System Design'],
    },
    {
      questionText: 'When should you choose horizontal sharding versus vertical partitioning in a high-scale database?',
      answer:
        'Vertical partitioning splits columns/tables by access pattern, whereas horizontal sharding distributes rows across nodes when a single server cannot hold write throughput or storage.',
      difficulty: 'advanced',
      tags: ['System Design', 'Database', 'Scalability'],
    },
  ],
  'subject-016': [
    {
      questionText: 'Walk through what happens step-by-step when you type a URL into a browser and press Enter.',
      answer:
        'The browser resolves DNS, establishes TCP and TLS handshakes, sends an HTTP request, receives the response, parses HTML/CSS/JS, and renders pixels to the screen.',
      difficulty: 'intermediate',
      tags: ['Networking', 'HTTP', 'DNS', 'Security'],
    },
    {
      questionText: 'How does HTTPS protect data in transit using TLS handshakes and symmetric encryption?',
      answer:
        'TLS uses asymmetric cryptography and certificates to verify server identity and negotiate shared session keys, then encrypts bulk traffic efficiently with symmetric ciphers.',
      difficulty: 'intermediate',
      tags: ['Security', 'HTTPS', 'Networking'],
    },
  ],
};

function buildGenericInterviewTemplate(
  subjectName: string,
  pathName: string,
  topicName: string,
  variantIndex: number,
  difficulty: InterviewQuestionDifficulty,
): InterviewTemplate {
  const mode = variantIndex % 4;
  switch (mode) {
    case 0:
      return {
        questionText: `Explain the core principles of ${topicName} in ${subjectName} with a real-world example.`,
        answer: `Discuss how ${topicName} solves practical ${subjectName} engineering problems in ${pathName}, including trade-offs, edge cases, and best practices.`,
        difficulty,
        tags: [subjectName, topicName, pathName],
      };
    case 1:
      return {
        questionText: `What common mistakes do candidates make when applying ${topicName} in ${subjectName}?`,
        answer: `Highlight subtle pitfalls in ${topicName}, explain how to diagnose them quickly, and describe idiomatic patterns used in production ${subjectName} systems.`,
        difficulty,
        tags: [subjectName, topicName, 'Best Practices'],
      };
    case 2:
      return {
        questionText: `How would you optimize performance and maintainability for ${topicName} in ${subjectName}?`,
        answer: `Cover profiling, complexity trade-offs, clean abstractions, and scalable architecture approaches relevant to ${topicName} in ${subjectName}.`,
        difficulty,
        tags: [subjectName, 'Performance', topicName],
      };
    default:
      return {
        questionText: `Compare alternative approaches to ${topicName} in ${subjectName} and justify when to choose each.`,
        answer: `Contrast simplicity, runtime efficiency, and long-term extensibility across approaches for ${topicName} within ${pathName}.`,
        difficulty,
        tags: [subjectName, 'Architecture', topicName],
      };
  }
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatDeterministicTimestamp(offsetMinutesFromAnchor: number): {
  label: string;
  order: number;
} {
  // Anchor strictly before Question 10 (Jan 08, 2025, 10:15 AM)
  const anchorMs = Date.UTC(2025, 0, 8, 9, 40, 0);
  const ts = anchorMs - offsetMinutesFromAnchor * 60 * 1000;
  const date = new Date(ts);
  const month = MONTH_NAMES[date.getUTCMonth()];
  const day = String(date.getUTCDate()).padStart(2, '0');
  const year = date.getUTCFullYear();
  const hours24 = date.getUTCHours();
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = String(hours24 % 12 === 0 ? 12 : hours24 % 12).padStart(
    2,
    '0',
  );

  return {
    label: `${month} ${day}, ${year}, ${hours12}:${minutes} ${ampm}`,
    order: ts,
  };
}

/**
 * Deterministically builds exactly 856 Interview Question records:
 * - Published: 612 (71.5%)
 * - Draft:     118 (13.8%)
 * - In Review:  82 (9.6%)
 * - Archived:   44 (5.1%)
 * Total = 856 — leading with the 10 representative Interview Questions on Page 1.
 * Every record uses valid existing Subject IDs and LearningPathSubject mappings.
 */
function buildInterviewQuestionsDataset(): InterviewQuestion[] {
  const primaryQuestions: InterviewQuestion[] = [
    {
      id: 'iq-0001',
      questionText: 'Explain the Virtual DOM in React.',
      answer:
        'The Virtual DOM is an in-memory lightweight representation of the real DOM. When state changes, React builds a new virtual tree, diffs it against the previous snapshot (reconciliation), and batches only the minimal real DOM updates needed.',
      learningPathId: 'path-005',
      subjectId: 'subject-009',
      ...findSectionAndTopic('path-005', 'subject-009', 0),
      difficulty: 'beginner',
      status: 'published',
      tags: ['React', 'Virtual DOM', 'Reconciliation', 'Frontend'],
      createdAt: 'Jan 05, 2025, 10:00 AM',
      updatedAt: 'Jan 16, 2025, 04:20 PM',
      updatedAtOrder: Date.UTC(2025, 0, 16, 16, 20),
    },
    {
      id: 'iq-0002',
      questionText: 'What are the key features of JavaScript ES6?',
      answer:
        'Key ES6 (ECMAScript 2015) features include block-scoped let/const, arrow functions, template literals, destructuring, default/rest/spread parameters, classes, ES modules, Promises, Map/Set, and Symbols.',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 0),
      difficulty: 'intermediate',
      status: 'published',
      tags: ['JavaScript', 'ES6', 'Modern JS'],
      createdAt: 'Jan 05, 2025, 01:30 PM',
      updatedAt: 'Jan 15, 2025, 11:11 AM',
      updatedAtOrder: Date.UTC(2025, 0, 15, 11, 11),
    },
    {
      id: 'iq-0003',
      questionText: 'Explain the difference between let, const and var.',
      answer:
        'var is function-scoped and hoisted with an undefined initialization; let and const are block-scoped and stay in the Temporal Dead Zone until declared. const forbids reassignment of the binding while still allowing mutation of object/array properties.',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 0),
      difficulty: 'beginner',
      status: 'in_review',
      tags: ['JavaScript', 'Scope', 'Variables'],
      createdAt: 'Jan 06, 2025, 09:15 AM',
      updatedAt: 'Jan 14, 2025, 06:30 PM',
      updatedAtOrder: Date.UTC(2025, 0, 14, 18, 30),
    },
    {
      id: 'iq-0004',
      questionText: 'What is a closure in JavaScript? Provide an example.',
      answer:
        'A closure is formed when a function retains access to variables from its enclosing lexical scope even after the outer function has returned. Common uses include private counters, function factories, and memoization.',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 1),
      difficulty: 'intermediate',
      status: 'draft',
      tags: ['JavaScript', 'Closures', 'Lexical Scope'],
      createdAt: 'Jan 06, 2025, 11:45 AM',
      updatedAt: 'Jan 12, 2025, 02:15 PM',
      updatedAtOrder: Date.UTC(2025, 0, 12, 14, 15),
    },
    {
      id: 'iq-0005',
      questionText: 'How does useEffect work in React?',
      answer:
        'useEffect synchronizes a component with external systems after React commits DOM updates. Its dependency array controls when the effect re-runs, and returning a cleanup function prevents stale listeners, timers, or subscriptions.',
      learningPathId: 'path-005',
      subjectId: 'subject-009',
      ...findSectionAndTopic('path-005', 'subject-009', 1),
      difficulty: 'beginner',
      status: 'published',
      tags: ['React', 'Hooks', 'useEffect'],
      createdAt: 'Jan 06, 2025, 04:00 PM',
      updatedAt: 'Jan 12, 2025, 09:40 AM',
      updatedAtOrder: Date.UTC(2025, 0, 12, 9, 40),
    },
    {
      id: 'iq-0006',
      questionText: 'Explain the time complexity of common sorting algorithms.',
      answer:
        'Merge Sort runs in O(n log n) in all cases with O(n) extra space; Quick Sort averages O(n log n) in-place with O(n^2) worst case; Heap Sort guarantees O(n log n) with O(1) auxiliary space; Insertion Sort is O(n) on nearly sorted inputs and O(n^2) worst case.',
      learningPathId: 'path-002',
      subjectId: 'subject-003',
      ...findSectionAndTopic('path-002', 'subject-003', 0),
      difficulty: 'advanced',
      status: 'published',
      tags: ['Data Structures', 'Algorithms', 'Sorting', 'Complexity'],
      createdAt: 'Jan 07, 2025, 08:30 AM',
      updatedAt: 'Jan 11, 2025, 05:25 PM',
      updatedAtOrder: Date.UTC(2025, 0, 11, 17, 25),
    },
    {
      id: 'iq-0007',
      questionText:
        'What is an index in a database? How does it improve performance?',
      answer:
        'A database index is an auxiliary lookup structure (typically a B-Tree or Hash index) that lets the query engine locate matching rows in logarithmic time instead of scanning the entire table, at the cost of extra storage and write overhead.',
      learningPathId: 'path-009',
      subjectId: 'subject-012',
      ...findSectionAndTopic('path-009', 'subject-012', 0),
      difficulty: 'intermediate',
      status: 'published',
      tags: ['SQL', 'Database', 'Indexing', 'Performance'],
      createdAt: 'Jan 07, 2025, 11:00 AM',
      updatedAt: 'Jan 10, 2025, 03:40 PM',
      updatedAtOrder: Date.UTC(2025, 0, 10, 15, 40),
    },
    {
      id: 'iq-0008',
      questionText: 'Design a URL shortener system (System Design).',
      answer:
        'Cover functional/non-functional requirements, base62 key generation (counter/KGS vs hashing with collision handling), read-heavy caching with Redis, partitioned key-value/relational storage, 301 vs 302 redirects, rate limiting, and analytics pipelines.',
      learningPathId: 'path-009',
      subjectId: 'subject-014',
      ...findSectionAndTopic('path-009', 'subject-014', 0),
      difficulty: 'advanced',
      status: 'in_review',
      tags: ['System Design', 'Database', 'Caching', 'Scalability'],
      createdAt: 'Jan 07, 2025, 02:20 PM',
      updatedAt: 'Jan 09, 2025, 11:05 AM',
      updatedAtOrder: Date.UTC(2025, 0, 9, 11, 5),
    },
    {
      id: 'iq-0009',
      questionText: 'Explain RESTful APIs and their key principles.',
      answer:
        'REST (Representational State Transfer) models resources via URIs and standard HTTP verbs (GET, POST, PUT, PATCH, DELETE) following statelessness, uniform interface, cacheability, client-server separation, and layered system constraints.',
      learningPathId: 'path-009',
      subjectId: 'subject-011',
      ...findSectionAndTopic('path-009', 'subject-011', 0),
      difficulty: 'intermediate',
      status: 'draft',
      tags: ['Backend', 'Node.js', 'REST API', 'HTTP'],
      createdAt: 'Jan 07, 2025, 05:10 PM',
      updatedAt: 'Jan 08, 2025, 07:20 PM',
      updatedAtOrder: Date.UTC(2025, 0, 8, 19, 20),
    },
    {
      id: 'iq-0010',
      questionText:
        'What is the difference between authentication and authorization?',
      answer:
        'Authentication verifies who a user is (e.g., credentials, OAuth, MFA, session/JWT verification), whereas authorization determines what resources and actions an authenticated identity is permitted to access (e.g., RBAC, ABAC, scopes).',
      learningPathId: 'path-002',
      subjectId: 'subject-016',
      ...findSectionAndTopic('path-002', 'subject-016', 0),
      difficulty: 'beginner',
      status: 'published',
      tags: ['Security', 'Authentication', 'Authorization', 'Networking'],
      createdAt: 'Jan 08, 2025, 07:45 AM',
      updatedAt: 'Jan 08, 2025, 10:15 AM',
      updatedAtOrder: Date.UTC(2025, 0, 8, 10, 15),
    },
  ];

  // Exact remaining status counts so total dataset = 856:
  // Published: 612 (6 primary + 606 generated)
  // Draft:     118 (2 primary + 116 generated)
  // In Review:  82 (2 primary +  80 generated)
  // Archived:   44 (0 primary +  44 generated)
  const remainingTotal = 846;
  const remainingCounts: Record<ContentStatus, number> = {
    published: 606,
    draft: 116,
    in_review: 80,
    archived: 44,
  };

  const validMappings = ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA.filter(
    (mapping) =>
      LEARNING_PATH_BY_ID.has(mapping.learningPathId) &&
      SUBJECT_BY_ID.has(mapping.subjectId),
  );

  const difficulties: InterviewQuestionDifficulty[] = [
    'beginner',
    'intermediate',
    'advanced',
    'intermediate',
    'beginner',
  ];

  const generated: InterviewQuestion[] = [];

  for (let i = 0; i < remainingTotal; i += 1) {
    let status: ContentStatus = 'published';
    if (i % 19 === 11 && remainingCounts.archived > 0) {
      status = 'archived';
    } else if (i % 10 === 4 && remainingCounts.in_review > 0) {
      status = 'in_review';
    } else if (i % 7 === 2 && remainingCounts.draft > 0) {
      status = 'draft';
    } else if (remainingCounts.published > 0) {
      status = 'published';
    } else if (remainingCounts.draft > 0) {
      status = 'draft';
    } else if (remainingCounts.in_review > 0) {
      status = 'in_review';
    } else {
      status = 'archived';
    }
    remainingCounts[status] -= 1;

    const mapping = validMappings[i % validMappings.length];
    const cycle = Math.floor(i / validMappings.length);
    const resolvedPath = LEARNING_PATH_BY_ID.get(mapping.learningPathId)!;
    const subject = SUBJECT_BY_ID.get(mapping.subjectId)!;
    const {sectionId, topicId} = findSectionAndTopic(
      mapping.learningPathId,
      mapping.subjectId,
      i,
    );
    const topicName =
      (topicId ? TOPIC_BY_ID.get(topicId)?.name : undefined) ??
      (sectionId ? SECTION_BY_ID.get(sectionId)?.name : undefined) ??
      'Core Concepts';

    const subjectTemplates = INTERVIEW_TEMPLATES_BY_SUBJECT[subject.id];
    const fallbackDifficulty = difficulties[i % difficulties.length];

    const template = subjectTemplates
      ? subjectTemplates[cycle % subjectTemplates.length]
      : buildGenericInterviewTemplate(
          subject.name,
          resolvedPath.name,
          topicName,
          i,
          fallbackDifficulty,
        );

    const editionSuffix =
      cycle >= (subjectTemplates ? subjectTemplates.length : 4)
        ? ` [Round ${cycle + 1}]`
        : '';

    const timestamp = formatDeterministicTimestamp((i + 1) * 43);
    const seq = i + 11; // iq-0011 .. iq-0856

    generated.push({
      id: `iq-${String(seq).padStart(4, '0')}`,
      questionText: `${template.questionText}${editionSuffix}`,
      answer: template.answer,
      learningPathId: mapping.learningPathId,
      subjectId: mapping.subjectId,
      sectionId,
      topicId,
      difficulty: subjectTemplates ? template.difficulty : fallbackDifficulty,
      status,
      tags: template.tags,
      createdAt: timestamp.label,
      updatedAt: timestamp.label,
      updatedAtOrder: timestamp.order,
    });
  }

  return [...primaryQuestions, ...generated];
}

export const ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA: InterviewQuestion[] =
  buildInterviewQuestionsDataset();

/**
 * Resolves InterviewQuestion records with derived Category, Subcategory,
 * Learning Path, Subject, Section, and Topic names using stable IDs.
 */
export function resolveInterviewQuestions(
  questions: InterviewQuestion[],
): ResolvedInterviewQuestion[] {
  return questions.map((question) => {
    const learningPath = LEARNING_PATH_BY_ID.get(question.learningPathId);
    const subject = SUBJECT_BY_ID.get(question.subjectId);
    const section = question.sectionId
      ? SECTION_BY_ID.get(question.sectionId)
      : undefined;
    const topic = question.topicId
      ? TOPIC_BY_ID.get(question.topicId)
      : undefined;

    return {
      ...question,
      categoryId: learningPath?.categoryId ?? '',
      categoryName: learningPath?.categoryName ?? 'Unknown Category',
      subcategoryId: learningPath?.subcategoryId ?? '',
      subcategoryName: learningPath?.subcategoryName ?? 'Unknown Subcategory',
      learningPathName: learningPath?.name ?? 'Unknown Learning Path',
      subjectName: subject?.name ?? 'Unknown Subject',
      sectionName: section?.name,
      topicName: topic?.name,
    };
  });
}

/**
 * Cascading filter option builder:
 * Category -> Learning Path (via Subcategory->Category relation) -> Subject (valid LearningPathSubject mappings).
 */
export function getInterviewQuestionFilterOptions(selection: {
  categoryId: string;
  learningPathId: string;
}) {
  const eligiblePaths = RESOLVED_LEARNING_PATHS.filter((path) => {
    if (
      selection.categoryId !== 'all' &&
      path.categoryId !== selection.categoryId
    ) {
      return false;
    }
    return true;
  });

  const learningPathOptions = [
    {value: 'all', label: 'All Learning Paths'},
    ...eligiblePaths.map((path) => ({
      value: path.id,
      label: path.name,
    })),
  ];

  const scopedPathIds = new Set(
    selection.learningPathId !== 'all'
      ? [selection.learningPathId]
      : eligiblePaths.map((path) => path.id),
  );

  const mappedSubjectIds = new Set<string>();
  for (const mapping of ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA) {
    if (scopedPathIds.has(mapping.learningPathId)) {
      mappedSubjectIds.add(mapping.subjectId);
    }
  }

  const eligibleSubjects = ADMIN_SUBJECTS_MOCK_DATA.filter((subject) =>
    mappedSubjectIds.has(subject.id),
  );

  const subjectOptions = [
    {value: 'all', label: 'All Subjects'},
    ...eligibleSubjects.map((subject) => ({
      value: subject.id,
      label: subject.name,
    })),
  ];

  return {
    learningPathOptions,
    subjectOptions,
    eligibleLearningPathIds: new Set(eligiblePaths.map((path) => path.id)),
    eligibleSubjectIds: mappedSubjectIds,
  };
}

export const INTERVIEW_QUESTION_TEXT_MIN_LENGTH = 10;
export const INTERVIEW_QUESTION_TEXT_MAX_LENGTH = 500;
export const INTERVIEW_ANSWER_MIN_LENGTH = 30;
export const INTERVIEW_ANSWER_MAX_LENGTH = 5000;
export const INTERVIEW_TAGS_MAX_COUNT = 10;

export const ADMIN_INTERVIEW_FORM_DIFFICULTY_OPTIONS: Array<{
  value: InterviewQuestionDifficulty;
  label: string;
}> = [
  {value: 'beginner', label: 'Beginner'},
  {value: 'intermediate', label: 'Intermediate'},
  {value: 'advanced', label: 'Advanced'},
];

export const ADMIN_INTERVIEW_FORM_STATUS_OPTIONS: Array<{
  value: ContentStatus;
  label: string;
}> = [
  {value: 'draft', label: 'Draft'},
  {value: 'in_review', label: 'In Review'},
  {value: 'published', label: 'Published'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_INTERVIEW_ESTIMATED_TIME_OPTIONS: Array<{
  value: EstimatedAnswerTime;
  label: string;
}> = [
  {value: 'under_1_min', label: 'Less than 1 minute'},
  {value: '1_2_min', label: '1–2 minutes'},
  {value: '3_5_min', label: '3–5 minutes'},
  {value: '5_10_min', label: '5–10 minutes'},
  {value: 'over_10_min', label: 'More than 10 minutes'},
];

const SUPPORTED_ESTIMATED_TIMES = new Set<string>(
  ADMIN_INTERVIEW_ESTIMATED_TIME_OPTIONS.map((item) => item.value),
);

export function isValidEstimatedAnswerTime(
  value: string,
): value is EstimatedAnswerTime {
  return SUPPORTED_ESTIMATED_TIMES.has(value);
}

export const ADMIN_INTERVIEW_KEY_GUIDELINES = [
  'Select the correct hierarchy (Category → Topic).',
  'Write a clear and concise interview question (max 500 characters).',
  'Provide a detailed and easy-to-understand answer with examples if possible.',
  'Add relevant tags/keywords (optional).',
  'Choose an appropriate difficulty level.',
  'Set the initial status (Draft, In Review, or Published).',
] as const;

export function createInitialAddInterviewQuestionForm(): AddInterviewQuestionFormData {
  return {
    categoryId: '',
    subcategoryId: '',
    learningPathId: '',
    subjectId: '',
    sectionId: '',
    topicId: '',
    difficulty: 'beginner',
    status: 'draft',
    questionText: '',
    answer: '',
    tags: [],
    estimatedAnswerTime: '1_2_min',
    includeInInterviewPreparation: true,
    isFeatured: false,
  };
}

/**
 * Computes meaningful text length for an interview answer by stripping
 * HTML tags, markdown formatting markers, and collapsing whitespace so
 * empty formatting or tags never satisfy minimum content validation.
 */
export function getMeaningfulInterviewAnswerLength(raw: string): number {
  const withoutHtml = raw.replace(/<[^>]*>/g, ' ');
  const withoutMarkdownTokens = withoutHtml
    .replace(/```[a-zA-Z0-9_-]*\n?/g, ' ')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/(^|\n)\s*(#{1,6}\s+|>\s+|-\s+|\d+\.\s+)/g, '$1')
    .replace(/(\*\*|__|~~|[*`])/g, '');
  return withoutMarkdownTokens.replace(/\s+/g, ' ').trim().length;
}

export const ADMIN_INTERVIEW_EDIT_QUICK_NOTES = [
  'You can update the hierarchy, question, answer and other details as needed.',
  'Ensure the answer is clear, accurate and interview-focused.',
  'Updating the status will control its visibility in the application.',
] as const;

const INTERVIEW_QUESTION_BY_ID = new Map(
  ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA.map((question) => [
    question.id,
    question,
  ]),
);

/**
 * Looks up an exact Interview Question by stable ID and resolves its full
 * learning hierarchy. Returns null for unknown IDs (never falls back silently).
 */
export function getResolvedInterviewQuestionById(
  questionId: string,
): ResolvedInterviewQuestion | null {
  const found = INTERVIEW_QUESTION_BY_ID.get(questionId);
  if (!found) return null;
  return resolveInterviewQuestions([found])[0] ?? null;
}

/**
 * Builds the prefilled Edit Interview Question form state from a resolved
 * Interview Question record using stable IDs and cloned arrays.
 */
export function buildEditInterviewQuestionForm(
  record: ResolvedInterviewQuestion,
): AddInterviewQuestionFormData {
  return {
    categoryId: record.categoryId,
    subcategoryId: record.subcategoryId,
    learningPathId: record.learningPathId,
    subjectId: record.subjectId,
    sectionId: record.sectionId ?? '',
    topicId: record.topicId ?? '',
    difficulty: record.difficulty,
    status: record.status,
    questionText: record.questionText,
    answer: record.answer ?? '',
    tags: record.tags ? [...record.tags] : [],
    estimatedAnswerTime: record.estimatedAnswerTime ?? '1_2_min',
    includeInInterviewPreparation:
      record.includeInInterviewPreparation ?? true,
    isFeatured: record.isFeatured ?? false,
  };
}
