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

export type TrendRangeId = '5-weeks' | '3-months' | 'all-time';

export type TopicIconKey =
  | 'js'
  | 'function'
  | 'braces'
  | 'async'
  | 'dom'
  | 'code'
  | 'layers'
  | 'shield';

export interface ProgressBannerPillar {
  id: string;
  label: string;
  icon: 'track' | 'analyze' | 'improve';
}

export interface ProgressKpiCardItem {
  id: 'topics' | 'tests' | 'questions' | 'score' | 'learning';
  value: string;
  label: string;
  subLabel?: string;
  progressBarValue?: number;
  tone: 'brand' | 'success' | 'info' | 'warning' | 'secondary';
}

export interface OverallProgressBreakdown {
  overallPercent: number;
  topicsCompleted: number;
  totalTopics: number;
  testsCompleted: number;
  totalTests: number;
  questionsPracticed: number;
  overallScorePercent: number;
}

export interface PerformanceTrendPoint {
  label: string;
  score: number;
  testsCount: number;
}

export interface PerformanceTrendSeries {
  id: TrendRangeId;
  label: string;
  points: PerformanceTrendPoint[];
}

export interface TopicPerformanceItem {
  id: string;
  title: string;
  scorePercent: number;
  icon: TopicIconKey;
  tone: 'warning' | 'info' | 'accent' | 'secondary' | 'brand';
}

export interface RecentTestPerformanceItem {
  id: string;
  title: string;
  dateLabel: string;
  scorePercent: number;
  passed: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: 'star' | 'target' | 'trophy';
  tone: 'success' | 'brand' | 'warning';
  unlocked: boolean;
}

export interface NextLearningGoal {
  title: string;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProgressPageData {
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
  bannerPillars: ProgressBannerPillar[];
  kpiCards: ProgressKpiCardItem[];
  overallBreakdown: OverallProgressBreakdown;
  trendSeries: PerformanceTrendSeries[];
  topicPerformance: TopicPerformanceItem[];
  recentTests: RecentTestPerformanceItem[];
  achievements: AchievementItem[];
  nextGoal: NextLearningGoal | null;
}

export type HistoryTabId = 'overview' | 'history' | 'topics' | 'improvement';

export type TestHistoryType = 'mock' | 'topic' | 'interview';

export type TestHistoryFilterType = 'all' | TestHistoryType;

export type HistoryDateRangeId = '7d' | '30d' | '90d' | 'all';

export type TestAttemptStatus = 'completed' | 'in-progress';

export interface TestHistoryRecord {
  id: string;
  title: string;
  topic: string;
  subjectCode: string;
  subjectTone: 'warning' | 'info' | 'success' | 'brand' | 'secondary' | 'accent';
  type: TestHistoryType;
  dateIso: string;
  dateLabel: string;
  daysAgo: number;
  scorePercent: number | null;
  status: TestAttemptStatus;
  correctAnswers: number;
  wrongAnswers: number;
  unattemptedAnswers: number;
  targetRouteType: 'practice' | 'interview';
  targetId: string;
}

export interface HistoryPerformanceMetrics {
  testsAttempted: number;
  testsCompleted: number;
  averageScore: number;
  improvementDelta: number;
  earliestScore: number;
  latestScore: number;
  totalCorrect: number;
  totalWrong: number;
  totalUnattempted: number;
  accuracyPercent: number;
}

export interface HistoryTrendPoint {
  id: string;
  label: string;
  dateLabel: string;
  score: number;
  testTitle: string;
}

export interface HistoryTopicBreakdownItem {
  topic: string;
  subjectCode: string;
  tone: TestHistoryRecord['subjectTone'];
  averageScore: number;
  attemptsCount: number;
}

