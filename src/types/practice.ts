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

export type PracticeCategoryId =
  | 'all'
  | 'topic-wise'
  | 'section-wise'
  | 'full-length'
  | 'interview'
  | 'my-tests';

export type PracticeDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type PracticeTestTypeFilter =
  | 'mcq'
  | 'multiple-select'
  | 'true-false'
  | 'coding-output'
  | 'mixed';

export type PracticeSortBy =
  | 'latest'
  | 'difficulty'
  | 'questions-desc'
  | 'duration-asc';

export type PracticeTestStatus = 'completed' | 'in-progress' | 'not-started';

export type PracticeTestView = 'instructions' | 'attempt' | 'result';

export type PracticeTestIconKey =
  | 'code'
  | 'function'
  | 'braces'
  | 'async'
  | 'dom'
  | 'layers'
  | 'file'
  | 'briefcase'
  | 'sliders';

export type QuestionType =
  | 'mcq'
  | 'multiple-select'
  | 'true-false'
  | 'output'
  | 'fill-blank'
  | 'coding'
  | 'interview-qa';

export type CustomTestQuestionTypeId =
  | 'mcq'
  | 'multiple-select'
  | 'true-false'
  | 'coding'
  | 'output';

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface PracticeQuestion {
  id: string;
  order: number;
  type: QuestionType;
  topic: string;
  sectionName?: string;
  difficulty?: PracticeDifficulty;
  adminSubjectId?: string;
  marks: number;
  prompt: string;
  codeSnippet?: string;
  codeLanguage?: string;
  options?: QuestionOption[];
  /** For mcq, true-false & output: single option id. */
  correctOptionId?: string;
  /** For multiple-select: array of correct option ids. */
  correctOptionIds?: string[];
  /** For fill-blank: accepted exact/case-insensitive answers. */
  acceptedAnswers?: string[];
  /** Placeholder text for fill-blank, coding, or interview-qa inputs. */
  inputPlaceholder?: string;
  /** Starter code shown in coding/debugging textarea. */
  starterCode?: string;
  /** Optional interactive in-browser code runner challenge & automated test cases. */
  codeChallenge?: CodeChallengeConfig;
  /** Expected keywords/tokens used for static mock evaluation of coding & interview-qa responses. */
  expectedKeywords?: string[];
  /** Clean human-readable correct/model answer for Review & Explanations. */
  correctAnswerDisplay: string;
  explanation: string;
}

export interface PracticeTestDefinition {
  id: string;
  aliases?: string[];
  adminSubjectId?: string;
  subjectName: string;
  subjectCode: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: Exclude<PracticeCategoryId, 'all' | 'my-tests'>;
  difficulty?: PracticeDifficulty;
  testType?: PracticeTestTypeFilter;
  sectionName?: string;
  icon?: PracticeTestIconKey;
  tone?: PracticeTestItem['tone'];
  durationMinutes: number;
  questionTypesLabel: string;
  attemptsLabel: string;
  topicsCovered: string[];
  instructions: string[];
  importantRules: string[];
  questions: PracticeQuestion[];
  weakAreaTargetTestId?: string;
  isCustom?: boolean;
  createdAt?: string;
  customConfig?: CustomTestConfigSnapshot;
}

export interface CustomTestConfigSnapshot {
  adminSubjectId: string;
  subjectName: string;
  topics: string[];
  difficulty: PracticeDifficulty | 'all';
  questionTypes: CustomTestQuestionTypeId[];
  questionCount: number;
  timeLimitMinutes: number;
}

export type QuestionAnswerValue = string | string[];

export interface TestAttempt {
  testId: string;
  attemptNumber: number;
  startedAt: string;
  updatedAt: string;
  currentQuestionIndex: number;
  remainingSeconds: number;
  answers: Record<string, QuestionAnswerValue>;
  /** Tracks live in-browser test-case pass/fail status for coding questions. */
  codingPassed?: Record<string, boolean>;
}

export interface EvaluatedQuestionResult {
  questionId: string;
  order: number;
  topic: string;
  type: QuestionType;
  marks: number;
  earnedMarks: number;
  status: 'correct' | 'incorrect' | 'skipped';
  userAnswer: QuestionAnswerValue | null;
  userAnswerDisplay: string;
  correctAnswerDisplay: string;
}

export interface TopicPerformanceItem {
  topic: string;
  correctCount: number;
  totalCount: number;
  percentage: number;
}

export interface TestResult {
  testId: string;
  attemptNumber: number;
  submittedAt: string;
  totalQuestions: number;
  totalMarks: number;
  scoredMarks: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  timeTakenSeconds: number;
  performanceLabel: 'Excellent' | 'Good Progress' | 'Needs Practice';
  topicPerformance: TopicPerformanceItem[];
  weakTopics: string[];
  insights: string[];
  questionResults: EvaluatedQuestionResult[];
}

export interface StoredTestRecord {
  status: PracticeTestStatus;
  attemptsCount: number;
  activeAttempt: TestAttempt | null;
  latestResult: TestResult | null;
}

export interface PracticeCategoryOption {
  id: PracticeCategoryId;
  label: string;
}

export interface PracticeTestItem {
  id: string;
  adminSubjectId: string;
  subjectName: string;
  title: string;
  subtitle: string;
  category: Exclude<PracticeCategoryId, 'all' | 'my-tests'>;
  difficulty: PracticeDifficulty;
  testType: PracticeTestTypeFilter;
  sectionName?: string;
  topics: string[];
  questionCount: number;
  totalMarks: number;
  durationMinutes: number;
  status: PracticeTestStatus;
  latestPercentage?: number | null;
  icon: PracticeTestIconKey;
  tone: 'brand' | 'info' | 'accent' | 'secondary';
  bookmarked: boolean;
  isCustom?: boolean;
  createdAt?: string;
  orderIndex?: number;
}

export interface RecentAttemptedTestItem {
  id: string;
  testId: string;
  title: string;
  totalMarks: number;
  scoredMarks: number | null;
  percentage: number | null;
  status: PracticeTestStatus;
  badgeText: string;
  tone: 'warning' | 'info' | 'brand' | 'secondary';
  attemptedAt: string;
}

export interface PracticeOverviewSummary {
  subjectCode: string;
  title: string;
  subtitle: string;
  availableTests: number;
  completedTests: number;
  totalTests: number;
  inProgressTests: number;
  notStartedTests: number;
  averageScorePercent: number | null;
  completionPercent: number;
  highlightTitle: string;
  highlightSteps: string;
}

export interface PracticeQuickActionItem {
  id: 'random' | 'weak-areas' | 'interview';
  title: string;
  subtitle: string;
  tone: 'brand' | 'info' | 'warning';
}

export interface PracticeJourneyStep {
  id: 'practice' | 'analyze' | 'improve' | 'ready';
  title: string;
  description: string;
  hinglishDescription: string;
  icon: 'practice' | 'analyze' | 'improve' | 'ready';
  tone: 'brand' | 'info' | 'accent' | 'warning';
}

export interface SubjectSectionTopicsGroup {
  sectionName: string;
  topics: string[];
}

export interface PracticePageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  overview: PracticeOverviewSummary;
  categories: PracticeCategoryOption[];
  tests: PracticeTestItem[];
  recentAttempts: RecentAttemptedTestItem[];
  quickActions: PracticeQuickActionItem[];
  journeySteps: PracticeJourneyStep[];
  /** Shared Learning Context master catalogs (reused directly from /learn) */
  categoriesMaster: LearnCategoryOption[];
  subcategoriesMaster: LearnSubcategoryOption[];
  learningPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  userContext: LearnUserContext;
  defaultLanguage?: LearningLanguage;
}
