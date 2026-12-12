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
  icon: 'learn' | 'practice' | 'interview' | 'revision';
}

export interface LearningProgressSummary {
  overallPercent: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  trackLabel: string;
}

export interface PracticeTestStats {
  testsTaken: number;
  passed: number;
  toImprove: number;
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
}

export interface UpcomingTestItem {
  id: string;
  title: string;
  scheduledDate: string;
  durationMinutes: number;
  levelLabel: string;
  questionCount: number;
}

export interface RecommendedTopicItem {
  id: string;
  codeLabel: string;
  tone: DashboardTone;
  title: string;
  description: string;
  sectionLabel: string;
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
  upcomingTest: UpcomingTestItem;
  recommendedTopics: RecommendedTopicItem[];
}
