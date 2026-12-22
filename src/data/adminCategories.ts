import type {
  AdminCategoriesCatalogTotals,
  AdminCategoryRecord,
  AdminCategoryStatusFilter,
} from '@/types/adminCategories';

/**
 * Primary mock dataset for the Admin Categories List UI.
 * Total Categories and Total Subcategories are derived directly from this list.
 */
export const ADMIN_CATEGORIES_MOCK_DATA: AdminCategoryRecord[] = [
  {
    id: 'cat-001',
    slug: 'school-student',
    name: 'School Student',
    description: 'Content for school students (Class 1 to Class 12, various boards).',
    icon: 'school',
    tone: 'brand',
    subcategoriesCount: 6,
    learningPathsCount: 4,
    subjectsCount: 8,
    status: 'published',
    createdAt: 'Jan 10, 2025, 10:30 AM',
    updatedAt: 'Jan 15, 2025, 02:45 PM',
  },
  {
    id: 'cat-002',
    slug: 'college-student',
    name: 'College Student',
    description:
      'Content for college and university students (B.Tech, BCA, MCA, etc.).',
    icon: 'college',
    tone: 'success',
    subcategoriesCount: 4,
    learningPathsCount: 3,
    subjectsCount: 6,
    status: 'published',
    createdAt: 'Jan 11, 2025, 09:15 AM',
    updatedAt: 'Jan 16, 2025, 11:20 AM',
  },
  {
    id: 'cat-003',
    slug: 'working-professional',
    name: 'Working Professional',
    description: 'Skill and technology learning content for working professionals.',
    icon: 'professional',
    tone: 'secondary',
    subcategoriesCount: 4,
    learningPathsCount: 3,
    subjectsCount: 6,
    status: 'published',
    createdAt: 'Jan 12, 2025, 03:00 PM',
    updatedAt: 'Jan 17, 2025, 04:10 PM',
  },
  {
    id: 'cat-004',
    slug: 'job-preparation',
    name: 'Job Preparation',
    description:
      'Content for competitive and job exams (SSC, Banking, UPSC, IT jobs, etc.).',
    icon: 'job',
    tone: 'warning',
    subcategoriesCount: 4,
    learningPathsCount: 2,
    subjectsCount: 4,
    status: 'published',
    createdAt: 'Jan 13, 2025, 11:45 AM',
    updatedAt: 'Jan 18, 2025, 05:30 PM',
  },
];

/**
 * Illustrative catalog-level mock summary totals kept separate from category rows,
 * because master Subjects can be reused across multiple Learning Paths.
 */
export const ADMIN_CATEGORIES_CATALOG_MOCK_TOTALS: AdminCategoriesCatalogTotals = {
  totalLearningPaths: 12,
  totalSubjects: 24,
};

export const ADMIN_CATEGORY_STATUS_FILTER_OPTIONS: Array<{
  value: AdminCategoryStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'published', label: 'Published'},
  {value: 'draft', label: 'Draft'},
  {value: 'in-review', label: 'In Review'},
  {value: 'archived', label: 'Archived'},
];

export const ADMIN_CATEGORY_PAGE_SIZE_OPTIONS = [
  {value: '5', label: '5'},
  {value: '10', label: '10'},
  {value: '20', label: '20'},
] as const;
