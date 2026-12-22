import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import type {
  AdminCategoryIconKey,
  AdminCategoryStatus,
} from '@/types/adminCategories';
import type {
  CategoryIconOption,
  CategoryRecord,
  ContentStatus,
} from '@/types/adminCategoryForm';

const LIST_ICON_TO_FORM_ICON: Record<AdminCategoryIconKey, string> = {
  school: 'graduation-cap',
  college: 'school',
  professional: 'briefcase',
  job: 'target',
};

const LIST_STATUS_TO_FORM_STATUS: Record<AdminCategoryStatus, ContentStatus> = {
  published: 'published',
  draft: 'draft',
  'in-review': 'in_review',
  archived: 'archived',
};

export const ADMIN_PARENT_CATEGORY_OPTIONS = ADMIN_CATEGORIES_MOCK_DATA.map(
  (category) => ({
    value: category.id,
    label: category.name,
  }),
);

/**
 * Existing mock subcategories per parent Category ID for scope-aware
 * duplicate validation (case-insensitive within the same parent category only,
 * excluding the record currently being edited).
 */
export const ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT: Record<
  string,
  Array<{id: string; name: string}>
> = {
  'cat-001': [
    {id: 'sub-001-class-7', name: 'Class 7'},
    {id: 'sub-001-class-8', name: 'Class 8'},
    {id: 'sub-001-class-9', name: 'Class 9'},
    {id: 'sub-001', name: 'Class 10'},
    {id: 'sub-001-class-11', name: 'Class 11'},
    {id: 'sub-001-class-12', name: 'Class 12'},
  ],
  'cat-002': [
    {id: 'sub-002', name: 'B.Tech'},
    {id: 'sub-002-bca', name: 'BCA'},
    {id: 'sub-002-mca', name: 'MCA'},
    {id: 'sub-002-bsc', name: 'B.Sc Computer Science'},
  ],
  'cat-003': [
    {id: 'sub-003', name: 'Software Development'},
    {id: 'sub-003-data', name: 'Data Engineering'},
    {id: 'sub-003-devops', name: 'DevOps & Cloud'},
    {id: 'sub-003-sysdesign', name: 'System Design'},
  ],
  'cat-004': [
    {id: 'sub-004', name: 'Government Exams'},
    {id: 'sub-004-it', name: 'IT Job Preparation'},
    {id: 'sub-004-banking', name: 'Banking Exams'},
    {id: 'sub-004-campus', name: 'Campus Placements'},
  ],
};

/**
 * Editable mock Subcategory records so /admin/categories/[categoryId] can
 * resolve and preview both top-level Categories and Subcategories cleanly.
 */
export const ADMIN_MOCK_SUBCATEGORY_RECORDS: CategoryRecord[] = [
  {
    id: 'sub-001',
    contentType: 'subcategory',
    parentCategoryId: 'cat-001',
    name: 'Class 10',
    description:
      'Board exam preparation and core academic subjects for Class 10 students.',
    icon: 'book-open',
    status: 'published',
    learningPathsCount: 2,
    subjectsCount: 5,
    createdAt: 'Jan 12, 2025, 11:00 AM',
    updatedAt: 'Jan 18, 2025, 01:30 PM',
  },
  {
    id: 'sub-002',
    contentType: 'subcategory',
    parentCategoryId: 'cat-002',
    name: 'B.Tech',
    description:
      'Engineering curriculum, computer science fundamentals, and placement preparation.',
    icon: 'code',
    status: 'published',
    learningPathsCount: 2,
    subjectsCount: 6,
    createdAt: 'Jan 13, 2025, 02:15 PM',
    updatedAt: 'Jan 19, 2025, 10:05 AM',
  },
  {
    id: 'sub-003',
    contentType: 'subcategory',
    parentCategoryId: 'cat-003',
    name: 'Software Development',
    description:
      'Frontend, backend, and full-stack software engineering interview preparation.',
    icon: 'terminal',
    status: 'in_review',
    learningPathsCount: 2,
    subjectsCount: 4,
    createdAt: 'Jan 14, 2025, 04:00 PM',
    updatedAt: 'Jan 20, 2025, 09:40 AM',
  },
  {
    id: 'sub-004',
    contentType: 'subcategory',
    parentCategoryId: 'cat-004',
    name: 'Government Exams',
    description:
      'Aptitude, reasoning, general awareness, and quantitative preparation for government exams.',
    icon: 'award',
    status: 'draft',
    learningPathsCount: 1,
    subjectsCount: 3,
    createdAt: 'Jan 15, 2025, 01:20 PM',
    updatedAt: 'Jan 21, 2025, 03:50 PM',
  },
];

/**
 * Top-level CategoryRecord list derived directly from ADMIN_CATEGORIES_MOCK_DATA
 * to ensure single-source consistency between the Categories List and Edit pages.
 */
export const ADMIN_EDITABLE_CATEGORY_RECORDS: CategoryRecord[] =
  ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    id: category.id,
    contentType: 'category',
    parentCategoryId: null,
    name: category.name,
    description: category.description,
    icon: LIST_ICON_TO_FORM_ICON[category.icon],
    status: LIST_STATUS_TO_FORM_STATUS[category.status],
    subcategoriesCount: category.subcategoriesCount,
    learningPathsCount: category.learningPathsCount,
    subjectsCount: category.subjectsCount,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  }));

export function getAdminCategoryRecordById(
  categoryId: string,
): CategoryRecord | null {
  const topLevelMatch = ADMIN_EDITABLE_CATEGORY_RECORDS.find(
    (record) => record.id === categoryId,
  );
  if (topLevelMatch) {
    return topLevelMatch;
  }

  return (
    ADMIN_MOCK_SUBCATEGORY_RECORDS.find((record) => record.id === categoryId) ??
    null
  );
}

export function getParentCategoryNameById(
  parentCategoryId: string | null,
): string | null {
  if (!parentCategoryId) return null;
  return (
    ADMIN_CATEGORIES_MOCK_DATA.find((cat) => cat.id === parentCategoryId)
      ?.name ?? null
  );
}

export const ADMIN_CATEGORY_ICON_OPTIONS: CategoryIconOption[] = [
  {id: 'graduation-cap', label: 'Graduation Cap', tone: 'brand', group: 'primary'},
  {id: 'school', label: 'School', tone: 'success', group: 'primary'},
  {id: 'briefcase', label: 'Briefcase', tone: 'secondary', group: 'primary'},
  {id: 'target', label: 'Target', tone: 'warning', group: 'primary'},
  {id: 'book-open', label: 'Book Open', tone: 'info', group: 'primary'},
  {id: 'code', label: 'Code', tone: 'brand', group: 'primary'},
  {id: 'network', label: 'Hierarchy', tone: 'secondary', group: 'primary'},
  {id: 'layers', label: 'Layers', tone: 'brand', group: 'primary'},
  {id: 'cpu', label: 'Computer Science', tone: 'info', group: 'more'},
  {id: 'database', label: 'Database', tone: 'secondary', group: 'more'},
  {id: 'globe', label: 'Web & General', tone: 'brand', group: 'more'},
  {id: 'award', label: 'Achievements & Exams', tone: 'warning', group: 'more'},
  {id: 'calculator', label: 'Mathematics', tone: 'success', group: 'more'},
  {id: 'terminal', label: 'Programming', tone: 'brand', group: 'more'},
];

export const ADMIN_CATEGORY_STATUS_OPTIONS: Array<{
  value: ContentStatus;
  label: string;
  badgeClass: string;
}> = [
  {
    value: 'published',
    label: 'Published',
    badgeClass: 'bg-success-bg text-success-text border-success/20',
  },
  {
    value: 'draft',
    label: 'Draft',
    badgeClass: 'bg-brand-soft text-brand border-brand/20',
  },
  {
    value: 'in_review',
    label: 'In Review',
    badgeClass: 'bg-warning-soft text-warning-text border-warning/20',
  },
  {
    value: 'archived',
    label: 'Archived',
    badgeClass: 'bg-subtle text-ink-muted border-border',
  },
];

export const ADMIN_HIERARCHY_EXAMPLES = [
  {
    id: 'ex-school',
    category: 'School Student',
    subcategory: 'Class 10',
    icon: 'graduation-cap',
    tone: 'brand' as const,
  },
  {
    id: 'ex-college',
    category: 'College Student',
    subcategory: 'B.Tech',
    icon: 'school',
    tone: 'success' as const,
  },
  {
    id: 'ex-professional',
    category: 'Working Professional',
    subcategory: 'Software Development',
    icon: 'briefcase',
    tone: 'secondary' as const,
  },
  {
    id: 'ex-job',
    category: 'Job Preparation',
    subcategory: 'Government Exams',
    icon: 'target',
    tone: 'warning' as const,
  },
] as const;

export const DESCRIPTION_MAX_LENGTH = 200;
export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 100;
