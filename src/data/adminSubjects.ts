import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import {
  ADMIN_LEARNING_PATHS_MOCK_DATA,
  resolveLearningPaths,
} from '@/data/adminLearningPaths';
import type {
  LearningPathSubject,
  ResolvedSubjectDetail,
  Subject,
  SubjectAssignedLearningPathItem,
  SubjectCategoryCoverageItem,
  SubjectListItem,
  SubjectStatusFilter,
} from '@/types/adminSubjects';

/**
 * 28 Reusable Master Subject records:
 * - 17 Published
 * - 6 Draft
 * - 4 Archived
 * - 1 In Review
 * Total = 28 unique Subjects (no duplicate subjects across Categories).
 */
export const ADMIN_SUBJECTS_MOCK_DATA: Subject[] = [
  {
    id: 'subject-001',
    name: 'Mathematics',
    slug: 'mathematics',
    description:
      'Core mathematics concepts, formulas and problem solving for various exams.',
    icon: 'sigma',
    tone: 'secondary',
    status: 'published',
    createdAt: 'Jan 08, 2025, 09:30 AM',
    updatedAt: 'Jan 20, 2025, 02:15 PM',
  },
  {
    id: 'subject-002',
    name: 'JavaScript',
    slug: 'javascript',
    description:
      'JavaScript fundamentals to advanced concepts with practical examples.',
    icon: 'code',
    tone: 'success',
    status: 'published',
    createdAt: 'Jan 09, 2025, 10:00 AM',
    updatedAt: 'Jan 21, 2025, 04:40 PM',
  },
  {
    id: 'subject-003',
    name: 'Data Structures',
    slug: 'data-structures',
    description:
      'Learn core data structures and algorithms with coding practice.',
    icon: 'database',
    tone: 'brand',
    status: 'in_review',
    createdAt: 'Jan 10, 2025, 11:15 AM',
    updatedAt: 'Jan 22, 2025, 01:10 PM',
  },
  {
    id: 'subject-004',
    name: 'Frontend Development',
    slug: 'frontend-development',
    description:
      'Build modern web interfaces using HTML, CSS, JavaScript and frameworks.',
    icon: 'monitor',
    tone: 'secondary',
    status: 'draft',
    createdAt: 'Jan 11, 2025, 02:00 PM',
    updatedAt: 'Jan 23, 2025, 10:25 AM',
  },
  {
    id: 'subject-005',
    name: 'Reasoning',
    slug: 'reasoning',
    description:
      'Logical and analytical reasoning for competitive exams such as SSC and Banking.',
    icon: 'target',
    tone: 'warning',
    status: 'published',
    createdAt: 'Jan 12, 2025, 09:45 AM',
    updatedAt: 'Jan 23, 2025, 05:00 PM',
  },
  {
    id: 'subject-006',
    name: 'HTML',
    slug: 'html',
    description:
      'Semantic HTML5 structure, forms, accessibility, and modern web markup essentials.',
    icon: 'file-code',
    tone: 'warning',
    status: 'published',
    createdAt: 'Jan 12, 2025, 01:10 PM',
    updatedAt: 'Jan 24, 2025, 09:20 AM',
  },
  {
    id: 'subject-007',
    name: 'CSS',
    slug: 'css',
    description:
      'Responsive layouts with Flexbox, Grid, typography, animations, and design systems.',
    icon: 'palette',
    tone: 'brand',
    status: 'published',
    createdAt: 'Jan 13, 2025, 10:30 AM',
    updatedAt: 'Jan 24, 2025, 11:45 AM',
  },
  {
    id: 'subject-008',
    name: 'TypeScript',
    slug: 'typescript',
    description:
      'Static typing, generics, utility types, and scalable TypeScript architecture.',
    icon: 'braces',
    tone: 'brand',
    status: 'published',
    createdAt: 'Jan 13, 2025, 03:20 PM',
    updatedAt: 'Jan 24, 2025, 04:10 PM',
  },
  {
    id: 'subject-009',
    name: 'React',
    slug: 'react',
    description:
      'Component architecture, hooks, state management, and performance optimization in React.',
    icon: 'atom',
    tone: 'info',
    status: 'published',
    createdAt: 'Jan 14, 2025, 09:00 AM',
    updatedAt: 'Jan 25, 2025, 10:30 AM',
  },
  {
    id: 'subject-010',
    name: 'Angular',
    slug: 'angular',
    description:
      'Modular frontend engineering with Angular components, RxJS, routing, and forms.',
    icon: 'layers',
    tone: 'secondary',
    status: 'draft',
    createdAt: 'Jan 14, 2025, 02:40 PM',
    updatedAt: 'Jan 25, 2025, 01:15 PM',
  },
  {
    id: 'subject-011',
    name: 'Node.js',
    slug: 'nodejs',
    description:
      'Event-driven server development, REST APIs, streams, and middleware with Node.js.',
    icon: 'server',
    tone: 'success',
    status: 'published',
    createdAt: 'Jan 15, 2025, 10:15 AM',
    updatedAt: 'Jan 25, 2025, 03:50 PM',
  },
  {
    id: 'subject-012',
    name: 'SQL',
    slug: 'sql',
    description:
      'Relational queries, joins, aggregations, indexing, and query tuning for SQL databases.',
    icon: 'table',
    tone: 'brand',
    status: 'published',
    createdAt: 'Jan 15, 2025, 04:00 PM',
    updatedAt: 'Jan 26, 2025, 09:40 AM',
  },
  {
    id: 'subject-013',
    name: 'MongoDB',
    slug: 'mongodb',
    description:
      'Document data modeling, aggregation pipelines, indexing, and NoSQL schema patterns.',
    icon: 'hard-drive',
    tone: 'success',
    status: 'draft',
    createdAt: 'Jan 16, 2025, 11:00 AM',
    updatedAt: 'Jan 26, 2025, 02:00 PM',
  },
  {
    id: 'subject-014',
    name: 'Database Management Systems',
    slug: 'database-management-systems',
    description:
      'Normalization, ACID transactions, concurrency control, and relational storage internals.',
    icon: 'database',
    tone: 'info',
    status: 'published',
    createdAt: 'Jan 16, 2025, 03:30 PM',
    updatedAt: 'Jan 26, 2025, 05:25 PM',
  },
  {
    id: 'subject-015',
    name: 'Operating Systems',
    slug: 'operating-systems',
    description:
      'Processes, threads, CPU scheduling, memory management, deadlocks, and file systems.',
    icon: 'cpu',
    tone: 'secondary',
    status: 'published',
    createdAt: 'Jan 17, 2025, 09:20 AM',
    updatedAt: 'Jan 27, 2025, 11:05 AM',
  },
  {
    id: 'subject-016',
    name: 'Computer Networks',
    slug: 'computer-networks',
    description:
      'OSI/TCP-IP models, HTTP/HTTPS, DNS, routing protocols, and network security basics.',
    icon: 'network',
    tone: 'brand',
    status: 'published',
    createdAt: 'Jan 17, 2025, 01:50 PM',
    updatedAt: 'Jan 27, 2025, 04:30 PM',
  },
  {
    id: 'subject-017',
    name: 'Object-Oriented Programming',
    slug: 'object-oriented-programming',
    description:
      'Encapsulation, inheritance, polymorphism, abstraction, and SOLID design principles.',
    icon: 'boxes',
    tone: 'secondary',
    status: 'published',
    createdAt: 'Jan 18, 2025, 10:10 AM',
    updatedAt: 'Jan 28, 2025, 10:00 AM',
  },
  {
    id: 'subject-018',
    name: 'Python',
    slug: 'python',
    description:
      'Python programming fundamentals, data handling, scripting, and problem solving.',
    icon: 'terminal',
    tone: 'info',
    status: 'published',
    createdAt: 'Jan 18, 2025, 02:30 PM',
    updatedAt: 'Jan 28, 2025, 01:45 PM',
  },
  {
    id: 'subject-019',
    name: 'Java',
    slug: 'java',
    description:
      'Core Java, collections framework, multithreading, JVM internals, and interview prep.',
    icon: 'coffee',
    tone: 'warning',
    status: 'published',
    createdAt: 'Jan 19, 2025, 09:50 AM',
    updatedAt: 'Jan 28, 2025, 04:20 PM',
  },
  {
    id: 'subject-020',
    name: 'Algorithms',
    slug: 'algorithms',
    description:
      'Sorting, searching, dynamic programming, greedy strategies, and graph algorithms.',
    icon: 'git-branch',
    tone: 'brand',
    status: 'draft',
    createdAt: 'Jan 19, 2025, 03:15 PM',
    updatedAt: 'Jan 29, 2025, 09:30 AM',
  },
  {
    id: 'subject-021',
    name: 'Quantitative Aptitude',
    slug: 'quantitative-aptitude',
    description:
      'Arithmetic, percentages, profit and loss, number systems, and time-speed shortcuts.',
    icon: 'calculator',
    tone: 'warning',
    status: 'published',
    createdAt: 'Jan 20, 2025, 11:00 AM',
    updatedAt: 'Jan 29, 2025, 12:10 PM',
  },
  {
    id: 'subject-022',
    name: 'English',
    slug: 'english',
    description:
      'Grammar rules, reading comprehension, vocabulary, and verbal ability practice.',
    icon: 'book-open',
    tone: 'brand',
    status: 'published',
    createdAt: 'Jan 20, 2025, 02:20 PM',
    updatedAt: 'Jan 29, 2025, 03:40 PM',
  },
  {
    id: 'subject-023',
    name: 'General Knowledge',
    slug: 'general-knowledge',
    description:
      'Current affairs, Indian polity, geography, economics, and static awareness topics.',
    icon: 'globe',
    tone: 'info',
    status: 'draft',
    createdAt: 'Jan 21, 2025, 10:00 AM',
    updatedAt: 'Jan 30, 2025, 10:15 AM',
  },
  {
    id: 'subject-024',
    name: 'General Science',
    slug: 'general-science',
    description:
      'Everyday physics, chemistry, and life sciences concepts for school and exam prep.',
    icon: 'flask',
    tone: 'success',
    status: 'draft',
    createdAt: 'Jan 21, 2025, 04:05 PM',
    updatedAt: 'Jan 30, 2025, 02:50 PM',
  },
  {
    id: 'subject-025',
    name: 'Physics',
    slug: 'physics',
    description:
      'Mechanics, electricity, magnetism, optics, and numerical problem solving.',
    icon: 'zap',
    tone: 'brand',
    status: 'archived',
    createdAt: 'Jan 22, 2025, 09:30 AM',
    updatedAt: 'Jan 31, 2025, 11:20 AM',
  },
  {
    id: 'subject-026',
    name: 'Chemistry',
    slug: 'chemistry',
    description:
      'Physical, organic, and inorganic chemistry concepts, reactions, and equations.',
    icon: 'beaker',
    tone: 'secondary',
    status: 'archived',
    createdAt: 'Jan 22, 2025, 01:40 PM',
    updatedAt: 'Jan 31, 2025, 02:05 PM',
  },
  {
    id: 'subject-027',
    name: 'Biology',
    slug: 'biology',
    description:
      'Cell biology, genetics, human physiology, and ecology fundamentals for school exams.',
    icon: 'dna',
    tone: 'success',
    status: 'archived',
    createdAt: 'Jan 23, 2025, 10:25 AM',
    updatedAt: 'Feb 01, 2025, 09:15 AM',
  },
  {
    id: 'subject-028',
    name: 'History',
    slug: 'history',
    description:
      'Ancient, medieval, and modern history timelines and key events for board and govt exams.',
    icon: 'landmark',
    tone: 'warning',
    status: 'archived',
    createdAt: 'Jan 23, 2025, 03:10 PM',
    updatedAt: 'Feb 01, 2025, 04:00 PM',
  },
];

/**
 * 96 unique Subject-to-Learning-Path many-to-many mappings referencing existing
 * Learning Path IDs (`path-001`..`path-012`) and Subject IDs (`subject-001`..`subject-028`).
 * Category Coverage and Learning Path counts are derived directly from this mapping table.
 */
const SUBJECT_TO_LEARNING_PATH_IDS: Record<string, string[]> = {
  // Primary 5 sample subjects (6, 5, 4, 4, 5 = 24 mappings)
  'subject-001': [
    'path-001',
    'path-006',
    'path-007',
    'path-004',
    'path-011',
    'path-012',
  ],
  'subject-002': ['path-003', 'path-005', 'path-009', 'path-002', 'path-008'],
  'subject-003': ['path-002', 'path-008', 'path-003', 'path-009'],
  'subject-004': ['path-003', 'path-005', 'path-009', 'path-010'],
  'subject-005': ['path-004', 'path-011', 'path-012', 'path-002', 'path-008'],

  // Additional 23 subjects (72 mappings; total 24 + 72 = 96)
  'subject-006': ['path-003', 'path-005', 'path-002', 'path-008'],
  'subject-007': ['path-003', 'path-005', 'path-002', 'path-008'],
  'subject-008': ['path-003', 'path-005', 'path-009'],
  'subject-009': ['path-003', 'path-005', 'path-012'],
  'subject-010': ['path-003', 'path-012'],
  'subject-011': ['path-009', 'path-003', 'path-002', 'path-012'],
  'subject-012': ['path-009', 'path-010', 'path-002', 'path-008', 'path-012'],
  'subject-013': ['path-009', 'path-005', 'path-002'],
  'subject-014': ['path-002', 'path-008', 'path-009', 'path-012'],
  'subject-015': ['path-002', 'path-008', 'path-012'],
  'subject-016': ['path-002', 'path-008', 'path-012'],
  'subject-017': ['path-002', 'path-008', 'path-009', 'path-012'],
  'subject-018': ['path-007', 'path-002', 'path-008', 'path-010'],
  'subject-019': ['path-002', 'path-008', 'path-012'],
  'subject-020': ['path-002', 'path-008', 'path-009', 'path-012'],
  'subject-021': ['path-004', 'path-011', 'path-012'],
  'subject-022': ['path-001', 'path-006', 'path-004', 'path-011'],
  'subject-023': ['path-004', 'path-011'],
  'subject-024': ['path-001', 'path-006', 'path-004'],
  'subject-025': ['path-001', 'path-007'],
  'subject-026': ['path-001', 'path-007'],
  'subject-027': ['path-001'],
  'subject-028': ['path-006', 'path-004'],
};

export const ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA: LearningPathSubject[] =
  Object.entries(SUBJECT_TO_LEARNING_PATH_IDS).flatMap(
    ([subjectId, learningPathIds]) =>
      learningPathIds.map((learningPathId) => ({
        learningPathId,
        subjectId,
      })),
  );

const RESOLVED_LEARNING_PATHS = resolveLearningPaths(
  ADMIN_LEARNING_PATHS_MOCK_DATA,
);

const RESOLVED_LEARNING_PATH_BY_ID = new Map(
  RESOLVED_LEARNING_PATHS.map((path) => [path.id, path]),
);

/**
 * Derives SubjectListItem view models by joining Subject master records
 * with LearningPathSubject mappings and existing Learning Path -> Subcategory -> Category relations.
 */
export function resolveSubjectListItems(
  subjects: Subject[],
  mappings: LearningPathSubject[] = ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA,
): SubjectListItem[] {
  const pathIdsBySubject = new Map<string, string[]>();

  for (const mapping of mappings) {
    if (!RESOLVED_LEARNING_PATH_BY_ID.has(mapping.learningPathId)) continue;
    const existing = pathIdsBySubject.get(mapping.subjectId) ?? [];
    if (!existing.includes(mapping.learningPathId)) {
      existing.push(mapping.learningPathId);
      pathIdsBySubject.set(mapping.subjectId, existing);
    }
  }

  return subjects.map((subject) => {
    const learningPathIds = pathIdsBySubject.get(subject.id) ?? [];
    const seenCategoryIds = new Set<string>();
    const categoryCoverage: SubjectCategoryCoverageItem[] = [];

    for (const pathId of learningPathIds) {
      const resolvedPath = RESOLVED_LEARNING_PATH_BY_ID.get(pathId);
      if (!resolvedPath || !resolvedPath.categoryId) continue;

      if (!seenCategoryIds.has(resolvedPath.categoryId)) {
        seenCategoryIds.add(resolvedPath.categoryId);
        categoryCoverage.push({
          id: resolvedPath.categoryId,
          name: resolvedPath.categoryName,
          icon: resolvedPath.categoryIcon,
          tone: resolvedPath.categoryTone,
        });
      }
    }

    return {
      ...subject,
      learningPathIds,
      learningPathCount: learningPathIds.length,
      categoryCoverage,
    };
  });
}

export const ADMIN_SUBJECT_CATEGORY_FILTER_OPTIONS = [
  {value: 'all', label: 'All Categories'},
  ...ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  })),
];

/**
 * Returns Learning Path filter options dependent on the selected Category ID.
 * When `selectedCategoryId === 'all'`, returns all Learning Paths.
 */
export function getSubjectLearningPathFilterOptions(
  selectedCategoryId: string,
): Array<{value: string; label: string}> {
  const scopedPaths =
    selectedCategoryId === 'all'
      ? RESOLVED_LEARNING_PATHS
      : RESOLVED_LEARNING_PATHS.filter(
          (path) => path.categoryId === selectedCategoryId,
        );

  return [
    {value: 'all', label: 'All Learning Paths'},
    ...scopedPaths.map((path) => ({
      value: path.id,
      label: path.name,
    })),
  ];
}

export const ADMIN_SUBJECT_STATUS_FILTER_OPTIONS: Array<{
  value: SubjectStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'published', label: 'Published'},
  {value: 'in_review', label: 'In Review'},
  {value: 'draft', label: 'Draft'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_SUBJECT_PAGE_SIZE_OPTIONS = [
  {value: '5', label: '5'},
  {value: '10', label: '10'},
  {value: '20', label: '20'},
] as const;

export const ADMIN_SUBJECT_ASSIGNABLE_LEARNING_PATHS = RESOLVED_LEARNING_PATHS;

export const SUBJECT_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugifySubjectName(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export const ADMIN_SUBJECT_KEY_RULES = [
  'A Subject is a reusable master record.',
  'It can be assigned to multiple Learning Paths.',
  'It is not directly tied to a single Category or Subcategory.',
  'The same Subject can be used across different domains, such as JavaScript for Frontend Development and B.Tech CSE.',
] as const;

export const ADMIN_SUBJECT_ASSIGNMENT_EXAMPLES = [
  {
    id: 'assign-ex-1',
    learningPath: 'Frontend Development',
    category: 'Working Professional',
    tone: 'success' as const,
  },
  {
    id: 'assign-ex-2',
    learningPath: 'B.Tech CSE',
    category: 'College Student',
    tone: 'secondary' as const,
  },
  {
    id: 'assign-ex-3',
    learningPath: 'React Development',
    category: 'Working Professional',
    tone: 'warning' as const,
  },
] as const;

export const ADMIN_SUBJECT_CHIP_EXAMPLES = [
  {id: 'chip-math', label: 'Mathematics', icon: 'sigma' as const, tone: 'secondary' as const},
  {id: 'chip-js', label: 'JavaScript', icon: 'code' as const, tone: 'success' as const},
  {id: 'chip-ds', label: 'Data Structures', icon: 'database' as const, tone: 'brand' as const},
  {id: 'chip-reason', label: 'Reasoning', icon: 'target' as const, tone: 'warning' as const},
  {id: 'chip-eng', label: 'English', icon: 'book-open' as const, tone: 'brand' as const},
  {id: 'chip-os', label: 'Operating Systems', icon: 'monitor' as const, tone: 'secondary' as const},
] as const;

export const ADMIN_SUBJECT_EDIT_QUICK_NOTES = [
  'A Subject can be assigned to multiple Learning Paths.',
  'Updating Subject details will not automatically modify existing content.',
  'Learning Path assignments can be added or removed.',
  'The Subject remains a reusable master record.',
] as const;

/**
 * Resolves a single Subject master record by exact ID along with its
 * saved Learning Path mappings and derived Category / Subcategory metadata.
 * Returns null when the ID does not match any existing Subject.
 */
export function getResolvedSubjectById(
  subjectId: string,
): ResolvedSubjectDetail | null {
  const matchedSubject = ADMIN_SUBJECTS_MOCK_DATA.find(
    (subject) => subject.id === subjectId,
  );
  if (!matchedSubject) return null;

  const [resolvedItem] = resolveSubjectListItems(
    [matchedSubject],
    ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA,
  );
  if (!resolvedItem) return null;

  const assignedLearningPaths: SubjectAssignedLearningPathItem[] = [];
  for (const pathId of resolvedItem.learningPathIds) {
    const resolvedPath = RESOLVED_LEARNING_PATH_BY_ID.get(pathId);
    if (!resolvedPath) continue;

    assignedLearningPaths.push({
      id: resolvedPath.id,
      name: resolvedPath.name,
      categoryId: resolvedPath.categoryId,
      categoryName: resolvedPath.categoryName,
      categoryTone: resolvedPath.categoryTone,
      subcategoryId: resolvedPath.subcategoryId,
      subcategoryName: resolvedPath.subcategoryName,
      icon: resolvedPath.icon,
    });
  }

  return {
    ...resolvedItem,
    assignedLearningPaths,
  };
}

/**
 * Order-independent comparison of two Learning Path ID lists.
 * Deduplicates each list before checking set equality.
 */
export function areLearningPathIdSetsEqual(
  leftIds: string[],
  rightIds: string[],
): boolean {
  const leftSet = new Set(leftIds);
  const rightSet = new Set(rightIds);
  if (leftSet.size !== rightSet.size) return false;
  for (const id of leftSet) {
    if (!rightSet.has(id)) return false;
  }
  return true;
}
