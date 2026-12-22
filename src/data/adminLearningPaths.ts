import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import {ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT} from '@/data/adminCategoryForm';
import type {AdminCategoryRecord} from '@/types/adminCategories';
import type {
  LearningPath,
  LearningPathIconOption,
  LearningPathMockStats,
  LearningPathStatusFilter,
  LearningPathSubcategoryRef,
  ResolvedLearningPath,
} from '@/types/adminLearningPaths';

/**
 * Canonical Category lookup derived directly from ADMIN_CATEGORIES_MOCK_DATA
 * (no duplicate Category master dataset).
 */
const CATEGORY_BY_ID = new Map<string, AdminCategoryRecord>(
  ADMIN_CATEGORIES_MOCK_DATA.map((category) => [category.id, category]),
);

/**
 * Canonical Subcategory list derived directly from shared
 * ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT so every Learning Path links
 * via stable `subcategoryId` -> parent `categoryId`.
 */
export const ADMIN_LEARNING_PATH_SUBCATEGORIES: LearningPathSubcategoryRef[] =
  Object.entries(ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT).flatMap(
    ([categoryId, subcategories]) =>
      subcategories.map((sub) => ({
        id: sub.id,
        categoryId,
        name: sub.name,
      })),
  );

const SUBCATEGORY_BY_ID = new Map<string, LearningPathSubcategoryRef>(
  ADMIN_LEARNING_PATH_SUBCATEGORIES.map((sub) => [sub.id, sub]),
);

/**
 * 12 realistic mock Learning Path records aligned with v1.1 architecture:
 * - 4 Published
 * - 3 In Review
 * - 3 Draft
 * - 2 Archived
 * Every record references a valid `subcategoryId` from shared Categories mock data.
 */
export const ADMIN_LEARNING_PATHS_MOCK_DATA: LearningPath[] = [
  {
    id: 'path-001',
    subcategoryId: 'sub-001',
    name: 'CBSE Class 10',
    slug: 'cbse-class-10',
    description:
      'Complete CBSE Class 10 syllabus with concepts and practice.',
    icon: 'graduation-cap',
    tone: 'brand',
    subjectCount: 5,
    status: 'published',
    createdAt: 'Jan 12, 2025, 10:15 AM',
    updatedAt: 'Jan 18, 2025, 04:20 PM',
  },
  {
    id: 'path-002',
    subcategoryId: 'sub-002',
    name: 'B.Tech CSE',
    slug: 'btech-cse',
    description: 'Core Computer Science subjects for B.Tech CSE students.',
    icon: 'code',
    tone: 'success',
    subjectCount: 8,
    status: 'published',
    createdAt: 'Jan 13, 2025, 11:00 AM',
    updatedAt: 'Jan 19, 2025, 02:10 PM',
  },
  {
    id: 'path-003',
    subcategoryId: 'sub-003',
    name: 'Frontend Development',
    slug: 'frontend-development',
    description:
      'Learn frontend development with HTML, CSS, JavaScript and modern tools.',
    icon: 'monitor',
    tone: 'secondary',
    subjectCount: 6,
    status: 'in_review',
    createdAt: 'Jan 14, 2025, 09:30 AM',
    updatedAt: 'Jan 20, 2025, 05:00 PM',
  },
  {
    id: 'path-004',
    subcategoryId: 'sub-004',
    name: 'SSC CGL',
    slug: 'ssc-cgl',
    description:
      'Complete preparation for SSC CGL with topic-wise learning and practice.',
    icon: 'landmark',
    tone: 'warning',
    subjectCount: 7,
    status: 'draft',
    createdAt: 'Jan 15, 2025, 01:45 PM',
    updatedAt: 'Jan 21, 2025, 11:30 AM',
  },
  {
    id: 'path-005',
    subcategoryId: 'sub-003',
    name: 'React Development',
    slug: 'react-development',
    description: 'Learn React.js from fundamentals to advanced concepts.',
    icon: 'atom',
    tone: 'brand',
    subjectCount: 5,
    status: 'published',
    createdAt: 'Jan 16, 2025, 03:20 PM',
    updatedAt: 'Jan 22, 2025, 09:15 AM',
  },
  {
    id: 'path-006',
    subcategoryId: 'sub-001',
    name: 'ICSE Class 10',
    slug: 'icse-class-10',
    description:
      'Structured ICSE Class 10 syllabus covering mathematics, science, and computer applications.',
    icon: 'book-open',
    tone: 'brand',
    subjectCount: 6,
    status: 'in_review',
    createdAt: 'Jan 17, 2025, 10:00 AM',
    updatedAt: 'Jan 22, 2025, 04:40 PM',
  },
  {
    id: 'path-007',
    subcategoryId: 'sub-001-class-12',
    name: 'CBSE Class 12',
    slug: 'cbse-class-12',
    description:
      'Board exam preparation for CBSE Class 12 Science and Computer Science tracks.',
    icon: 'graduation-cap',
    tone: 'brand',
    subjectCount: 6,
    status: 'published',
    createdAt: 'Jan 18, 2025, 12:15 PM',
    updatedAt: 'Jan 23, 2025, 01:05 PM',
  },
  {
    id: 'path-008',
    subcategoryId: 'sub-002-bca',
    name: 'BCA General',
    slug: 'bca-general',
    description:
      'Foundational computer applications, programming, and database subjects for BCA students.',
    icon: 'layers',
    tone: 'success',
    subjectCount: 5,
    status: 'draft',
    createdAt: 'Jan 19, 2025, 02:30 PM',
    updatedAt: 'Jan 24, 2025, 10:50 AM',
  },
  {
    id: 'path-009',
    subcategoryId: 'sub-003',
    name: 'Backend Development',
    slug: 'backend-development',
    description:
      'Build scalable APIs, relational databases, authentication, and backend architectures.',
    icon: 'server',
    tone: 'secondary',
    subjectCount: 6,
    status: 'in_review',
    createdAt: 'Jan 20, 2025, 04:10 PM',
    updatedAt: 'Jan 25, 2025, 03:15 PM',
  },
  {
    id: 'path-010',
    subcategoryId: 'sub-003-data',
    name: 'Data Analytics',
    slug: 'data-analytics',
    description:
      'Master SQL, Python data workflows, exploratory analysis, and reporting fundamentals.',
    icon: 'bar-chart',
    tone: 'info',
    subjectCount: 4,
    status: 'draft',
    createdAt: 'Jan 21, 2025, 11:20 AM',
    updatedAt: 'Jan 26, 2025, 09:30 AM',
  },
  {
    id: 'path-011',
    subcategoryId: 'sub-004-banking',
    name: 'Banking Exams',
    slug: 'banking-exams',
    description:
      'Quantitative aptitude, logical reasoning, and English preparation for IBPS and SBI exams.',
    icon: 'briefcase',
    tone: 'warning',
    subjectCount: 5,
    status: 'archived',
    createdAt: 'Jan 22, 2025, 09:45 AM',
    updatedAt: 'Jan 27, 2025, 05:10 PM',
  },
  {
    id: 'path-012',
    subcategoryId: 'sub-004-it',
    name: 'IT Interview Preparation',
    slug: 'it-interview-preparation',
    description:
      'DSA problem solving, core CS fundamentals, and technical interview preparation for IT roles.',
    icon: 'target',
    tone: 'warning',
    subjectCount: 7,
    status: 'archived',
    createdAt: 'Jan 23, 2025, 03:00 PM',
    updatedAt: 'Jan 28, 2025, 02:25 PM',
  },
];

/**
 * Resolves each Learning Path's Subcategory and parent Category via stable IDs
 * so Category values are always derived from Subcategory -> Category relations.
 */
export function resolveLearningPaths(
  paths: LearningPath[],
): ResolvedLearningPath[] {
  return paths.map((path) => {
    const subcategory = SUBCATEGORY_BY_ID.get(path.subcategoryId);
    const category = subcategory
      ? CATEGORY_BY_ID.get(subcategory.categoryId)
      : undefined;

    return {
      ...path,
      subcategoryName: subcategory?.name ?? 'Unknown Subcategory',
      categoryId: category?.id ?? '',
      categoryName: category?.name ?? 'Unknown Category',
      categoryIcon: category?.icon ?? 'school',
      categoryTone: category?.tone ?? 'brand',
    };
  });
}

export const ADMIN_LEARNING_PATH_CATEGORY_FILTER_OPTIONS = [
  {value: 'all', label: 'All Categories'},
  ...ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  })),
];

/**
 * Returns Subcategory filter options scoped to the selected Category ID.
 * When `selectedCategoryId === 'all'`, returns all Subcategories and
 * disambiguates any duplicate Subcategory names with their parent Category.
 */
export function getSubcategoryFilterOptions(selectedCategoryId: string): Array<{
  value: string;
  label: string;
}> {
  const scopedSubcategories =
    selectedCategoryId === 'all'
      ? ADMIN_LEARNING_PATH_SUBCATEGORIES
      : ADMIN_LEARNING_PATH_SUBCATEGORIES.filter(
          (sub) => sub.categoryId === selectedCategoryId,
        );

  const nameCounts = new Map<string, number>();
  for (const sub of scopedSubcategories) {
    const key = sub.name.trim().toLowerCase();
    nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
  }

  return [
    {value: 'all', label: 'All Subcategories'},
    ...scopedSubcategories.map((sub) => {
      const hasDuplicateName =
        (nameCounts.get(sub.name.trim().toLowerCase()) ?? 0) > 1;
      const parentName = CATEGORY_BY_ID.get(sub.categoryId)?.name;

      return {
        value: sub.id,
        label:
          hasDuplicateName && parentName
            ? `${sub.name} (${parentName})`
            : sub.name,
      };
    }),
  ];
}

export const ADMIN_LEARNING_PATH_STATUS_FILTER_OPTIONS: Array<{
  value: LearningPathStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'published', label: 'Published'},
  {value: 'in_review', label: 'In Review'},
  {value: 'draft', label: 'Draft'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_LEARNING_PATH_PAGE_SIZE_OPTIONS = [
  {value: '5', label: '5'},
  {value: '10', label: '10'},
  {value: '20', label: '20'},
] as const;

export const ADMIN_LEARNING_PATH_FORM_CATEGORY_OPTIONS =
  ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  }));

export function getFormSubcategoryOptionsForCategory(
  categoryId: string,
): Array<{value: string; label: string}> {
  if (!categoryId) return [];

  return ADMIN_LEARNING_PATH_SUBCATEGORIES.filter(
    (sub) => sub.categoryId === categoryId,
  ).map((sub) => ({
    value: sub.id,
    label: sub.name,
  }));
}

export const ADMIN_LEARNING_PATH_ICON_OPTIONS: LearningPathIconOption[] = [
  {id: 'layers', label: 'Layers', tone: 'brand', group: 'primary'},
  {id: 'code', label: 'Code', tone: 'success', group: 'primary'},
  {id: 'monitor', label: 'Monitor', tone: 'secondary', group: 'primary'},
  {
    id: 'graduation-cap',
    label: 'Graduation Cap',
    tone: 'warning',
    group: 'primary',
  },
  {id: 'book-open', label: 'Book Open', tone: 'info', group: 'primary'},
  {id: 'database', label: 'Database', tone: 'brand', group: 'primary'},
  {id: 'atom', label: 'Atom', tone: 'secondary', group: 'primary'},
  {id: 'bar-chart', label: 'Chart', tone: 'error', group: 'primary'},
  {id: 'target', label: 'Target', tone: 'warning', group: 'primary'},
  {id: 'server', label: 'Backend Server', tone: 'secondary', group: 'more'},
  {id: 'landmark', label: 'Government Exams', tone: 'warning', group: 'more'},
  {id: 'briefcase', label: 'Career & Jobs', tone: 'brand', group: 'more'},
  {id: 'terminal', label: 'Programming', tone: 'info', group: 'more'},
  {id: 'cpu', label: 'Computer Systems', tone: 'success', group: 'more'},
  {id: 'globe', label: 'Web & General', tone: 'brand', group: 'more'},
];

export const ADMIN_LEARNING_PATH_REFERENCE_EXAMPLES = [
  {
    id: 'lp-ex-1',
    name: 'CBSE Class 10',
    category: 'School Student',
    subcategory: 'Class 10',
  },
  {
    id: 'lp-ex-2',
    name: 'B.Tech CSE',
    category: 'College Student',
    subcategory: 'B.Tech',
  },
  {
    id: 'lp-ex-3',
    name: 'Frontend Development',
    category: 'Working Professional',
    subcategory: 'Software Development',
  },
  {
    id: 'lp-ex-4',
    name: 'SSC CGL',
    category: 'Job Preparation',
    subcategory: 'Government Exams',
  },
] as const;

/**
 * Record-specific illustrative mock statistics displayed on the Edit Learning Path
 * information card so each Learning Path displays distinct, realistic metadata.
 */
export const ADMIN_LEARNING_PATH_MOCK_STATS: Record<
  string,
  LearningPathMockStats
> = {
  'path-001': {
    learningPathId: 'path-001',
    sectionCount: 24,
    lessonCount: 118,
    questionCount: 360,
  },
  'path-002': {
    learningPathId: 'path-002',
    sectionCount: 38,
    lessonCount: 192,
    questionCount: 540,
  },
  'path-003': {
    learningPathId: 'path-003',
    sectionCount: 30,
    lessonCount: 145,
    questionCount: 420,
  },
  'path-004': {
    learningPathId: 'path-004',
    sectionCount: 32,
    lessonCount: 160,
    questionCount: 610,
  },
  'path-005': {
    learningPathId: 'path-005',
    sectionCount: 22,
    lessonCount: 108,
    questionCount: 315,
  },
  'path-006': {
    learningPathId: 'path-006',
    sectionCount: 26,
    lessonCount: 124,
    questionCount: 340,
  },
  'path-007': {
    learningPathId: 'path-007',
    sectionCount: 28,
    lessonCount: 136,
    questionCount: 390,
  },
  'path-008': {
    learningPathId: 'path-008',
    sectionCount: 20,
    lessonCount: 94,
    questionCount: 270,
  },
  'path-009': {
    learningPathId: 'path-009',
    sectionCount: 27,
    lessonCount: 132,
    questionCount: 380,
  },
  'path-010': {
    learningPathId: 'path-010',
    sectionCount: 18,
    lessonCount: 86,
    questionCount: 240,
  },
  'path-011': {
    learningPathId: 'path-011',
    sectionCount: 25,
    lessonCount: 112,
    questionCount: 495,
  },
  'path-012': {
    learningPathId: 'path-012',
    sectionCount: 34,
    lessonCount: 154,
    questionCount: 580,
  },
};

export function getResolvedLearningPathById(
  pathId: string,
): ResolvedLearningPath | null {
  const match = ADMIN_LEARNING_PATHS_MOCK_DATA.find(
    (item) => item.id === pathId,
  );
  if (!match) return null;

  return resolveLearningPaths([match])[0] ?? null;
}

export function getLearningPathMockStats(
  pathId: string,
): LearningPathMockStats {
  return (
    ADMIN_LEARNING_PATH_MOCK_STATS[pathId] ?? {
      learningPathId: pathId,
      sectionCount: 0,
      lessonCount: 0,
      questionCount: 0,
    }
  );
}
