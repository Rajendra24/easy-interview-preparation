import type {
  AdminCategoryIconKey,
  AdminCategoryTone,
  AdminCategoryViewMode,
} from '@/types/adminCategories';
import type {ContentStatus} from '@/types/adminCategoryForm';

export type LearningPathStatusFilter = 'all' | ContentStatus;

export type LearningPathViewMode = AdminCategoryViewMode;

export type LearningPathIconKey =
  | 'graduation-cap'
  | 'code'
  | 'monitor'
  | 'landmark'
  | 'atom'
  | 'book-open'
  | 'layers'
  | 'server'
  | 'bar-chart'
  | 'briefcase'
  | 'target';

export type LearningPathIconTone =
  | 'brand'
  | 'success'
  | 'secondary'
  | 'warning'
  | 'info';

export interface LearningPathSubcategoryRef {
  id: string;
  categoryId: string;
  name: string;
}

export interface LearningPath {
  id: string;
  subcategoryId: string;
  name: string;
  slug: string;
  description: string;
  icon: LearningPathIconKey;
  tone: LearningPathIconTone;
  subjectCount: number;
  status: ContentStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResolvedLearningPath extends LearningPath {
  subcategoryName: string;
  categoryId: string;
  categoryName: string;
  categoryIcon: AdminCategoryIconKey;
  categoryTone: AdminCategoryTone;
}

export interface LearningPathFormData {
  categoryId: string;
  subcategoryId: string;
  name: string;
  description: string;
  icon: string;
  status: ContentStatus;
}

export interface LearningPathFormErrors {
  categoryId?: string;
  subcategoryId?: string;
  name?: string;
  description?: string;
  icon?: string;
  status?: string;
}

export type LearningPathFormIconTone =
  | 'brand'
  | 'success'
  | 'secondary'
  | 'warning'
  | 'info'
  | 'error';

export interface LearningPathIconOption {
  id: string;
  label: string;
  tone: LearningPathFormIconTone;
  group: 'primary' | 'more';
}

export interface LearningPathMockStats {
  learningPathId: string;
  sectionCount: number;
  lessonCount: number;
  questionCount: number;
}
