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
  AddPracticeQuestionFormData,
  CodingTestCase,
  EditPracticeQuestionFormData,
  PracticeQuestion,
  PracticeQuestionDifficulty,
  PracticeQuestionDifficultyFilter,
  PracticeQuestionStatusFilter,
  PracticeQuestionType,
  PracticeQuestionTypeFilter,
  ProgrammingLanguageId,
  QuestionOption,
  ResolvedPracticeQuestion,
} from '@/types/adminPracticeQuestions';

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

export const PRACTICE_QUESTION_TYPE_LABELS: Record<
  PracticeQuestionType,
  string
> = {
  mcq: 'MCQ',
  multiple_select: 'Multiple Select',
  true_false: 'True/False',
  coding: 'Coding',
  output_based: 'Output Based',
};

export const PRACTICE_QUESTION_DIFFICULTY_LABELS: Record<
  PracticeQuestionDifficulty,
  string
> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const PRACTICE_QUESTION_DIFFICULTY_ORDER: Record<
  PracticeQuestionDifficulty,
  number
> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export const ADMIN_QUESTION_CATEGORY_FILTER_OPTIONS = [
  {value: 'all', label: 'All Categories'},
  ...ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  })),
];

export const ADMIN_QUESTION_TYPE_FILTER_OPTIONS: Array<{
  value: PracticeQuestionTypeFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Types'},
  {value: 'mcq', label: 'MCQ'},
  {value: 'multiple_select', label: 'Multiple Select'},
  {value: 'true_false', label: 'True/False'},
  {value: 'coding', label: 'Coding'},
  {value: 'output_based', label: 'Output Based'},
];

export const ADMIN_QUESTION_DIFFICULTY_FILTER_OPTIONS: Array<{
  value: PracticeQuestionDifficultyFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Difficulties'},
  {value: 'beginner', label: 'Beginner'},
  {value: 'intermediate', label: 'Intermediate'},
  {value: 'advanced', label: 'Advanced'},
];

export const ADMIN_QUESTION_STATUS_FILTER_OPTIONS: Array<{
  value: PracticeQuestionStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'published', label: 'Published'},
  {value: 'draft', label: 'Draft'},
  {value: 'in_review', label: 'In Review'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_QUESTION_PAGE_SIZE_OPTIONS = [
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

interface QuestionTemplate {
  questionText: string;
  questionType: PracticeQuestionType;
  difficulty: PracticeQuestionDifficulty;
  options?: string[];
  correctOptionIndices?: number[];
  trueFalseAnswer?: 'true' | 'false';
  programmingLanguage?: ProgrammingLanguageId;
  starterCode?: string;
  referenceSolution?: string;
  testCases?: Array<{input: string; expectedOutput: string}>;
  codeSnippet?: string;
  expectedOutput?: string;
  correctAnswerSummary: string;
  explanation: string;
}

function inferProgrammingLanguageForSubject(
  subjectId: string,
): ProgrammingLanguageId {
  switch (subjectId) {
    case 'subject-012':
      return 'sql';
    case 'subject-004':
      return 'python';
    case 'subject-005':
      return 'java';
    case 'subject-003':
      return 'cpp';
    default:
      return 'javascript';
  }
}

function buildOptionItems(
  questionId: string,
  options: string[],
  correctIndices: number[],
): QuestionOption[] {
  const correctSet = new Set(correctIndices);
  return options.map((text, index) => ({
    id: `${questionId}-opt-${index + 1}`,
    text,
    isCorrect: correctSet.has(index),
  }));
}

function buildStructuredFieldsFromTemplate(
  questionId: string,
  subjectId: string,
  template: QuestionTemplate,
): Partial<PracticeQuestion> {
  const inferredLang =
    template.programmingLanguage ?? inferProgrammingLanguageForSubject(subjectId);

  switch (template.questionType) {
    case 'mcq': {
      const options = template.options ?? [];
      const correctIndices =
        template.correctOptionIndices && template.correctOptionIndices.length > 0
          ? [template.correctOptionIndices[0]]
          : [0];
      return {
        optionItems: buildOptionItems(questionId, options, correctIndices),
      };
    }
    case 'multiple_select': {
      const options = template.options ?? [];
      const correctIndices =
        template.correctOptionIndices && template.correctOptionIndices.length >= 2
          ? template.correctOptionIndices
          : [0, 1];
      return {
        optionItems: buildOptionItems(questionId, options, correctIndices),
      };
    }
    case 'true_false': {
      const inferred =
        template.trueFalseAnswer ??
        (template.correctAnswerSummary.toLowerCase().startsWith('false')
          ? 'false'
          : 'true');
      return {
        trueFalseAnswer: inferred,
      };
    }
    case 'coding': {
      return {
        programmingLanguage: inferredLang,
        starterCode:
          template.starterCode ??
          `// Write your ${inferredLang} solution here\nfunction solve(input) {\n  // TODO\n}`,
        referenceSolution:
          template.referenceSolution ?? template.correctAnswerSummary,
        testCases: (
          template.testCases ?? [
            {input: 'sampleInput', expectedOutput: 'expectedResult'},
          ]
        ).map((tc, index) => ({
          id: `${questionId}-tc-${index + 1}`,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
        })),
      };
    }
    case 'output_based': {
      return {
        programmingLanguage: inferredLang,
        codeSnippet:
          template.codeSnippet ??
          `// Trace this ${inferredLang} snippet carefully\n${template.questionText}`,
        expectedOutput:
          template.expectedOutput ?? template.correctAnswerSummary,
      };
    }
  }
}

const QUESTION_TEMPLATES_BY_SUBJECT: Record<string, QuestionTemplate[]> = {
  'subject-002': [
    {
      questionText:
        'Which array method returns a new array containing only elements that pass a predicate test?',
      questionType: 'mcq',
      difficulty: 'beginner',
      options: ['Array.prototype.forEach()', 'Array.prototype.filter()', 'Array.prototype.splice()', 'Array.prototype.push()'],
      correctOptionIndices: [1],
      correctAnswerSummary: 'Array.prototype.filter()',
      explanation: 'filter() creates a shallow copy of a portion of an array containing elements that pass the callback check.',
    },
    {
      questionText:
        'What will be logged by: const a = [1, 2]; const b = a; b.push(3); console.log(a.length);',
      questionType: 'output_based',
      difficulty: 'beginner',
      programmingLanguage: 'javascript',
      codeSnippet: 'const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);',
      expectedOutput: '3',
      options: ['2', '3', 'undefined', 'TypeError'],
      correctAnswerSummary: '3',
      explanation: 'Arrays are assigned by reference, so pushing to b mutates the same underlying array referenced by a.',
    },
    {
      questionText:
        'Write a JavaScript debounce utility function that delays invoking a callback until after a wait period.',
      questionType: 'coding',
      difficulty: 'intermediate',
      programmingLanguage: 'javascript',
      starterCode: 'function debounce(fn, delay) {\n  // Return a debounced wrapper function\n}',
      referenceSolution: 'function debounce(fn, delay) {\n  let timerId;\n  return function (...args) {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn.apply(this, args), delay);\n  };\n}',
      testCases: [
        {input: 'debounce(fn, 200) called 3x within 50ms', expectedOutput: 'fn invoked once after 200ms'},
      ],
      correctAnswerSummary: 'Use closure with clearTimeout and setTimeout to defer callback execution.',
      explanation: 'Debouncing limits rapid repeated function invocations such as search input handlers.',
    },
    {
      questionText:
        'Which statements accurately describe closures and lexical scope in JavaScript? (Select all that apply)',
      questionType: 'multiple_select',
      difficulty: 'advanced',
      options: [
        'Inner functions retain access to outer function variables after the outer function returns',
        'Each invocation of an outer function creates a new closure environment',
        'Variables declared with var are always block-scoped inside if statements',
        'Closures can encapsulate private state',
      ],
      correctOptionIndices: [0, 1, 3],
      correctAnswerSummary: 'Options 1, 2, and 4',
      explanation: 'Closures bind inner functions to their lexical environment, enabling private state across separate invocations.',
    },
    {
      questionText:
        'Promises settled with Promise.resolve() execute their .then() callbacks in the microtask queue before setTimeout(..., 0). (True/False)',
      questionType: 'true_false',
      difficulty: 'intermediate',
      options: ['True', 'False'],
      trueFalseAnswer: 'true',
      correctAnswerSummary: 'True',
      explanation: 'Microtasks flush completely after the current call stack empties and before the next macrotask timer runs.',
    },
  ],
  'subject-009': [
    {
      questionText:
        'Which hook should be used to memoize an expensive derived calculation between renders in React?',
      questionType: 'mcq',
      difficulty: 'intermediate',
      options: ['useMemo', 'useRef', 'useId', 'useLayoutEffect'],
      correctOptionIndices: [0],
      correctAnswerSummary: 'useMemo',
      explanation: 'useMemo caches the computed value until one of its declared dependencies changes.',
    },
    {
      questionText:
        'What will be rendered when a React component updates state twice with functional updaters: setCount(c => c + 1); setCount(c => c + 1); from 0?',
      questionType: 'output_based',
      difficulty: 'intermediate',
      programmingLanguage: 'javascript',
      codeSnippet: 'const [count, setCount] = useState(0);\nfunction incrementTwice() {\n  setCount((c) => c + 1);\n  setCount((c) => c + 1);\n}',
      expectedOutput: '2',
      options: ['0', '1', '2', 'NaN'],
      correctAnswerSummary: '2',
      explanation: 'Functional state updaters receive the latest queued state value, so both increments apply sequentially.',
    },
    {
      questionText:
        'Which techniques help prevent unnecessary re-renders in large React component trees? (Select all that apply)',
      questionType: 'multiple_select',
      difficulty: 'advanced',
      options: [
        'Memoizing pure child components with React.memo',
        'Co-locating state closer to the components that consume it',
        'Generating random Math.random() keys on every render',
        'Stabilizing callback props with useCallback when passed to memoized children',
      ],
      correctOptionIndices: [0, 1, 3],
      correctAnswerSummary: 'Options 1, 2, and 4',
      explanation: 'Random keys force unmounting and remounting, whereas state co-location and memoization reduce reconciliation work.',
    },
    {
      questionText:
        'Keys in React lists must be globally unique across the entire application rather than among siblings. (True/False)',
      questionType: 'true_false',
      difficulty: 'beginner',
      options: ['True', 'False'],
      trueFalseAnswer: 'false',
      correctAnswerSummary: 'False',
      explanation: 'React keys only need to be stable and unique among sibling elements within the same list.',
    },
    {
      questionText:
        'Implement a custom React hook useToggle(initialValue) returning [value, toggle, setValue].',
      questionType: 'coding',
      difficulty: 'beginner',
      programmingLanguage: 'typescript',
      starterCode: 'function useToggle(initialValue = false) {\n  // Return [value, toggle, setValue]\n}',
      referenceSolution: 'function useToggle(initialValue = false) {\n  const [value, setValue] = useState<boolean>(initialValue);\n  const toggle = useCallback(() => setValue((prev) => !prev), []);\n  return [value, toggle, setValue] as const;\n}',
      testCases: [
        {input: 'useToggle(false) -> toggle()', expectedOutput: 'true'},
      ],
      correctAnswerSummary: 'Wrap useState<boolean> with a memoized toggle updater using prev => !prev.',
      explanation: 'Custom hooks encapsulate reusable stateful UI patterns cleanly.',
    },
  ],
  'subject-003': [
    {
      questionText:
        'Which data structure follows the Last-In, First-Out (LIFO) ordering principle?',
      questionType: 'mcq',
      difficulty: 'beginner',
      options: ['Queue', 'Min Heap', 'Stack', 'Adjacency List'],
      correctOptionIndices: [2],
      correctAnswerSummary: 'Stack',
      explanation: 'Stacks push and pop elements from the same end, making the most recently added item the first removed.',
    },
    {
      questionText:
        'Write a function to detect whether a singly linked list contains a cycle in O(1) extra space.',
      questionType: 'coding',
      difficulty: 'intermediate',
      programmingLanguage: 'javascript',
      starterCode: 'function hasCycle(head) {\n  // Return true if linked list has a cycle\n}',
      referenceSolution: 'function hasCycle(head) {\n  let slow = head;\n  let fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}',
      testCases: [
        {input: 'head = [3, 2, 0, -4], pos = 1', expectedOutput: 'true'},
        {input: 'head = [1, 2], pos = -1', expectedOutput: 'false'},
      ],
      correctAnswerSummary: 'Use Floyd slow/fast two-pointer traversal and check whether the pointers meet.',
      explanation: 'Advancing slow by 1 and fast by 2 guarantees intersection if and only if a cycle exists.',
    },
    {
      questionText:
        'Which operations run in O(1) average time complexity on a hash table with a good hash function? (Select all that apply)',
      questionType: 'multiple_select',
      difficulty: 'intermediate',
      options: ['Key lookup', 'Key insertion', 'Key deletion', 'Sorting all keys in ascending order'],
      correctOptionIndices: [0, 1, 2],
      correctAnswerSummary: 'Key lookup, Key insertion, and Key deletion',
      explanation: 'Hash tables do not preserve sorted key order, so sorting requires O(n log n) time.',
    },
    {
      questionText:
        'An in-order traversal of a valid Binary Search Tree always visits keys in non-decreasing sorted order. (True/False)',
      questionType: 'true_false',
      difficulty: 'beginner',
      options: ['True', 'False'],
      trueFalseAnswer: 'true',
      correctAnswerSummary: 'True',
      explanation: 'Visiting Left -> Root -> Right respects the BST invariant at every subtree.',
    },
    {
      questionText:
        'What is the final top element of an initially empty stack after push(4), push(9), pop(), push(2), push(7), pop()?',
      questionType: 'output_based',
      difficulty: 'beginner',
      programmingLanguage: 'javascript',
      codeSnippet: 'const stack = [];\nstack.push(4);\nstack.push(9);\nstack.pop();\nstack.push(2);\nstack.push(7);\nstack.pop();\nconsole.log(stack[stack.length - 1]);',
      expectedOutput: '2',
      options: ['4', '2', '7', '9'],
      correctAnswerSummary: '2',
      explanation: 'After popping 9 and 7, the remaining stack from bottom to top is [4, 2].',
    },
  ],
  'subject-012': [
    {
      questionText:
        'Which SQL clause filters grouped aggregate rows after GROUP BY has been evaluated?',
      questionType: 'mcq',
      difficulty: 'intermediate',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
      correctOptionIndices: [1],
      correctAnswerSummary: 'HAVING',
      explanation: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.',
    },
    {
      questionText:
        'Write a SQL query to find the second highest distinct salary from an employees table.',
      questionType: 'coding',
      difficulty: 'intermediate',
      programmingLanguage: 'sql',
      starterCode: '-- Return second highest distinct salary\nSELECT ...',
      referenceSolution: 'SELECT DISTINCT salary\nFROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 1;',
      testCases: [
        {input: 'salaries = [100, 200, 200, 300]', expectedOutput: '200'},
      ],
      correctAnswerSummary: 'SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;',
      explanation: 'Using DISTINCT prevents duplicate maximum salaries from masking the second highest value.',
    },
    {
      questionText:
        'Which statements are true about relational database indexes? (Select all that apply)',
      questionType: 'multiple_select',
      difficulty: 'advanced',
      options: [
        'Indexes speed up selective READ queries',
        'Indexes add write overhead on INSERT, UPDATE, and DELETE',
        'A table can have only one non-clustered index',
        'Composite index column order affects query predicate usability',
      ],
      correctOptionIndices: [0, 1, 3],
      correctAnswerSummary: 'Options 1, 2, and 4',
      explanation: 'Tables may define multiple secondary indexes, though each increases write maintenance cost.',
    },
    {
      questionText:
        'A LEFT JOIN returns all rows from the left table even when there are no matching rows in the right table. (True/False)',
      questionType: 'true_false',
      difficulty: 'beginner',
      options: ['True', 'False'],
      trueFalseAnswer: 'true',
      correctAnswerSummary: 'True',
      explanation: 'Unmatched right-side columns are populated with NULL values.',
    },
    {
      questionText:
        'How many rows are returned by SELECT COUNT(*) FROM orders when the orders table has 5 rows with 2 NULL discount values?',
      questionType: 'output_based',
      difficulty: 'beginner',
      programmingLanguage: 'sql',
      codeSnippet: 'SELECT COUNT(*) AS total_orders\nFROM orders;',
      expectedOutput: '5',
      options: ['2', '3', '5', '0'],
      correctAnswerSummary: '5',
      explanation: 'COUNT(*) counts all rows including rows containing NULL column values.',
    },
  ],
};

function buildGenericTemplate(
  subjectName: string,
  pathName: string,
  topicName: string,
  variantIndex: number,
  difficulty: PracticeQuestionDifficulty,
): QuestionTemplate {
  const mode = variantIndex % 5;
  switch (mode) {
    case 0:
      return {
        questionText: `Which statement best characterizes ${topicName} concepts in ${subjectName} (${pathName})?`,
        questionType: 'mcq',
        difficulty,
        options: [
          `It establishes a core ${subjectName} foundation for ${topicName}`,
          'It replaces all runtime validation checks',
          'It only applies when no data structures are used',
          'None of the above',
        ],
        correctOptionIndices: [0],
        correctAnswerSummary: `Option 1 — Core ${subjectName} foundation for ${topicName}`,
        explanation: `Understanding ${topicName} is essential for solving ${subjectName} interview problems accurately.`,
      };
    case 1:
      return {
        questionText: `Which of the following practices are recommended when applying ${topicName} in ${subjectName}? (Select all that apply)`,
        questionType: 'multiple_select',
        difficulty,
        options: [
          `Verify edge cases and constraints in ${topicName}`,
          'Keep logic modular and well-tested',
          'Ignore input boundaries completely',
          `Analyze trade-offs relevant to ${subjectName}`,
        ],
        correctOptionIndices: [0, 1, 3],
        correctAnswerSummary: 'Options 1, 2, and 4',
        explanation: `Structured problem solving in ${subjectName} relies on boundary checks, modularity, and trade-off analysis.`,
      };
    case 2:
      return {
        questionText: `Mastering ${topicName} fundamentals improves problem-solving accuracy in ${subjectName} assessments. (True/False)`,
        questionType: 'true_false',
        difficulty,
        options: ['True', 'False'],
        trueFalseAnswer: 'true',
        correctAnswerSummary: 'True',
        explanation: `Foundational mastery of ${topicName} directly translates into faster and cleaner ${subjectName} solutions.`,
      };
    case 3:
      return {
        questionText: `Write a clean solution demonstrating ${topicName} techniques for a ${subjectName} practice problem.`,
        questionType: 'coding',
        difficulty,
        starterCode: `// ${subjectName} — ${topicName}\nfunction solve(input) {\n  // Write your implementation here\n}`,
        referenceSolution: `// Reference ${topicName} implementation\nfunction solve(input) {\n  return input;\n}`,
        testCases: [{input: 'sampleInput', expectedOutput: 'expectedOutput'}],
        correctAnswerSummary: `Implement an optimal ${topicName} routine with clear edge-case handling.`,
        explanation: `Evaluate time/space complexity and boundary conditions for ${subjectName} coding challenges.`,
      };
    default:
      return {
        questionText: `Predict the expected result after executing the ${topicName} example step-by-step in ${subjectName}.`,
        questionType: 'output_based',
        difficulty,
        codeSnippet: `// ${subjectName} (${topicName}) trace example\nconst result = runExample();\nconsole.log(result);`,
        expectedOutput: 'Expected normalized output',
        options: ['Expected normalized output', 'Unchanged initial state', 'Runtime exception', 'Empty output'],
        correctAnswerSummary: 'Expected normalized output',
        explanation: `Tracing each ${topicName} operation sequentially confirms the deterministic output.`,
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
  const anchorMs = Date.UTC(2025, 0, 8, 9, 45, 0);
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
 * Deterministically builds exactly 1,248 Practice Question records:
 * - Published: 920 (73.7%)
 * - Draft:     186 (14.9%)
 * - In Review: 102 (8.2%)
 * - Archived:   40 (3.2%)
 * Total = 1,248 — leading with the 10 representative Primary Questions on Page 1.
 */
function buildPracticeQuestionsDataset(): PracticeQuestion[] {
  const primaryQuestions: PracticeQuestion[] = [
    {
      id: 'pq-0001',
      questionText:
        'What will be the output of the following JavaScript code: console.log(typeof null, [1, 2] + [3, 4]);',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 0),
      questionType: 'mcq',
      difficulty: 'beginner',
      status: 'published',
      options: [
        '"object" "1,23,4"',
        '"null" "[1,2,3,4]"',
        '"object" [1, 2, 3, 4]',
        '"undefined" "1,2,3,4"',
      ],
      optionItems: buildOptionItems(
        'pq-0001',
        [
          '"object" "1,23,4"',
          '"null" "[1,2,3,4]"',
          '"object" [1, 2, 3, 4]',
          '"undefined" "1,2,3,4"',
        ],
        [0],
      ),
      correctAnswerSummary: '"object" "1,23,4"',
      explanation:
        'typeof null historically returns "object", and adding two arrays coerces both to strings ("1,2" + "3,4").',
      createdAt: 'Jan 04, 2025, 09:00 AM',
      updatedAt: 'Jan 16, 2025, 04:20 PM',
      updatedAtOrder: Date.UTC(2025, 0, 16, 16, 20),
    },
    {
      id: 'pq-0002',
      questionText:
        'Which of the following are React Hooks? (Select all that apply)',
      learningPathId: 'path-005',
      subjectId: 'subject-009',
      ...findSectionAndTopic('path-005', 'subject-009', 0),
      questionType: 'multiple_select',
      difficulty: 'intermediate',
      status: 'published',
      options: ['useState', 'useEffect', 'useMemo', 'renderComponent'],
      optionItems: buildOptionItems(
        'pq-0002',
        ['useState', 'useEffect', 'useMemo', 'renderComponent'],
        [0, 1, 2],
      ),
      correctAnswerSummary: 'useState, useEffect, useMemo',
      explanation:
        'Built-in React Hooks start with the "use" prefix; renderComponent is not a React Hook.',
      createdAt: 'Jan 05, 2025, 10:30 AM',
      updatedAt: 'Jan 15, 2025, 11:10 AM',
      updatedAtOrder: Date.UTC(2025, 0, 15, 11, 10),
    },
    {
      id: 'pq-0003',
      questionText: 'In a linked list, the last node points to:',
      learningPathId: 'path-002',
      subjectId: 'subject-003',
      ...findSectionAndTopic('path-002', 'subject-003', 1),
      questionType: 'mcq',
      difficulty: 'beginner',
      status: 'in_review',
      options: ['The head node', 'NULL', 'The previous node', 'Itself'],
      optionItems: buildOptionItems(
        'pq-0003',
        ['The head node', 'NULL', 'The previous node', 'Itself'],
        [1],
      ),
      correctAnswerSummary: 'NULL',
      explanation:
        'In a standard singly linked list, the tail node terminates traversal by storing a null next reference.',
      createdAt: 'Jan 06, 2025, 02:00 PM',
      updatedAt: 'Jan 14, 2025, 06:30 PM',
      updatedAtOrder: Date.UTC(2025, 0, 14, 18, 30),
    },
    {
      id: 'pq-0004',
      questionText:
        'The useEffect hook runs after every render. (True/False)',
      learningPathId: 'path-005',
      subjectId: 'subject-009',
      ...findSectionAndTopic('path-005', 'subject-009', 1),
      questionType: 'true_false',
      difficulty: 'beginner',
      status: 'draft',
      options: ['True', 'False'],
      trueFalseAnswer: 'true',
      correctAnswerSummary: 'True (by default when no dependency array is passed)',
      explanation:
        'Without a dependency array, useEffect executes after every committed render; passing dependencies restricts re-execution.',
      createdAt: 'Jan 06, 2025, 03:45 PM',
      updatedAt: 'Jan 12, 2025, 02:15 PM',
      updatedAtOrder: Date.UTC(2025, 0, 12, 14, 15),
    },
    {
      id: 'pq-0005',
      questionText: 'Write a JavaScript function to find the sum of an array.',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 1),
      questionType: 'coding',
      difficulty: 'intermediate',
      status: 'published',
      programmingLanguage: 'javascript',
      starterCode:
        'function sumArray(nums) {\n  // Write your solution here\n}',
      referenceSolution:
        'function sumArray(nums) {\n  return nums.reduce((acc, n) => acc + n, 0);\n}',
      testCases: [
        {id: 'pq-0005-tc-1', input: '[1, 2, 3, 4]', expectedOutput: '10'},
        {id: 'pq-0005-tc-2', input: '[]', expectedOutput: '0'},
      ],
      correctAnswerSummary:
        'const sumArray = (nums) => nums.reduce((acc, n) => acc + n, 0);',
      explanation:
        'Using reduce with an initial value of 0 safely handles empty arrays and runs in O(n) time.',
      createdAt: 'Jan 07, 2025, 09:00 AM',
      updatedAt: 'Jan 12, 2025, 09:40 AM',
      updatedAtOrder: Date.UTC(2025, 0, 12, 9, 40),
    },
    {
      id: 'pq-0006',
      questionText: 'What is the time complexity of binary search?',
      learningPathId: 'path-002',
      subjectId: 'subject-003',
      ...findSectionAndTopic('path-002', 'subject-003', 0),
      questionType: 'mcq',
      difficulty: 'intermediate',
      status: 'published',
      options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
      optionItems: buildOptionItems(
        'pq-0006',
        ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
        [2],
      ),
      correctAnswerSummary: 'O(log n)',
      explanation:
        'Binary search halves the remaining sorted search interval on every comparison, yielding logarithmic complexity.',
      createdAt: 'Jan 07, 2025, 11:20 AM',
      updatedAt: 'Jan 11, 2025, 05:25 PM',
      updatedAtOrder: Date.UTC(2025, 0, 11, 17, 25),
    },
    {
      id: 'pq-0007',
      questionText:
        'Which SQL keyword is used to retrieve data from a database?',
      learningPathId: 'path-009',
      subjectId: 'subject-012',
      ...findSectionAndTopic('path-009', 'subject-012', 0),
      questionType: 'mcq',
      difficulty: 'beginner',
      status: 'published',
      options: ['FETCH', 'SELECT', 'EXTRACT', 'READ'],
      optionItems: buildOptionItems(
        'pq-0007',
        ['FETCH', 'SELECT', 'EXTRACT', 'READ'],
        [1],
      ),
      correctAnswerSummary: 'SELECT',
      explanation:
        'The SELECT statement queries and retrieves rows and columns from one or more relational tables.',
      createdAt: 'Jan 07, 2025, 02:10 PM',
      updatedAt: 'Jan 10, 2025, 03:40 PM',
      updatedAtOrder: Date.UTC(2025, 0, 10, 15, 40),
    },
    {
      id: 'pq-0008',
      questionText:
        "What will be displayed after clicking once if React's useState calls setCount(count + 1) twice in the same handler starting from 0?",
      learningPathId: 'path-005',
      subjectId: 'subject-009',
      ...findSectionAndTopic('path-005', 'subject-009', 0),
      questionType: 'output_based',
      difficulty: 'intermediate',
      status: 'in_review',
      programmingLanguage: 'javascript',
      codeSnippet:
        'function Counter() {\n  const [count, setCount] = useState(0);\n  const handleClick = () => {\n    setCount(count + 1);\n    setCount(count + 1);\n  };\n  return <button onClick={handleClick}>{count}</button>;\n}',
      expectedOutput: '1',
      options: ['1', '2', '0', 'undefined'],
      correctAnswerSummary: '1',
      explanation:
        'Both setCount(count + 1) calls close over the same snapshot value (0) during the render batch, so count updates to 1.',
      createdAt: 'Jan 07, 2025, 04:00 PM',
      updatedAt: 'Jan 09, 2025, 11:05 AM',
      updatedAtOrder: Date.UTC(2025, 0, 9, 11, 5),
    },
    {
      id: 'pq-0009',
      questionText:
        'Which of the following can cause a memory leak in JavaScript?',
      learningPathId: 'path-003',
      subjectId: 'subject-002',
      ...findSectionAndTopic('path-003', 'subject-002', 2),
      questionType: 'multiple_select',
      difficulty: 'advanced',
      status: 'draft',
      options: [
        'Uncleaned setInterval timers holding references',
        'Detached DOM nodes referenced by closures',
        'Accidental global variables',
        'Local primitive variables inside a short-lived function',
      ],
      optionItems: buildOptionItems(
        'pq-0009',
        [
          'Uncleaned setInterval timers holding references',
          'Detached DOM nodes referenced by closures',
          'Accidental global variables',
          'Local primitive variables inside a short-lived function',
        ],
        [0, 1, 2],
      ),
      correctAnswerSummary: 'Options 1, 2, and 3',
      explanation:
        'Forgotten timers, detached DOM references, and unintended globals prevent garbage collection.',
      createdAt: 'Jan 08, 2025, 06:00 AM',
      updatedAt: 'Jan 08, 2025, 07:20 PM',
      updatedAtOrder: Date.UTC(2025, 0, 8, 19, 20),
    },
    {
      id: 'pq-0010',
      questionText: 'What is the result of an INNER JOIN in SQL?',
      learningPathId: 'path-009',
      subjectId: 'subject-012',
      ...findSectionAndTopic('path-009', 'subject-012', 1),
      questionType: 'mcq',
      difficulty: 'intermediate',
      status: 'published',
      options: [
        'All rows from the left table and matched rows from the right table',
        'Only rows with matching join keys in both tables',
        'All rows from both tables regardless of match',
        'Only unmatched rows from both tables',
      ],
      optionItems: buildOptionItems(
        'pq-0010',
        [
          'All rows from the left table and matched rows from the right table',
          'Only rows with matching join keys in both tables',
          'All rows from both tables regardless of match',
          'Only unmatched rows from both tables',
        ],
        [1],
      ),
      correctAnswerSummary:
        'Only rows with matching join keys in both tables',
      explanation:
        'INNER JOIN computes the relational intersection based on the join predicate.',
      createdAt: 'Jan 08, 2025, 08:30 AM',
      updatedAt: 'Jan 08, 2025, 10:15 AM',
      updatedAtOrder: Date.UTC(2025, 0, 8, 10, 15),
    },
  ];

  // Exact remaining status counts so total dataset = 1,248:
  // Published: 920 (6 primary + 914 generated)
  // Draft:     186 (2 primary + 184 generated)
  // In Review: 102 (2 primary + 100 generated)
  // Archived:   40 (0 primary +  40 generated)
  const remainingTotal = 1238;
  const remainingCounts: Record<ContentStatus, number> = {
    published: 914,
    draft: 184,
    in_review: 100,
    archived: 40,
  };

  const validMappings = ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA.filter(
    (mapping) =>
      LEARNING_PATH_BY_ID.has(mapping.learningPathId) &&
      SUBJECT_BY_ID.has(mapping.subjectId),
  );

  const difficulties: PracticeQuestionDifficulty[] = [
    'beginner',
    'intermediate',
    'intermediate',
    'beginner',
    'advanced',
    'intermediate',
  ];

  const generated: PracticeQuestion[] = [];

  for (let i = 0; i < remainingTotal; i++) {
    let status: ContentStatus = 'published';
    if (i % 31 === 14 && remainingCounts.archived > 0) {
      status = 'archived';
    } else if (i % 12 === 5 && remainingCounts.in_review > 0) {
      status = 'in_review';
    } else if (i % 7 === 3 && remainingCounts.draft > 0) {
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

    const subjectTemplates = QUESTION_TEMPLATES_BY_SUBJECT[subject.id];
    const fallbackDifficulty = difficulties[i % difficulties.length];

    const template = subjectTemplates
      ? subjectTemplates[cycle % subjectTemplates.length]
      : buildGenericTemplate(
          subject.name,
          resolvedPath.name,
          topicName,
          i,
          fallbackDifficulty,
        );

    const setTag =
      cycle >= (subjectTemplates ? subjectTemplates.length : 5)
        ? ` [Set ${cycle + 1}]`
        : '';

    const timestamp = formatDeterministicTimestamp((i + 1) * 37);
    const seq = i + 11; // pq-0011 .. pq-1248
    const questionId = `pq-${String(seq).padStart(4, '0')}`;

    generated.push({
      id: questionId,
      questionText: `${template.questionText}${setTag}`,
      learningPathId: mapping.learningPathId,
      subjectId: mapping.subjectId,
      sectionId,
      topicId,
      questionType: template.questionType,
      difficulty: subjectTemplates ? template.difficulty : fallbackDifficulty,
      status,
      options: template.options,
      ...buildStructuredFieldsFromTemplate(questionId, subject.id, template),
      correctAnswerSummary: template.correctAnswerSummary,
      explanation: template.explanation,
      createdAt: timestamp.label,
      updatedAt: timestamp.label,
      updatedAtOrder: timestamp.order,
    });
  }

  return [...primaryQuestions, ...generated];
}

export const ADMIN_PRACTICE_QUESTIONS_MOCK_DATA: PracticeQuestion[] =
  buildPracticeQuestionsDataset();

const PRACTICE_QUESTION_BY_ID = new Map<string, PracticeQuestion>(
  ADMIN_PRACTICE_QUESTIONS_MOCK_DATA.map((question) => [question.id, question]),
);

/**
 * Resolves PracticeQuestion records with derived Category, Subcategory,
 * Learning Path, Subject, Section, and Topic names using stable IDs.
 */
export function resolvePracticeQuestions(
  questions: PracticeQuestion[],
): ResolvedPracticeQuestion[] {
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
 * Category -> Learning Path (accounting for Subcategory -> Category relation) -> Subject (valid LearningPathSubject mappings).
 */
export function getPracticeQuestionFilterOptions(selection: {
  categoryId: string;
  learningPathId: string;
}) {
  const eligiblePaths = RESOLVED_LEARNING_PATHS.filter((path) => {
    if (selection.categoryId !== 'all' && path.categoryId !== selection.categoryId) {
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

export const QUESTION_TEXT_MIN_LENGTH = 10;
export const QUESTION_TEXT_MAX_LENGTH = 500;
export const QUESTION_EXPLANATION_MAX_LENGTH = 1000;
export const MCQ_MIN_OPTIONS = 2;
export const MCQ_MAX_OPTIONS = 6;
export const MULTI_SELECT_MIN_OPTIONS = 3;
export const MULTI_SELECT_MAX_OPTIONS = 6;

export const ADMIN_QUESTION_FORM_TYPE_OPTIONS: Array<{
  value: PracticeQuestionType;
  label: string;
}> = [
  {value: 'mcq', label: 'MCQ (Single Correct)'},
  {value: 'multiple_select', label: 'Multiple Select'},
  {value: 'true_false', label: 'True / False'},
  {value: 'coding', label: 'Coding'},
  {value: 'output_based', label: 'Output Based'},
];

export const ADMIN_QUESTION_FORM_DIFFICULTY_OPTIONS: Array<{
  value: PracticeQuestionDifficulty;
  label: string;
}> = [
  {value: 'beginner', label: 'Beginner'},
  {value: 'intermediate', label: 'Intermediate'},
  {value: 'advanced', label: 'Advanced'},
];

export const ADMIN_QUESTION_FORM_STATUS_OPTIONS: Array<{
  value: ContentStatus;
  label: string;
}> = [
  {value: 'draft', label: 'Draft'},
  {value: 'in_review', label: 'In Review'},
  {value: 'published', label: 'Published'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_QUESTION_PROGRAMMING_LANGUAGES = [
  {value: 'javascript' as const, label: 'JavaScript'},
  {value: 'typescript' as const, label: 'TypeScript'},
  {value: 'python' as const, label: 'Python'},
  {value: 'java' as const, label: 'Java'},
  {value: 'cpp' as const, label: 'C++'},
  {value: 'sql' as const, label: 'SQL'},
];

export const ADMIN_QUESTION_TYPE_GUIDE_ITEMS: Array<{
  type: PracticeQuestionType;
  title: string;
  description: string;
}> = [
  {
    type: 'mcq',
    title: 'MCQ',
    description: 'Single correct answer (e.g., A, B, C, D).',
  },
  {
    type: 'multiple_select',
    title: 'Multiple Select',
    description: 'More than one correct answer.',
  },
  {
    type: 'true_false',
    title: 'True / False',
    description: 'Question with True or False answer.',
  },
  {
    type: 'coding',
    title: 'Coding',
    description: 'Programming question (code-based).',
  },
  {
    type: 'output_based',
    title: 'Output Based',
    description: 'Predict the output of the given code.',
  },
];

export const ADMIN_QUESTION_KEY_GUIDELINES = [
  'Select the correct hierarchy (Category → Topic).',
  'Write a clear and concise question (max 500 characters).',
  'Add relevant answer options (2–6 options where applicable).',
  'Mark the correct answer(s).',
  'Provide a short explanation for better learning (optional).',
  'Choose an appropriate difficulty level.',
  'Set the initial status (Draft, In Review or Published).',
] as const;

export const PRACTICE_QUESTION_FORM_TYPE_LABELS: Record<
  PracticeQuestionType,
  string
> = {
  mcq: 'MCQ (Single Correct)',
  multiple_select: 'Multiple Select',
  true_false: 'True / False',
  coding: 'Coding',
  output_based: 'Output Based',
};

export const ADMIN_QUESTION_EDIT_QUICK_NOTES = [
  'Ensure the question, options and explanation are accurate.',
  'You can update the hierarchy, type, difficulty or status.',
  'For MCQ, select exactly one correct answer.',
  'Keep the question clear, concise and relevant.',
  'Validated changes can update the selected Question in the UI-only mock list.',
] as const;

export function createInitialAddPracticeQuestionForm(): AddPracticeQuestionFormData {
  return {
    categoryId: '',
    subcategoryId: '',
    learningPathId: '',
    subjectId: '',
    sectionId: '',
    topicId: '',
    questionType: 'mcq',
    difficulty: 'beginner',
    status: 'draft',
    questionText: '',
    explanation: '',
    mcqOptions: [
      {id: 'mcq-opt-1', text: '', isCorrect: false},
      {id: 'mcq-opt-2', text: '', isCorrect: false},
      {id: 'mcq-opt-3', text: '', isCorrect: false},
      {id: 'mcq-opt-4', text: '', isCorrect: false},
    ],
    multiSelectOptions: [
      {id: 'ms-opt-1', text: '', isCorrect: false},
      {id: 'ms-opt-2', text: '', isCorrect: false},
      {id: 'ms-opt-3', text: '', isCorrect: false},
      {id: 'ms-opt-4', text: '', isCorrect: false},
    ],
    trueFalseAnswer: '',
    codingLanguage: 'javascript',
    starterCode: '',
    referenceSolution: '',
    testCases: [],
    outputLanguage: 'javascript',
    codeSnippet: '',
    expectedOutput: '',
  };
}

/**
 * Looks up an exact Practice Question by stable ID and resolves its full
 * learning hierarchy. Returns null for unknown IDs (never falls back silently).
 */
export function getResolvedPracticeQuestionById(
  questionId: string,
): ResolvedPracticeQuestion | null {
  const found = PRACTICE_QUESTION_BY_ID.get(questionId);
  if (!found) return null;
  return resolvePracticeQuestions([found])[0] ?? null;
}

/**
 * Builds the prefilled Edit Practice Question form state from a resolved record.
 * Preserves stable option and test-case IDs and leaves incomplete legacy fields
 * explicitly editable rather than inventing hidden correct answers.
 */
export function buildEditPracticeQuestionForm(
  record: ResolvedPracticeQuestion,
): EditPracticeQuestionFormData {
  const defaultMcqOptions: QuestionOption[] = [
    {id: `${record.id}-mcq-1`, text: '', isCorrect: false},
    {id: `${record.id}-mcq-2`, text: '', isCorrect: false},
    {id: `${record.id}-mcq-3`, text: '', isCorrect: false},
    {id: `${record.id}-mcq-4`, text: '', isCorrect: false},
  ];

  const defaultMultiSelectOptions: QuestionOption[] = [
    {id: `${record.id}-ms-1`, text: '', isCorrect: false},
    {id: `${record.id}-ms-2`, text: '', isCorrect: false},
    {id: `${record.id}-ms-3`, text: '', isCorrect: false},
    {id: `${record.id}-ms-4`, text: '', isCorrect: false},
  ];

  const legacyOptionsWithoutGuess = (prefix: string): QuestionOption[] | null =>
    record.options && record.options.length > 0
      ? record.options.map((text, index) => ({
          id: `${record.id}-${prefix}-${index + 1}`,
          text,
          isCorrect: false,
        }))
      : null;

  const mcqOptions =
    record.questionType === 'mcq'
      ? record.optionItems && record.optionItems.length > 0
        ? record.optionItems.map((opt) => ({...opt}))
        : (legacyOptionsWithoutGuess('mcq') ?? defaultMcqOptions)
      : defaultMcqOptions;

  const multiSelectOptions =
    record.questionType === 'multiple_select'
      ? record.optionItems && record.optionItems.length > 0
        ? record.optionItems.map((opt) => ({...opt}))
        : (legacyOptionsWithoutGuess('ms') ?? defaultMultiSelectOptions)
      : defaultMultiSelectOptions;

  const defaultLang =
    record.programmingLanguage ??
    inferProgrammingLanguageForSubject(record.subjectId);

  const testCases: CodingTestCase[] =
    record.questionType === 'coding' && record.testCases
      ? record.testCases.map((tc) => ({...tc}))
      : [];

  return {
    categoryId: record.categoryId,
    subcategoryId: record.subcategoryId,
    learningPathId: record.learningPathId,
    subjectId: record.subjectId,
    sectionId: record.sectionId ?? '',
    topicId: record.topicId ?? '',
    questionType: record.questionType,
    difficulty: record.difficulty,
    status: record.status,
    questionText: record.questionText,
    explanation: record.explanation ?? '',
    mcqOptions,
    multiSelectOptions,
    trueFalseAnswer:
      record.questionType === 'true_false'
        ? (record.trueFalseAnswer ?? '')
        : '',
    codingLanguage: defaultLang,
    starterCode:
      record.questionType === 'coding' ? (record.starterCode ?? '') : '',
    referenceSolution:
      record.questionType === 'coding' ? (record.referenceSolution ?? '') : '',
    testCases,
    outputLanguage: defaultLang,
    codeSnippet:
      record.questionType === 'output_based' ? (record.codeSnippet ?? '') : '',
    expectedOutput:
      record.questionType === 'output_based'
        ? (record.expectedOutput ?? '')
        : '',
  };
}
