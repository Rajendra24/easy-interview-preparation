import type {ContentStatus} from '@/types/adminCategoryForm';

export type PracticeQuestionType =
  | 'mcq'
  | 'multiple_select'
  | 'true_false'
  | 'coding'
  | 'output_based';

export type PracticeQuestionDifficulty =
  | 'beginner'
  | 'intermediate'
  | 'advanced';

export type PracticeQuestionTypeFilter = 'all' | PracticeQuestionType;
export type PracticeQuestionDifficultyFilter = 'all' | PracticeQuestionDifficulty;
export type PracticeQuestionStatusFilter = 'all' | ContentStatus;
export type PracticeQuestionViewMode = 'list' | 'grid';

export type PracticeQuestionSortField =
  | 'questionText'
  | 'difficulty'
  | 'subjectName'
  | 'status'
  | 'updatedAt';

export type PracticeQuestionSortDirection = 'asc' | 'desc';

/**
 * Practice Question master record mapped to valid Learning Path, Subject,
 * and optional Section/Topic context. Difficulty is strictly a Question-level property.
 */
export interface PracticeQuestion {
  id: string;
  questionText: string;
  learningPathId: string;
  subjectId: string;
  sectionId?: string;
  topicId?: string;
  questionType: PracticeQuestionType;
  difficulty: PracticeQuestionDifficulty;
  status: ContentStatus;
  options?: string[];
  optionItems?: QuestionOption[];
  trueFalseAnswer?: 'true' | 'false';
  programmingLanguage?: ProgrammingLanguageId;
  starterCode?: string;
  referenceSolution?: string;
  testCases?: CodingTestCase[];
  codeSnippet?: string;
  expectedOutput?: string;
  correctAnswerSummary?: string;
  explanation?: string;
  createdAt?: string;
  updatedAt: string;
  updatedAtOrder: number;
}

/**
 * Fully resolved Practice Question view model with derived Category,
 * Subcategory, Learning Path, Subject, Section, and Topic names.
 */
export interface ResolvedPracticeQuestion extends PracticeQuestion {
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
  learningPathName: string;
  subjectName: string;
  sectionName?: string;
  topicName?: string;
}

export interface PracticeQuestionFilterState {
  categoryId: string;
  learningPathId: string;
  subjectId: string;
  questionType: PracticeQuestionTypeFilter;
  difficulty: PracticeQuestionDifficultyFilter;
  status: PracticeQuestionStatusFilter;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface CodingTestCase {
  id: string;
  input: string;
  expectedOutput: string;
}

export type ProgrammingLanguageId =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'java'
  | 'cpp'
  | 'sql';

export interface AddPracticeQuestionFormData {
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  questionType: PracticeQuestionType;
  difficulty: PracticeQuestionDifficulty;
  status: ContentStatus;
  questionText: string;
  explanation: string;
  mcqOptions: QuestionOption[];
  multiSelectOptions: QuestionOption[];
  trueFalseAnswer: 'true' | 'false' | '';
  codingLanguage: ProgrammingLanguageId;
  starterCode: string;
  referenceSolution: string;
  testCases: CodingTestCase[];
  outputLanguage: ProgrammingLanguageId;
  codeSnippet: string;
  expectedOutput: string;
}

export interface AddPracticeQuestionFormErrors {
  categoryId?: string;
  subcategoryId?: string;
  learningPathId?: string;
  subjectId?: string;
  sectionId?: string;
  topicId?: string;
  questionType?: string;
  difficulty?: string;
  status?: string;
  questionText?: string;
  mcqOptions?: string;
  mcqCorrect?: string;
  multiSelectOptions?: string;
  multiSelectCorrect?: string;
  trueFalseAnswer?: string;
  codingLanguage?: string;
  referenceSolution?: string;
  testCases?: string;
  outputLanguage?: string;
  codeSnippet?: string;
  expectedOutput?: string;
  explanation?: string;
}

export type EditPracticeQuestionFormData = AddPracticeQuestionFormData;
export type EditPracticeQuestionFormErrors = AddPracticeQuestionFormErrors;
