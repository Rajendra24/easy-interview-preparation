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
  AppNavId,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type DashboardNavId = AppNavId;
export type DashboardNavItem = AppNavItem;
export type DashboardNotification = AppNotification;

export type DashboardTone = 'brand' | 'accent' | 'info' | 'secondary';

export interface DashboardUser extends AppHeaderUser {
  firstName: string;
  activeTrack: string;
  preferredLanguage: 'EN / Hinglish';
}

export interface QuickActionItem {
  id: string;
  title: string;
  subtitle: string;
  tone: DashboardTone;
  targetSectionId: string;
  href: string;
  icon: 'learn' | 'practice' | 'interview' | 'revision';
}

export interface LearningProgressSummary {
  overallPercent: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  trackLabel: string;
  unitLabel?: string;
}

export interface PracticeTestStats {
  testsTaken: number;
  passed: number;
  toImprove: number;
  availableTests?: number;
  completedTests?: number;
}

export interface LearningStreakSummary {
  days: number;
  message: string;
  weeklyGoalCompleted: number;
  weeklyGoalTarget: number;
}

export interface ContinueLearningModule {
  id: string;
  badgeText: string;
  badgeTone: DashboardTone;
  subjectTitle: string;
  moduleSubtitle: string;
  progressPercent: number;
  estimatedMinutes: number;
  subjectSlug?: string;
  levelSlug?: string;
  sectionSlug?: string;
  href: string;
}

export interface UpcomingTestItem {
  id: string;
  testId?: string;
  title: string;
  scheduledDate: string;
  isScheduled?: boolean;
  durationMinutes: number;
  levelLabel: string;
  questionCount: number;
  href: string;
}

export type RecommendedTopicTargetType =
  | 'lesson'
  | 'interview'
  | 'practice'
  | 'revision';

export interface RecommendedTopicItem {
  id: string;
  codeLabel: string;
  tone: DashboardTone;
  title: string;
  description: string;
  sectionLabel: string;
  targetType?: RecommendedTopicTargetType;
  subjectSlug?: string;
  levelSlug?: string;
  sectionSlug?: string;
  sessionId?: string;
  testId?: string;
  revisionTopicId?: string;
  href: string;
  available?: boolean;
}

export interface DashboardData {
  user: DashboardUser;
  navigation: DashboardNavItem[];
  notifications: DashboardNotification[];
  quickActions: QuickActionItem[];
  learningProgress: LearningProgressSummary;
  practiceStats: PracticeTestStats;
  streak: LearningStreakSummary;
  continueLearning: ContinueLearningModule[];
  upcomingTest: UpcomingTestItem | null;
  recommendedTopics: RecommendedTopicItem[];
  defaultLanguage?: LearningLanguage;
  userContext?: LearnUserContext;
  categoriesMaster?: LearnCategoryOption[];
  subcategoriesMaster?: LearnSubcategoryOption[];
  learningPaths?: LearnPathOption[];
  subjectCatalog?: Record<string, LearnSubjectOption>;
}
