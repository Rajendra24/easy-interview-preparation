import type {
  AdminCategoryIconKey,
  AdminCategoryTone,
  AdminCategoryViewMode,
} from '@/types/adminCategories';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {SubjectIconKey, SubjectIconTone} from '@/types/adminSubjects';

export type LessonStatusFilter = 'all' | ContentStatus;

export type LessonViewMode = AdminCategoryViewMode;

export type LessonIconTone =
  | 'brand'
  | 'success'
  | 'secondary'
  | 'warning'
  | 'error'
  | 'info';

/**
 * Isolated mock Section record scoped to a valid (learningPathId, subjectId) mapping.
 */
export interface LessonSection {
  id: string;
  learningPathId: string;
  subjectId: string;
  name: string;
}

/**
 * Isolated mock Topic record scoped to a LessonSection.
 */
export interface LessonTopic {
  id: string;
  sectionId: string;
  name: string;
}

/**
 * Master Lesson record linked unambiguously to a valid
 * (learningPathId, subjectId) mapping, sectionId, and topicId.
 * Category and Subcategory are derived via the Learning Path hierarchy.
 */
export interface Lesson {
  id: string;
  title: string;
  slug: string;
  description?: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  durationMinutes: number;
  contentType?: LessonContentType;
  videoUrl?: string;
  articleContent?: string;
  pdfUrl?: string;
  externalUrl?: string;
  notes?: string;
  status: ContentStatus;
  tone: LessonIconTone;
  createdAt?: string;
  updatedAt: string;
}

/**
 * Fully resolved Lesson view model with derived Category, Subcategory,
 * Learning Path, Subject, Section, and Topic metadata for table, grid, and filtering.
 */
export interface ResolvedLesson extends Lesson {
  categoryId: string;
  categoryName: string;
  categoryIcon: AdminCategoryIconKey;
  categoryTone: AdminCategoryTone;
  subcategoryId: string;
  subcategoryName: string;
  learningPathName: string;
  learningPathIcon: string;
  learningPathTone: AdminCategoryTone;
  subjectName: string;
  subjectIcon: SubjectIconKey;
  subjectTone: SubjectIconTone;
  sectionName: string;
  topicName: string;
}

export interface LessonHierarchyFilterState {
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  status: LessonStatusFilter;
}

export type LessonContentType = 'video' | 'article' | 'pdf' | 'external_link';

export interface AddLessonFormData {
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  title: string;
  slug: string;
  description: string;
  durationMinutes: string;
  contentType: LessonContentType;
  videoUrl: string;
  articleContent: string;
  pdfUrl: string;
  externalUrl: string;
  notes: string;
  status: ContentStatus;
}

export interface AddLessonFormErrors {
  categoryId?: string;
  subcategoryId?: string;
  learningPathId?: string;
  subjectId?: string;
  sectionId?: string;
  topicId?: string;
  title?: string;
  slug?: string;
  description?: string;
  durationMinutes?: string;
  contentType?: string;
  videoUrl?: string;
  articleContent?: string;
  pdfUrl?: string;
  externalUrl?: string;
  status?: string;
}

export interface AddLessonHierarchyPreview {
  categoryName: string | null;
  subcategoryName: string | null;
  learningPathName: string | null;
  subjectName: string | null;
  sectionName: string | null;
  topicName: string | null;
  lessonTitle: string;
}

export type EditLessonFormData = AddLessonFormData;

export type EditLessonFormErrors = AddLessonFormErrors;

export interface LessonMockStats {
  lessonId: string;
  views?: number;
  learners?: number;
  completionPercentage?: number;
  rating?: number;
}

export interface ResolvedLessonDetail extends ResolvedLesson {
  contentType: LessonContentType;
  videoUrl: string;
  articleContent: string;
  pdfUrl: string;
  externalUrl: string;
  notes: string;
}
