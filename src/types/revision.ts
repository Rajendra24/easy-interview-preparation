import type {
  LearnCategoryOption,
  LearningLanguage,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectOption,
  LearnUserContext,
} from '@/types/learn';
import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type RevisionTopicStatus =
  | 'revised'
  | 'in-progress'
  | 'need-focus'
  | 'not-started';

export type RevisionToolId =
  | 'topic-summaries'
  | 'cheat-sheets'
  | 'flashcards'
  | 'revision-videos';

export type RevisionTopicIconKey =
  | 'js'
  | 'function'
  | 'braces'
  | 'async'
  | 'layers'
  | 'dom'
  | 'code'
  | 'shield';

export interface RevisionBannerPillar {
  id: string;
  label: string;
  icon: 'quick' | 'weak' | 'performance';
}

export interface RevisionOverviewStats {
  totalTopics: number;
  revisedCount: number;
  needFocusCount: number;
  progressPercent: number;
}

export interface WeakAreaItem {
  id: string;
  slug?: string;
  adminSubjectId?: string;
  badgeText: string;
  title: string;
  subtitle: string;
  scorePercent: number | null;
  isAssessed?: boolean;
  severity: 'critical' | 'moderate';
  tone: 'warning' | 'accent' | 'info' | 'secondary';
}

export interface QuickRevisionToolItem {
  id: RevisionToolId;
  title: string;
  subtitle: string;
  available: boolean;
  badgeText?: string;
  tone: 'brand' | 'secondary' | 'warning' | 'info';
}

export interface ContinueRevisionItem {
  id: string;
  topicSlug?: string;
  adminSubjectId?: string;
  badgeText: string;
  title: string;
  subtitle: string;
  completedTopics: number;
  totalTopics: number;
  progressPercent: number;
}

export interface RevisionTopicItem {
  id: string;
  slug?: string;
  adminSubjectId?: string;
  sectionName?: string;
  title: string;
  status: RevisionTopicStatus;
  icon: RevisionTopicIconKey;
  tone: 'warning' | 'info' | 'accent' | 'secondary' | 'brand';
  summaryNote: string;
}

export interface RevisionResourceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'concepts' | 'questions' | 'notes';
  tone: 'warning' | 'brand' | 'info';
}

export interface RevisionPageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  categoriesMaster?: LearnCategoryOption[];
  subcategoriesMaster?: LearnSubcategoryOption[];
  learningPaths?: LearnPathOption[];
  subjectCatalog?: Record<string, LearnSubjectOption>;
  userContext?: LearnUserContext;
  defaultLanguage?: LearningLanguage;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerPillars: RevisionBannerPillar[];
  stats: RevisionOverviewStats;
  weakAreas: WeakAreaItem[];
  quickTools: QuickRevisionToolItem[];
  continueRevision: ContinueRevisionItem | null;
  topics: RevisionTopicItem[];
  resources: RevisionResourceItem[];
}

export type TopicRevisionTabId =
  | 'summary'
  | 'concepts'
  | 'examples'
  | 'qa'
  | 'flashcards';

export interface RevisionKeyConcept {
  id: string;
  title: string;
  explanation: string;
  interviewNote: string;
  commonMistake?: string;
}

export interface RevisionCodeExample {
  id: string;
  title: string;
  code: string;
  language: string;
  output: string;
  explanation: string;
}

export interface RevisionFlashcard {
  id: string;
  front: string;
  back: string;
  hint?: string;
}

export interface RevisionInterviewQA {
  id: string;
  question: string;
  answer: string;
  codeExample?: string;
  difficultyLabel: 'Beginner' | 'Intermediate';
}

export interface RevisionTopicDetail {
  slug: string;
  legacyId: string;
  order: number;
  adminSubjectId?: string;
  sectionName?: string;
  subjectName: string;
  subjectCode: string;
  title: string;
  subtitle: string;
  defaultStatus: RevisionTopicStatus;
  icon: RevisionTopicIconKey;
  tone: RevisionTopicItem['tone'];
  estimatedMinutes: number;
  overview: string;
  keyPoints: string[];
  inShort: string;
  keyConcepts: RevisionKeyConcept[];
  examples: RevisionCodeExample[];
  interviewQAs: RevisionInterviewQA[];
  flashcards: RevisionFlashcard[];
  relatedTopicSlugs: string[];
  linkedWeakAreaSlug?: string;
}

export interface TopicRevisionProgressRecord {
  slug: string;
  revised: boolean;
  bookmarked: boolean;
  completedTabs: TopicRevisionTabId[];
  masteredFlashcardIds: string[];
  practicedQAIds: string[];
  personalNotes: string;
  updatedAt: string;
}

export interface WeakPracticeOption {
  id: string;
  label: string;
  text: string;
}

export interface WeakPracticeQuestion {
  id: string;
  weakTopicSlug: string;
  weakTopicTitle: string;
  question: string;
  codeSnippet?: string;
  options: WeakPracticeOption[];
  correctOptionId: string;
  explanation: string;
}

export interface WeakAreaTopicDetail {
  slug: string;
  legacyId: string;
  adminSubjectId?: string;
  isAssessed?: boolean;
  badgeText: string;
  title: string;
  subtitle: string;
  previousScorePercent: number;
  severity: 'critical' | 'moderate';
  tone: WeakAreaItem['tone'];
  linkedRevisionTopicSlug: string;
  estimatedMinutes: number;
  questions: WeakPracticeQuestion[];
}

export interface WeakAreaPracticeAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  answeredAt: string;
}

export interface WeakAreaPracticeState {
  answers: Record<string, WeakAreaPracticeAnswer>;
  markedQuestionIds: string[];
  completedPlanIds: string[];
  lastPracticedTopic: string | null;
  updatedAt: string;
}

export interface ImprovementPlanStep {
  id: string;
  label: string;
  defaultDone: boolean;
}

