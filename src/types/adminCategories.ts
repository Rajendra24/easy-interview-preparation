export type AdminCategoryStatus = 'published' | 'draft' | 'in-review' | 'archived';

export type AdminCategoryStatusFilter = 'all' | AdminCategoryStatus;

export type AdminCategoryViewMode = 'list' | 'grid';

export type AdminCategoryIconKey = 'school' | 'college' | 'professional' | 'job';

export type AdminCategoryTone = 'brand' | 'success' | 'secondary' | 'warning';

export interface AdminCategoryRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: AdminCategoryIconKey;
  tone: AdminCategoryTone;
  subcategoriesCount: number;
  /** Illustrative category-level count (mock UI only; not a unique global total). */
  learningPathsCount: number;
  /** Illustrative category-level count (subjects are reusable across learning paths). */
  subjectsCount: number;
  status: AdminCategoryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AdminCategoriesCatalogTotals {
  /** Illustrative mock total of Learning Paths across the catalog. */
  totalLearningPaths: number;
  /** Illustrative mock total of master Subjects across the catalog. */
  totalSubjects: number;
}
