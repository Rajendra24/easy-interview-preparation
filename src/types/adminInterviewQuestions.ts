import type {ContentStatus} from '@/types/adminCategoryForm';
import type {PracticeQuestionDifficulty} from '@/types/adminPracticeQuestions';

export type InterviewQuestionDifficulty = PracticeQuestionDifficulty;

export type InterviewQuestionDifficultyFilter =
  | 'all'
  | InterviewQuestionDifficulty;

export type InterviewQuestionStatusFilter = 'all' | ContentStatus;

export type InterviewQuestionViewMode = 'list' | 'grid';

export type InterviewQuestionSortField =
  | 'questionText'
  | 'subjectName'
  | 'difficulty'
  | 'status'
  | 'updatedAt';

export type InterviewQuestionSortDirection = 'asc' | 'desc';

export type EstimatedAnswerTime =
  | 'under_1_min'
  | '1_2_min'
  | '3_5_min'
  | '5_10_min'
  | 'over_10_min';

/**
 * Interview Question master record mapped to valid Learning Path, Subject,
 * and optional Section/Topic context. Separate from Practice Questions
 * (conceptual interview preparation format, not quiz/MCQ options).
 */
export interface InterviewQuestion {
  id: string;
  questionText: string;
  answer?: string;
  learningPathId: string;
  subjectId: string;
  sectionId?: string;
  topicId?: string;
  difficulty: InterviewQuestionDifficulty;
  status: ContentStatus;
  tags?: string[];
  estimatedAnswerTime?: EstimatedAnswerTime;
  includeInInterviewPreparation?: boolean;
  isFeatured?: boolean;
  createdAt?: string;
  updatedAt: string;
  updatedAtOrder: number;
}

/**
 * Fully resolved Interview Question view model with derived Category,
 * Subcategory, Learning Path, Subject, Section, and Topic names.
 */
export interface ResolvedInterviewQuestion extends InterviewQuestion {
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
  learningPathName: string;
  subjectName: string;
  sectionName?: string;
  topicName?: string;
}

export interface InterviewQuestionFilterState {
  categoryId: string;
  learningPathId: string;
  subjectId: string;
  difficulty: InterviewQuestionDifficultyFilter;
  status: InterviewQuestionStatusFilter;
}

export interface AddInterviewQuestionFormData {
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  difficulty: InterviewQuestionDifficulty;
  status: ContentStatus;
  questionText: string;
  answer: string;
  tags: string[];
  estimatedAnswerTime: EstimatedAnswerTime;
  includeInInterviewPreparation: boolean;
  isFeatured: boolean;
}

export interface AddInterviewQuestionFormErrors {
  categoryId?: string;
  subcategoryId?: string;
  learningPathId?: string;
  subjectId?: string;
  sectionId?: string;
  topicId?: string;
  difficulty?: string;
  status?: string;
  questionText?: string;
  answer?: string;
  tags?: string;
  estimatedAnswerTime?: string;
}
