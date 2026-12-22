import type {CodeChallengeConfig} from '@/types/codeRunner';
import type {
  LearnCategoryOption,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectOption,
  LearnUserContext,
  LearningLanguage,
} from '@/types/learn';
import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type InterviewTopicId =
  | 'javascript'
  | 'react'
  | 'nodejs'
  | 'mongodb'
  | 'sql'
  | 'more'
  | (string & {});

export type PreparationAreaId =
  | 'interview-questions'
  | 'coding-practice'
  | 'system-design'
  | 'mock-interview';

export interface InterviewPillarItem {
  id: string;
  label: string;
  icon: 'questions' | 'code' | 'style';
}

export interface InterviewTopicOption {
  id: InterviewTopicId;
  label: string;
  questionCountLabel: string;
  available: boolean;
  badgeText?: string;
  tone: 'warning' | 'info' | 'secondary' | 'success' | 'brand' | 'neutral';
}

export interface PreparationAreaItem {
  id: PreparationAreaId;
  title: string;
  description: string;
  hinglishDescription?: string;
  available: boolean;
  badgeText?: string;
  tone: 'brand' | 'info' | 'secondary' | 'warning';
}

export interface InterviewQuestionPreview {
  id: string;
  areaId: 'interview-questions' | 'coding-practice';
  adminSubjectId?: string;
  topicId?: string;
  sectionName?: string;
  question: string;
  topicTag: string;
  levelLabel: string;
  difficulty?: InterviewDifficultyId;
  status: 'practiced' | 'in-progress' | 'not-started';
}

export interface ContinuePreparationItem {
  id: string;
  sessionId?: string;
  badgeText: string;
  title: string;
  subtitle: string;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  status?: 'in-progress' | 'completed';
}

export interface InterviewProgressSummary {
  overallPercent: number;
  topicsCompleted: number;
  totalTopics: number;
  questionsPracticed: number;
  totalQuestions: number;
  interviewSetsCompleted: number;
}

export interface QuickResourceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'tips' | 'patterns' | 'cheatsheet';
  tone: 'brand' | 'warning' | 'info';
}

export interface InterviewPageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  bannerTitle: string;
  bannerSubtitle: string;
  pillars: InterviewPillarItem[];
  topics: InterviewTopicOption[];
  preparationAreas: PreparationAreaItem[];
  sampleQuestions: InterviewQuestionPreview[];
  continuePreparation: ContinuePreparationItem | null;
  progress: InterviewProgressSummary;
  quickResources: QuickResourceItem[];
  /** Shared Learning Context master catalogs (reused directly from /learn & /practice) */
  categoriesMaster: LearnCategoryOption[];
  subcategoriesMaster: LearnSubcategoryOption[];
  learningPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  userContext: LearnUserContext;
  defaultLanguage?: LearningLanguage;
}

export type InterviewDifficultyId = 'beginner' | 'intermediate' | 'advanced';

export interface InterviewDifficultyOption {
  id: InterviewDifficultyId;
  label: string;
  questionDelta: number;
  minutesPerQuestion: number;
}

export interface InterviewSetupTopicItem {
  id: string;
  label: string;
  baseQuestions: number;
}

export interface InterviewSessionSetupConfig {
  sessionId: string;
  learningPathId?: string;
  learningPathName?: string;
  adminSubjectId?: string;
  subjectId: InterviewTopicId;
  subjectName: string;
  subjectCode: string;
  areaId: PreparationAreaId;
  preparationType: string;
  preparationDescription: string;
  formatLabel: string;
  tone: PreparationAreaItem['tone'];
  defaultDifficulty: InterviewDifficultyId;
  defaultSelectedTopicIds: string[];
  availableTopics: InterviewSetupTopicItem[];
  benefits: string[];
  availableQuestionCount?: number;
}

export interface PreparedInterviewSession {
  sessionId: string;
  learningPathId?: string;
  learningPathName?: string;
  adminSubjectId?: string;
  subjectId: InterviewTopicId;
  subjectName: string;
  subjectCode: string;
  areaId: PreparationAreaId;
  preparationType: string;
  difficulty: InterviewDifficultyId;
  difficultyLabel: string;
  selectedTopicIds: string[];
  selectedTopicLabels: string[];
  totalQuestions: number;
  estimatedMinutes: number;
  formatLabel: string;
  preparedAt: string;
}

export type SessionConfiguration = PreparedInterviewSession;

export type InterviewSessionView = 'setup' | 'session' | 'result';

export type ConfidenceLevel = 'confident' | 'need-revision';

export interface SelfAssessment {
  confidence: ConfidenceLevel | null;
  markedForRevision: boolean;
}

export interface InterviewAnswer {
  questionId: string;
  text: string;
  updatedAt: string;
}

export interface InterviewModelAnswer {
  simpleAnswer: string;
  detailedExplanation: string;
  codeExample?: string;
  codeLanguage?: string;
  keyPoints: string[];
}

export interface InterviewQuestion {
  id: string;
  adminSubjectId?: string;
  sectionName?: string;
  topicId: string;
  topicLabel: string;
  areaId: PreparationAreaId;
  difficulty: InterviewDifficultyId;
  typeLabel: string;
  question: string;
  tags?: string[];
  modelAnswer: InterviewModelAnswer;
  /** Optional interactive in-browser coding challenge & automated test cases. */
  codeChallenge?: CodeChallengeConfig;
}

export interface InterviewSession {
  sessionId: string;
  status: 'in-progress' | 'completed';
  config: SessionConfiguration;
  questionIds: string[];
  currentQuestionIndex: number;
  visitedQuestionIds: string[];
  answers: Record<string, InterviewAnswer>;
  assessments: Record<string, SelfAssessment>;
  remainingSeconds: number;
  startedAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface InterviewQuestionReviewItem {
  index: number;
  question: InterviewQuestion;
  userAnswer: string;
  confidence: ConfidenceLevel | null;
  markedForRevision: boolean;
  isReviewed: boolean;
}

export interface InterviewTopicPerformance {
  topicId: string;
  topicLabel: string;
  totalQuestions: number;
  confidentCount: number;
  needRevisionCount: number;
  markedForRevisionCount: number;
  percentage: number;
}

export interface InterviewRevisionTopic {
  topicId: string;
  topicLabel: string;
  suggestion: string;
}

export type InterviewPerformanceTone = 'success' | 'brand' | 'warning';

export interface InterviewResultAnalytics {
  totalQuestions: number;
  reviewedCount: number;
  reviewedPercentage: number;
  answeredCount: number;
  confidentCount: number;
  needRevisionCount: number;
  markedForRevisionCount: number;
  timeTakenSeconds: number;
  totalEstimatedSeconds: number;
  performanceTitle: string;
  performanceSubtitle: string;
  performanceTone: InterviewPerformanceTone;
  questionItems: InterviewQuestionReviewItem[];
  topicPerformance: InterviewTopicPerformance[];
  topicsToRevise: InterviewRevisionTopic[];
}
