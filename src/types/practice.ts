import type {CodeChallengeConfig} from '@/types/codeRunner';
import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type PracticeCategoryId =
  | 'all'
  | 'topic-wise'
  | 'full-length'
  | 'interview'
  | 'my-tests';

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
  | 'briefcase';

export type QuestionType =
  | 'mcq'
  | 'multiple-select'
  | 'output'
  | 'fill-blank'
  | 'coding'
  | 'interview-qa';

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
  marks: number;
  prompt: string;
  codeSnippet?: string;
  codeLanguage?: string;
  options?: QuestionOption[];
  /** For mcq & output: single option id. */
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
  subjectName: string;
  subjectCode: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: Exclude<PracticeCategoryId, 'all' | 'my-tests'>;
  durationMinutes: number;
  questionTypesLabel: string;
  attemptsLabel: string;
  topicsCovered: string[];
  instructions: string[];
  importantRules: string[];
  questions: PracticeQuestion[];
  weakAreaTargetTestId?: string;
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
  title: string;
  subtitle: string;
  category: Exclude<PracticeCategoryId, 'all' | 'my-tests'>;
  questionCount: number;
  totalMarks: number;
  durationMinutes: number;
  status: PracticeTestStatus;
  icon: PracticeTestIconKey;
  tone: 'brand' | 'info' | 'accent' | 'secondary';
  bookmarked: boolean;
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
  completedTests: number;
  totalTests: number;
  inProgressTests: number;
  notStartedTests: number;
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

export interface PracticePageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  overview: PracticeOverviewSummary;
  categories: PracticeCategoryOption[];
  tests: PracticeTestItem[];
  recentAttempts: RecentAttemptedTestItem[];
  quickActions: PracticeQuickActionItem[];
}
