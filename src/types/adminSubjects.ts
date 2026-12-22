import type {
  AdminCategoryIconKey,
  AdminCategoryTone,
  AdminCategoryViewMode,
} from '@/types/adminCategories';
import type {ContentStatus} from '@/types/adminCategoryForm';

export type SubjectStatusFilter = 'all' | ContentStatus;

export type SubjectViewMode = AdminCategoryViewMode;

export type SubjectIconKey =
  | 'sigma'
  | 'code'
  | 'database'
  | 'monitor'
  | 'target'
  | 'file-code'
  | 'palette'
  | 'braces'
  | 'atom'
  | 'layers'
  | 'server'
  | 'table'
  | 'hard-drive'
  | 'cpu'
  | 'network'
  | 'boxes'
  | 'terminal'
  | 'coffee'
  | 'git-branch'
  | 'calculator'
  | 'book-open'
  | 'globe'
  | 'flask'
  | 'zap'
  | 'beaker'
  | 'dna'
  | 'landmark';

export type SubjectIconTone =
  | 'brand'
  | 'success'
  | 'secondary'
  | 'warning'
  | 'info';

/**
 * Reusable Master Subject record (many-to-many with Learning Paths).
 * Intentionally does NOT store a mandatory categoryId, subcategoryId,
 * single learningPathId, or difficulty level.
 */
export interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: SubjectIconKey;
  tone: SubjectIconTone;
  status: ContentStatus;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Many-to-many join record connecting a reusable Subject to a Learning Path.
 */
export interface LearningPathSubject {
  learningPathId: string;
  subjectId: string;
}

export interface SubjectCategoryCoverageItem {
  id: string;
  name: string;
  icon: AdminCategoryIconKey;
  tone: AdminCategoryTone;
}

/**
 * Derived view model for rendering the Subjects List & Grid.
 * Both learningPathCount and categoryCoverage are computed from mappings.
 */
export interface SubjectListItem extends Subject {
  learningPathIds: string[];
  learningPathCount: number;
  categoryCoverage: SubjectCategoryCoverageItem[];
}

export interface AddSubjectFormData {
  name: string;
  slug: string;
  description: string;
  icon: string;
  status: ContentStatus;
  learningPathIds: string[];
}

export interface AddSubjectFormErrors {
  name?: string;
  slug?: string;
  description?: string;
  icon?: string;
  learningPathIds?: string;
  status?: string;
}

export type EditSubjectFormData = AddSubjectFormData;

export type EditSubjectFormErrors = AddSubjectFormErrors;

export interface SubjectAssignedLearningPathItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  categoryTone: AdminCategoryTone;
  subcategoryId: string;
  subcategoryName: string;
  icon: string;
}

export interface ResolvedSubjectDetail extends SubjectListItem {
  assignedLearningPaths: SubjectAssignedLearningPathItem[];
}
