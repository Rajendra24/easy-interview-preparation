import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  EstimatedAnswerTime,
  InterviewQuestionDifficulty,
} from '@/types/adminInterviewQuestions';
import type {LessonContentType} from '@/types/adminLessons';
import type {
  CodingTestCase,
  PracticeQuestionDifficulty,
  PracticeQuestionType,
  ProgrammingLanguageId,
  QuestionOption,
} from '@/types/adminPracticeQuestions';

export type ReviewContentType =
  | 'lesson'
  | 'practice_question'
  | 'interview_question';

export type ReviewStatus =
  | 'pending'
  | 'in_review'
  | 'approved'
  | 'rejected';

export type ReviewPriority = 'high' | 'medium' | 'low';

export type ReviewContentTypeFilter = 'all' | ReviewContentType;
export type ReviewStatusFilter = 'all' | ReviewStatus;
export type ReviewPriorityFilter = 'all' | ReviewPriority;
export type ReviewDateRangeFilter =
  | 'all'
  | 'today'
  | '7d'
  | '30d'
  | '90d'
  | 'custom';

export type ReviewSortField =
  | 'contentId'
  | 'contentTitle'
  | 'contentType'
  | 'priority'
  | 'reviewStatus'
  | 'submittedByName'
  | 'submittedAt';

export type ReviewSortDirection = 'asc' | 'desc';

export interface ReviewQueueRecord {
  id: string;
  contentId: string;
  contentTitle: string;
  contentType: ReviewContentType;
  priority: ReviewPriority;
  reviewStatus: ReviewStatus;
  publicationStatus: ContentStatus;
  submittedById: string;
  submittedByName: string;
  submittedAt: string;
  reviewerId?: string;
  reviewerName?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  rejectionReason?: string;
  source?: 'manual' | 'bulk_import';
  targetHierarchy?: string;
}

export interface ReviewQueueSummaryStats {
  totalReviews: number;
  pendingCount: number;
  inReviewCount: number;
  approvedCount: number;
  rejectedCount: number;
}

export type ReviewAction =
  | 'start_review'
  | 'request_changes'
  | 'approve'
  | 'reject';

export type ReviewDetailTab =
  | 'content'
  | 'submission_info'
  | 'review_notes'
  | 'history';

export interface ReviewNote {
  id: string;
  reviewId: string;
  reviewerName: string;
  text: string;
  createdAt: string;
  action?: ReviewAction;
}

export interface ReviewHistoryEvent {
  id: string;
  reviewId: string;
  action: ReviewAction | 'submitted' | 'note_added';
  actorName: string;
  createdAt: string;
  description?: string;
}

export interface ReviewChecklist {
  technicalAccuracy: boolean;
  explanationClarity: boolean;
  examplesCorrect: boolean;
  contentComplete: boolean;
  noDuplicates: boolean;
  formattingGuidelines: boolean;
}

export interface ResolvedHierarchyInfo {
  categoryName: string;
  subcategoryName: string;
  learningPathName: string;
  subjectName: string;
  sectionName: string;
  topicName: string;
}

export interface ReviewLessonPreviewSection {
  id: string;
  heading: string;
  explanation: string;
  codeExample?: {
    title?: string;
    language: string;
    code: string;
    expectedOutput?: string;
  };
}

export interface ReviewLessonPreview {
  kind: 'lesson';
  title: string;
  description: string;
  lessonContentType: LessonContentType;
  durationMinutes: number;
  sections: ReviewLessonPreviewSection[];
  supportingNotes?: string;
  videoUrl?: string;
  pdfUrl?: string;
  externalUrl?: string;
  hierarchy: ResolvedHierarchyInfo;
}

export interface ReviewPracticeQuestionPreview {
  kind: 'practice_question';
  questionText: string;
  questionType: PracticeQuestionType;
  difficulty: PracticeQuestionDifficulty;
  originalStatus: ContentStatus;
  optionItems?: QuestionOption[];
  trueFalseAnswer?: 'true' | 'false';
  programmingLanguage?: ProgrammingLanguageId;
  starterCode?: string;
  referenceSolution?: string;
  testCases?: CodingTestCase[];
  codeSnippet?: string;
  expectedOutput?: string;
  correctAnswerSummary?: string;
  explanation: string;
  hierarchy: ResolvedHierarchyInfo;
}

export interface ReviewInterviewQuestionPreview {
  kind: 'interview_question';
  questionText: string;
  detailedAnswer: string;
  codeExample?: {
    title?: string;
    language: string;
    code: string;
  };
  difficulty: InterviewQuestionDifficulty;
  tags: string[];
  estimatedAnswerTime: EstimatedAnswerTime;
  includeInInterviewPreparation: boolean;
  isFeatured: boolean;
  originalStatus: ContentStatus;
  hierarchy: ResolvedHierarchyInfo;
}

export type ReviewContentPreviewData =
  | ReviewLessonPreview
  | ReviewPracticeQuestionPreview
  | ReviewInterviewQuestionPreview;

export interface ReviewQueueFilterState {
  searchQuery: string;
  contentType: ReviewContentTypeFilter;
  reviewStatus: ReviewStatusFilter;
  priority: ReviewPriorityFilter;
  dateRange: ReviewDateRangeFilter;
  customStartDate: string;
  customEndDate: string;
  sortField: ReviewSortField;
  sortDirection: ReviewSortDirection;
  pageSize: number;
}
