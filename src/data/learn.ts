import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import {
  ADMIN_LEARNING_PATHS_MOCK_DATA,
  ADMIN_LEARNING_PATH_SUBCATEGORIES,
  resolveLearningPaths,
} from '@/data/adminLearningPaths';
import {
  ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA,
  ADMIN_SUBJECTS_MOCK_DATA,
} from '@/data/adminSubjects';
import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PROFILE_MOCK_DATA} from '@/data/profile';
import type {
  CurriculumSectionItem,
  LearnCategoryOption,
  LearnPageData,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectIconKey,
  LearnSubjectOption,
  LearnUserContext,
  LearningJourneyStep,
  LearningLevelId,
  LearningLevelOption,
  SubjectOverviewData,
} from '@/types/learn';

export const LEARN_SUBJECT_OPTIONS: LearnSubjectOption[] = [
  {
    id: 'javascript',
    adminSubjectId: 'subject-002',
    name: 'JavaScript',
    slug: 'javascript',
    shortCode: 'JS',
    iconKey: 'js',
    available: true,
    hasInteractiveLessons: true,
    primary: true,
  },
  {
    id: 'react',
    adminSubjectId: 'subject-009',
    name: 'React',
    slug: 'react',
    shortCode: 'Re',
    iconKey: 'react',
    available: false,
    primary: true,
  },
  {
    id: 'angular',
    adminSubjectId: 'subject-010',
    name: 'Angular',
    slug: 'angular',
    shortCode: 'A',
    iconKey: 'angular',
    available: false,
    primary: true,
  },
  {
    id: 'nodejs',
    adminSubjectId: 'subject-011',
    name: 'Node.js',
    slug: 'nodejs',
    shortCode: 'JS',
    iconKey: 'node',
    available: false,
    primary: true,
  },
  {
    id: 'mongodb',
    adminSubjectId: 'subject-013',
    name: 'MongoDB',
    slug: 'mongodb',
    shortCode: 'DB',
    iconKey: 'mongo',
    available: false,
    primary: true,
  },
  {
    id: 'sql',
    adminSubjectId: 'subject-012',
    name: 'SQL',
    slug: 'sql',
    shortCode: 'SQL',
    iconKey: 'sql',
    available: false,
    primary: true,
  },
  {
    id: 'typescript',
    adminSubjectId: 'subject-008',
    name: 'TypeScript',
    slug: 'typescript',
    shortCode: 'TS',
    iconKey: 'ts',
    available: false,
    primary: false,
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    slug: 'html-css',
    shortCode: 'UI',
    iconKey: 'html',
    available: false,
    primary: false,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    slug: 'nextjs',
    shortCode: 'NX',
    iconKey: 'next',
    available: false,
    primary: false,
  },
  {
    id: 'dsa',
    adminSubjectId: 'subject-003',
    name: 'DSA Basics',
    slug: 'data-structures',
    shortCode: '{}',
    iconKey: 'dsa',
    available: false,
    primary: false,
  },
];

export const LEARN_LEVEL_OPTIONS: LearningLevelOption[] = [
  {
    id: 'beginner',
    label: 'Beginner',
    subtitle: 'Start from scratch',
    available: true,
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    subtitle: 'Core patterns & deep dives',
    available: false,
    badgeText: 'Coming Soon',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    subtitle: 'Internals & system prep',
    available: false,
    badgeText: 'Coming Soon',
  },
];

export const JS_BEGINNER_CURRICULUM_SECTIONS: CurriculumSectionItem[] = [
  {
    id: 'js-basics',
    order: 1,
    title: 'JavaScript Basics',
    description: 'Introduction, setup, syntax and first program.',
    hinglishDescription:
      'Introduction, setup, basic syntax aur apna pehla JavaScript program.',
    status: 'completed',
    progressPercent: 100,
    estimatedMinutes: 15,
    suggestedPrompts: [
      'How does JavaScript run in the browser?',
      'What is console.log used for?',
      'Explain with example',
    ],
    hinglishPrompts: [
      'JavaScript browser me kaise chalta hai?',
      'console.log ka use kya hai?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'variables-data-types',
    order: 2,
    title: 'Variables & Data Types',
    description: 'var, let, const, and JavaScript data types.',
    hinglishDescription:
      'var, let, const ka difference aur primitive vs reference data types.',
    status: 'completed',
    progressPercent: 100,
    estimatedMinutes: 20,
    suggestedPrompts: [
      'var vs let vs const',
      'Primitive vs Reference types',
      'Explain with example',
    ],
    hinglishPrompts: [
      'var, let aur const me kya farq hai?',
      'null aur undefined ka difference',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'operators-conditions',
    order: 3,
    title: 'Operators & Conditions',
    description: 'Arithmetic, comparison, logical operators, if-else.',
    hinglishDescription:
      'Arithmetic, comparison, logical operators aur if-else conditions.',
    status: 'completed',
    progressPercent: 100,
    estimatedMinutes: 20,
    suggestedPrompts: [
      'Difference between == and ===',
      'How short-circuiting works?',
      'Explain with example',
    ],
    hinglishPrompts: [
      '== aur === me kya antar hai?',
      'Ternary operator kab use karein?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'functions-scope',
    order: 4,
    title: 'Functions & Scope',
    description: 'Functions, parameters, return, scope and hoisting.',
    hinglishDescription:
      'Functions, parameters, return values, lexical scope aur hoisting.',
    status: 'in-progress',
    progressPercent: 30,
    estimatedMinutes: 25,
    suggestedPrompts: [
      'What is hoisting?',
      'var vs let vs const',
      'Explain with example',
    ],
    hinglishPrompts: [
      'Hoisting kya hoti hai?',
      'Block scope vs Function scope',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'arrays-objects',
    order: 5,
    title: 'Arrays & Objects',
    description: 'Array methods, objects, and real examples.',
    hinglishDescription:
      'map, filter, reduce array methods aur objects ke practical examples.',
    status: 'in-progress',
    progressPercent: 20,
    estimatedMinutes: 25,
    suggestedPrompts: [
      'Difference between map and forEach',
      'How to clone an object safely?',
      'Explain with example',
    ],
    hinglishPrompts: [
      'map aur forEach me kya farq hai?',
      'Object destructuring kaise karein?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'async-javascript',
    order: 6,
    title: 'Async JavaScript',
    description: 'Callbacks, Promises, async/await and Error Handling.',
    hinglishDescription:
      'Callbacks, Promises, async/await aur asynchronous flow samjhein.',
    status: 'not-started',
    progressPercent: 0,
    estimatedMinutes: 30,
    suggestedPrompts: [
      'How do Promises work?',
      'async/await vs .then()',
      'Explain with example',
    ],
    hinglishPrompts: [
      'Promise aur async/await me difference',
      'Callback hell kya hota hai?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'dom-events',
    order: 7,
    title: 'DOM & Events',
    description: 'DOM manipulation and event handling.',
    hinglishDescription:
      'DOM elements select karna, update karna aur event bubbling/delegation.',
    status: 'not-started',
    progressPercent: 0,
    estimatedMinutes: 20,
    suggestedPrompts: [
      'What is event delegation?',
      'querySelector vs getElementById',
      'Explain with example',
    ],
    hinglishPrompts: [
      'Event bubbling aur capturing kya hai?',
      'Event delegation kab use karein?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'es6-features',
    order: 8,
    title: 'ES6+ Features',
    description: 'Arrow functions, template literals, destructuring etc.',
    hinglishDescription:
      'Arrow functions, template literals, spread/rest aur destructuring.',
    status: 'not-started',
    progressPercent: 0,
    estimatedMinutes: 20,
    suggestedPrompts: [
      'Arrow vs regular functions',
      'Rest vs Spread operator',
      'Explain with example',
    ],
    hinglishPrompts: [
      'Arrow function me this kaise kaam karta hai?',
      'Spread aur Rest operator ka use',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'error-handling',
    order: 9,
    title: 'Error Handling',
    description: 'Try-catch, custom errors and best practices.',
    hinglishDescription:
      'try-catch-finally blocks, custom Error classes aur clean handling.',
    status: 'not-started',
    progressPercent: 0,
    estimatedMinutes: 15,
    suggestedPrompts: [
      'When does finally run?',
      'How to throw custom errors?',
      'Explain with example',
    ],
    hinglishPrompts: [
      'try-catch-finally kaise kaam karta hai?',
      'Custom error kab throw karein?',
      'Example ke sath samjhao',
    ],
  },
  {
    id: 'revision-practice',
    order: 10,
    title: 'Revision & Practice',
    description: 'Key concepts, summary and full section test.',
    hinglishDescription:
      'Saare key concepts ka quick revision aur full JavaScript Beginner test.',
    status: 'not-started',
    progressPercent: 0,
    estimatedMinutes: 30,
    suggestedPrompts: [
      'Top JavaScript beginner interview questions',
      'Quick recap of scope & closures',
      'Explain with example',
    ],
    hinglishPrompts: [
      'Most asked JS beginner interview sawal',
      'Quick revision checklist batao',
      'Example ke sath samjhao',
    ],
  },
];

export const LEARNING_JOURNEY_STEPS: LearningJourneyStep[] = [
  {
    id: 'step-learn',
    title: 'Learn',
    description: 'Read, understand and build concepts.',
    hinglishDescription: 'Concepts padhein, samjhein aur strong base banayein.',
    icon: 'learn',
    tone: 'brand',
  },
  {
    id: 'step-ask-ai',
    title: 'Ask AI',
    description: 'Clear your doubts instantly.',
    hinglishDescription: 'Har section ke doubts turant clear karein.',
    icon: 'ask-ai',
    tone: 'info',
  },
  {
    id: 'step-practice',
    title: 'Practice Test',
    description: 'Test your understanding.',
    hinglishDescription: 'Topic-wise questions se apni samajh test karein.',
    icon: 'practice',
    tone: 'accent',
  },
  {
    id: 'step-review',
    title: 'Review Weak Areas',
    description: 'Go back, revise and strengthen.',
    hinglishDescription: 'Weak topics ko wapas revise karke strong banayein.',
    icon: 'review',
    tone: 'secondary',
  },
];

interface SubjectVisualConfig {
  shortCode: string;
  iconKey: LearnSubjectIconKey;
  hinglishDescription: string;
  hasInteractiveLessons?: boolean;
  priorityOrder?: number;
}

const SUBJECT_VISUAL_BY_ID: Record<string, SubjectVisualConfig> = {
  'subject-001': {
    shortCode: 'MA',
    iconKey: 'math',
    hinglishDescription:
      'Core mathematics formulas, algebra aur problem-solving step by step seekhein.',
    priorityOrder: 12,
  },
  'subject-002': {
    shortCode: 'JS',
    iconKey: 'js',
    hinglishDescription:
      'Basics se interview level tak complete JavaScript seekhein — simple concepts, examples aur practice ke sath.',
    hasInteractiveLessons: true,
    priorityOrder: 1,
  },
  'subject-003': {
    shortCode: 'DS',
    iconKey: 'dsa',
    hinglishDescription:
      'Arrays, linked lists, trees aur problem-solving patterns clearly samjhein.',
    priorityOrder: 7,
  },
  'subject-005': {
    shortCode: 'RE',
    iconKey: 'general',
    hinglishDescription:
      'Logical aur analytical reasoning questions ki structured tayari karein.',
    priorityOrder: 13,
  },
  'subject-006': {
    shortCode: 'HT',
    iconKey: 'html',
    hinglishDescription:
      'Semantic HTML5 structure, forms aur web accessibility best practices seekhein.',
    priorityOrder: 2,
  },
  'subject-007': {
    shortCode: 'CS',
    iconKey: 'css',
    hinglishDescription:
      'Flexbox, Grid, responsive design aur modern CSS layouts master karein.',
    priorityOrder: 3,
  },
  'subject-008': {
    shortCode: 'TS',
    iconKey: 'ts',
    hinglishDescription:
      'Type safety, interfaces, generics aur scalable TypeScript patterns seekhein.',
    priorityOrder: 4,
  },
  'subject-009': {
    shortCode: 'Re',
    iconKey: 'react',
    hinglishDescription:
      'React components, hooks, state management aur performance optimization seekhein.',
    priorityOrder: 5,
  },
  'subject-011': {
    shortCode: 'ND',
    iconKey: 'node',
    hinglishDescription:
      'Node.js runtime, REST APIs, middleware aur backend architecture samjhein.',
    priorityOrder: 6,
  },
  'subject-012': {
    shortCode: 'SQ',
    iconKey: 'sql',
    hinglishDescription:
      'SQL queries, joins, aggregations aur indexing patterns step by step seekhein.',
    priorityOrder: 8,
  },
  'subject-014': {
    shortCode: 'DB',
    iconKey: 'sql',
    hinglishDescription:
      'Normalization, ACID properties aur database transactions interview ke liye seekhein.',
    priorityOrder: 10,
  },
  'subject-015': {
    shortCode: 'OS',
    iconKey: 'next',
    hinglishDescription:
      'Processes, threads, scheduling aur memory management fundamentals padhein.',
    priorityOrder: 11,
  },
  'subject-016': {
    shortCode: 'CN',
    iconKey: 'general',
    hinglishDescription:
      'TCP/IP, HTTP/HTTPS, DNS aur core computer networking concepts samjhein.',
    priorityOrder: 11,
  },
  'subject-017': {
    shortCode: 'OP',
    iconKey: 'dsa',
    hinglishDescription:
      'Encapsulation, inheritance, polymorphism aur SOLID design principles seekhein.',
    priorityOrder: 9,
  },
  'subject-018': {
    shortCode: 'PY',
    iconKey: 'python',
    hinglishDescription:
      'Python basics, data structures aur coding interview patterns step by step seekhein.',
    priorityOrder: 8,
  },
  'subject-019': {
    shortCode: 'JV',
    iconKey: 'java',
    hinglishDescription:
      'Core Java, collections, multithreading aur OOP interview questions tayar karein.',
    priorityOrder: 9,
  },
  'subject-021': {
    shortCode: 'QA',
    iconKey: 'math',
    hinglishDescription:
      'Quant formulas, speed tricks aur accuracy ke sath aptitude questions solve karein.',
    priorityOrder: 14,
  },
  'subject-022': {
    shortCode: 'EN',
    iconKey: 'general',
    hinglishDescription:
      'Grammar rules, comprehension aur verbal ability confidence ke sath improve karein.',
    priorityOrder: 15,
  },
};

function makeSection(
  id: string,
  order: number,
  title: string,
  description: string,
  hinglishDescription: string,
  status: CurriculumSectionItem['status'],
  progressPercent: number,
  suggestedPrompts: string[],
): CurriculumSectionItem {
  return {
    id,
    order,
    title,
    description,
    hinglishDescription,
    status,
    progressPercent,
    estimatedMinutes: 20,
    suggestedPrompts,
    hinglishPrompts: suggestedPrompts.map((prompt) =>
      prompt.endsWith('?') ? `${prompt} (Hinglish me)` : `${prompt} — Hinglish me`,
    ),
  };
}

const OTHER_SUBJECT_BEGINNER_SECTIONS: Record<string, CurriculumSectionItem[]> = {
  'subject-006': [
    makeSection(
      'html-structure',
      1,
      'HTML Document & Semantic Tags',
      'HTML5 boilerplate, landmarks, headings and semantic elements.',
      'HTML5 document structure aur semantic tags ka sahi use seekhein.',
      'completed',
      100,
      ['What are semantic HTML tags?', 'section vs article difference', 'Explain with example'],
    ),
    makeSection(
      'html-forms',
      2,
      'Forms & Input Validation',
      'Accessible forms, labels, input types and native validation.',
      'Forms, input attributes aur built-in HTML validation samjhein.',
      'in-progress',
      45,
      ['How do label and for work?', 'GET vs POST in HTML forms', 'Explain with example'],
    ),
    makeSection(
      'html-accessibility',
      3,
      'Accessibility & ARIA Basics',
      'Keyboard focus, alt attributes and screen reader essentials.',
      'Keyboard accessibility aur basic ARIA roles ka practical use.',
      'not-started',
      0,
      ['When should I use ARIA?', 'How to write good alt text', 'Explain with example'],
    ),
    makeSection(
      'html-seo-media',
      4,
      'Media, Meta Tags & SEO',
      'Responsive images, meta tags and OpenGraph fundamentals.',
      'Meta tags, responsive images aur SEO essentials.',
      'not-started',
      0,
      ['Important SEO meta tags', 'srcset vs picture element', 'Explain with example'],
    ),
  ],
  'subject-007': [
    makeSection(
      'css-box-model',
      1,
      'Selectors & Box Model',
      'Specificity, margin, padding, border and box-sizing.',
      'CSS specificity aur box-sizing: border-box ko detail me samjhein.',
      'completed',
      100,
      ['How is CSS specificity calculated?', 'content-box vs border-box', 'Explain with example'],
    ),
    makeSection(
      'css-flexbox',
      2,
      'Flexbox Layouts',
      'Main axis, cross axis, alignment and responsive wrapping.',
      'Flexbox alignment aur responsive card rows banana seekhein.',
      'in-progress',
      50,
      ['justify-content vs align-items', 'How flex: 1 works', 'Explain with example'],
    ),
    makeSection(
      'css-grid',
      3,
      'CSS Grid System',
      'Grid tracks, template areas and auto-fit dashboards.',
      'CSS Grid se clean dashboard layouts design karna seekhein.',
      'not-started',
      0,
      ['When to use Grid vs Flexbox', 'How fr unit works', 'Explain with example'],
    ),
    makeSection(
      'css-responsive',
      4,
      'Responsive Design & Variables',
      'Media queries, CSS custom properties and dark theme tokens.',
      'Media queries aur CSS variables se Light/Dark theme support.',
      'not-started',
      0,
      ['Mobile-first media queries', 'How CSS custom properties work', 'Explain with example'],
    ),
  ],
  'subject-008': [
    makeSection(
      'ts-types',
      1,
      'Basic Types & Inference',
      'Primitive types, arrays, tuples and type inference rules.',
      'TypeScript ke basic types aur automatic type inference samjhein.',
      'completed',
      100,
      ['any vs unknown in TypeScript', 'How type inference works', 'Explain with example'],
    ),
    makeSection(
      'ts-interfaces',
      2,
      'Interfaces & Type Aliases',
      'Object contracts, optional fields and union/intersection types.',
      'Interface vs type alias aur union types ka sahi use.',
      'not-started',
      0,
      ['interface vs type alias', 'What are discriminated unions?', 'Explain with example'],
    ),
    makeSection(
      'ts-generics',
      3,
      'Generics & Utility Types',
      'Reusable generic functions, Pick, Omit and Partial helpers.',
      'Generics aur built-in utility types se reusable code likhein.',
      'not-started',
      0,
      ['Why use TypeScript generics?', 'Partial vs Pick vs Omit', 'Explain with example'],
    ),
  ],
  'subject-009': [
    makeSection(
      'react-components',
      1,
      'Components, JSX & Props',
      'Functional components, JSX rules and unidirectional props flow.',
      'React functional components, JSX aur props passing samjhein.',
      'completed',
      100,
      ['Why do React lists need keys?', 'Props vs State difference', 'Explain with example'],
    ),
    makeSection(
      'react-state-hooks',
      2,
      'useState & Event Handling',
      'Managing interactive state updates cleanly without mutation.',
      'useState ke sath state updates aur event handling seekhein.',
      'in-progress',
      40,
      ['How does useState batching work?', 'Controlled vs uncontrolled inputs', 'Explain with example'],
    ),
    makeSection(
      'react-effects',
      3,
      'useEffect & Side Effects',
      'Dependency arrays, cleanup functions and avoiding stale closures.',
      'useEffect dependency array aur cleanup logic ka sahi pattern.',
      'not-started',
      0,
      ['When does useEffect run?', 'Why return a cleanup function?', 'Explain with example'],
    ),
    makeSection(
      'react-performance',
      4,
      'Context & Performance Patterns',
      'Sharing state with Context, useMemo and useCallback wisely.',
      'React Context API aur performance optimization techniques.',
      'not-started',
      0,
      ['When should I use useMemo?', 'How to avoid prop drilling', 'Explain with example'],
    ),
  ],
  'subject-011': [
    makeSection(
      'node-runtime',
      1,
      'Node.js Runtime & Event Loop',
      'Single-threaded non-blocking I/O, modules and npm scripts.',
      'Node.js event loop aur CommonJS vs ES modules samjhein.',
      'in-progress',
      35,
      ['How does the Node.js event loop work?', 'process.nextTick vs setImmediate', 'Explain with example'],
    ),
    makeSection(
      'node-apis',
      2,
      'HTTP Servers & REST APIs',
      'Routing, middleware, status codes and request validation.',
      'REST API design, middleware pattern aur status codes seekhein.',
      'not-started',
      0,
      ['How Express middleware works', 'PUT vs PATCH difference', 'Explain with example'],
    ),
    makeSection(
      'node-streams-errors',
      3,
      'Streams, Buffers & Error Handling',
      'Processing large files safely and central error middleware.',
      'Streams se large files handle karna aur async errors catch karna.',
      'not-started',
      0,
      ['Why use streams in Node.js?', 'How to handle async errors safely', 'Explain with example'],
    ),
  ],
  'subject-012': [
    makeSection(
      'sql-queries',
      1,
      'SELECT, Filtering & Sorting',
      'WHERE, ORDER BY, LIMIT, DISTINCT and pattern matching.',
      'SELECT queries ke sath filtering aur sorting basics seekhein.',
      'completed',
      100,
      ['WHERE vs HAVING difference', 'How LIKE wildcards work', 'Explain with example'],
    ),
    makeSection(
      'sql-joins',
      2,
      'Joins & Relationships',
      'INNER, LEFT, RIGHT joins and foreign key relationships.',
      'SQL Joins se multiple tables ka data combine karna seekhein.',
      'in-progress',
      50,
      ['INNER JOIN vs LEFT JOIN', 'How self joins work', 'Explain with example'],
    ),
    makeSection(
      'sql-aggregations',
      3,
      'Aggregations, GROUP BY & Indexes',
      'COUNT, SUM, window functions and B-Tree indexing basics.',
      'GROUP BY aggregations aur indexing se queries fast banana.',
      'not-started',
      0,
      ['How does a database index help?', 'COUNT(*) vs COUNT(column)', 'Explain with example'],
    ),
  ],
};

function buildGenericSubjectSections(
  subjectId: string,
  subjectName: string,
): CurriculumSectionItem[] {
  return [
    makeSection(
      `${subjectId}-fundamentals`,
      1,
      `${subjectName} Fundamentals`,
      `Core terminology, mental models and foundational concepts of ${subjectName}.`,
      `${subjectName} ke core concepts aur basics step by step samjhein.`,
      'not-started',
      0,
      [
        `Key fundamentals of ${subjectName}`,
        `Common beginner mistakes in ${subjectName}`,
        'Explain with example',
      ],
    ),
    makeSection(
      `${subjectId}-core-patterns`,
      2,
      `Core ${subjectName} Patterns`,
      `Practical problem-solving techniques and real-world workflows.`,
      `${subjectName} ke practical patterns aur real-world use cases.`,
      'not-started',
      0,
      [
        `Most important patterns in ${subjectName}`,
        `How to practice ${subjectName} effectively`,
        'Explain with example',
      ],
    ),
    makeSection(
      `${subjectId}-interview-prep`,
      3,
      `${subjectName} Interview Readiness`,
      `Frequently tested concepts, edge cases and revision checkpoints.`,
      `${subjectName} ke interview-focused concepts aur quick revision.`,
      'not-started',
      0,
      [
        `Top beginner interview questions in ${subjectName}`,
        `Quick revision checklist for ${subjectName}`,
        'Explain with example',
      ],
    ),
  ];
}

// Derive Categories & Subcategories directly from shared Admin datasets.
export const LEARN_CATEGORIES: LearnCategoryOption[] =
  ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
  }));

export const LEARN_SUBCATEGORIES: LearnSubcategoryOption[] =
  ADMIN_LEARNING_PATH_SUBCATEGORIES.map((sub) => ({
    id: sub.id,
    categoryId: sub.categoryId,
    name: sub.name,
  }));

const RESOLVED_ADMIN_PATHS = resolveLearningPaths(
  ADMIN_LEARNING_PATHS_MOCK_DATA,
);

const SUBJECT_BY_ID = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject]),
);

const LEARN_SUBJECT_CATALOG: Record<string, LearnSubjectOption> = {};
const LEARN_SECTIONS_BY_SUBJECT: Record<
  string,
  Partial<Record<LearningLevelId, CurriculumSectionItem[]>>
> = {};

for (const adminSubject of ADMIN_SUBJECTS_MOCK_DATA) {
  // Skip meta placeholder subject ('subject-004' Frontend Development draft) from learner Subject Master.
  if (adminSubject.id === 'subject-004') continue;
  if (adminSubject.status === 'archived') continue;

  const visual = SUBJECT_VISUAL_BY_ID[adminSubject.id];
  const shortCode =
    visual?.shortCode ??
    adminSubject.name.slice(0, 2).toUpperCase();

  LEARN_SUBJECT_CATALOG[adminSubject.id] = {
    id: adminSubject.id === 'subject-002' ? 'javascript' : adminSubject.id,
    adminSubjectId: adminSubject.id,
    name: adminSubject.name,
    slug: adminSubject.slug,
    shortCode,
    iconKey: visual?.iconKey ?? 'general',
    available: true,
    hasInteractiveLessons: Boolean(visual?.hasInteractiveLessons),
    primary: true,
    description: adminSubject.description,
    hinglishDescription:
      visual?.hinglishDescription ??
      `${adminSubject.name} ke fundamentals se interview preparation tak structured learning.`,
  };

  LEARN_SECTIONS_BY_SUBJECT[adminSubject.id] = {
    beginner:
      adminSubject.id === 'subject-002'
        ? JS_BEGINNER_CURRICULUM_SECTIONS
        : (OTHER_SUBJECT_BEGINNER_SECTIONS[adminSubject.id] ??
          buildGenericSubjectSections(adminSubject.id, adminSubject.name)),
  };
}

export const LEARN_PATH_CATALOG: LearnPathOption[] = RESOLVED_ADMIN_PATHS.map(
  (path) => {
    const mappedSubjectIds = ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA.filter(
      (mapping) =>
        mapping.learningPathId === path.id &&
        Boolean(LEARN_SUBJECT_CATALOG[mapping.subjectId]),
    )
      .map((mapping) => mapping.subjectId)
      .sort((a, b) => {
        const orderA = SUBJECT_VISUAL_BY_ID[a]?.priorityOrder ?? 99;
        const orderB = SUBJECT_VISUAL_BY_ID[b]?.priorityOrder ?? 99;
        if (orderA !== orderB) return orderA - orderB;
        const nameA = SUBJECT_BY_ID.get(a)?.name ?? '';
        const nameB = SUBJECT_BY_ID.get(b)?.name ?? '';
        return nameA.localeCompare(nameB);
      });

    return {
      id: path.id,
      name: path.name,
      slug: path.slug,
      description: path.description,
      categoryId: path.categoryId,
      categoryName: path.categoryName,
      subcategoryId: path.subcategoryId,
      subcategoryName: path.subcategoryName,
      subjectIds: mappedSubjectIds,
      status: path.status,
    };
  },
);

function resolveSignupCategoryFromProfile(): {
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
} {
  const userType = PROFILE_MOCK_DATA.profile.userType;
  if (userType === 'working-professional') {
    return {
      categoryId: 'cat-003',
      categoryName: 'Working Professional',
      subcategoryId: 'sub-003',
      subcategoryName: 'Software Development',
    };
  }
  if (userType === 'student-fresher') {
    return {
      categoryId: 'cat-002',
      categoryName: 'College Student',
      subcategoryId: 'sub-002',
      subcategoryName: 'B.Tech',
    };
  }
  return {
    categoryId: 'cat-004',
    categoryName: 'Job Preparation',
    subcategoryId: 'sub-004-it',
    subcategoryName: 'IT Job Preparation',
  };
}

const SIGNUP_CONTEXT = resolveSignupCategoryFromProfile();

export const DEFAULT_LEARN_USER_CONTEXT: LearnUserContext = {
  signupCategoryId: SIGNUP_CONTEXT.categoryId,
  signupCategoryName: SIGNUP_CONTEXT.categoryName,
  signupSubcategoryId: SIGNUP_CONTEXT.subcategoryId,
  signupSubcategoryName: SIGNUP_CONTEXT.subcategoryName,
  // Realistic mock enrollments across Working Professional paths; user can enroll cross-category via Explore Paths.
  enrolledPathIds: ['path-003', 'path-009', 'path-005'],
  defaultActivePathId: 'path-003',
  defaultSubjectIdByPath: {
    'path-003': 'subject-002',
    'path-009': 'subject-002',
    'path-005': 'subject-009',
  },
};

export function computeSubjectOverviewFromSections(
  subject: LearnSubjectOption,
  levelLabel: string,
  sections: CurriculumSectionItem[],
): SubjectOverviewData {
  const totalSections = sections.length;
  const completedSections = sections.filter(
    (section) => section.status === 'completed',
  ).length;
  const overallProgressPercent =
    totalSections > 0
      ? Math.round(
          sections.reduce((sum, section) => sum + section.progressPercent, 0) /
            totalSections,
        )
      : 0;

  return {
    subjectCode: subject.shortCode,
    subjectName: subject.name,
    iconKey: subject.iconKey,
    trackBadge: `${levelLabel} Track`,
    description:
      subject.description ??
      `Complete ${subject.name} from basics to interview level with concepts, examples and practice.`,
    hinglishDescription:
      subject.hinglishDescription ??
      `${subject.name} basics se interview level tak simple concepts aur examples ke sath seekhein.`,
    totalSections,
    completedSections,
    overallProgressPercent,
  };
}

const completedCount = JS_BEGINNER_CURRICULUM_SECTIONS.filter(
  (section) => section.status === 'completed',
).length;

const overallProgress = Math.round(
  JS_BEGINNER_CURRICULUM_SECTIONS.reduce(
    (sum, section) => sum + section.progressPercent,
    0,
  ) / JS_BEGINNER_CURRICULUM_SECTIONS.length,
);

export const LEARN_MOCK_DATA: LearnPageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  subjects: LEARN_SUBJECT_OPTIONS,
  subject: {
    subjectCode: 'JS',
    subjectName: 'JavaScript',
    iconKey: 'js',
    trackBadge: 'Beginner Track',
    description:
      'Complete JavaScript from basics to interview level with concepts, examples, and practice.',
    hinglishDescription:
      'Basics se interview level tak complete JavaScript seekhein — simple concepts, examples aur practice ke sath.',
    totalSections: JS_BEGINNER_CURRICULUM_SECTIONS.length,
    completedSections: completedCount,
    overallProgressPercent: overallProgress,
  },
  levels: LEARN_LEVEL_OPTIONS,
  sections: JS_BEGINNER_CURRICULUM_SECTIONS,
  journeySteps: LEARNING_JOURNEY_STEPS,
  defaultSelectedSectionId: 'functions-scope',
  categories: LEARN_CATEGORIES,
  subcategories: LEARN_SUBCATEGORIES,
  learningPaths: LEARN_PATH_CATALOG,
  subjectCatalog: LEARN_SUBJECT_CATALOG,
  sectionsBySubject: LEARN_SECTIONS_BY_SUBJECT,
  userContext: DEFAULT_LEARN_USER_CONTEXT,
};
