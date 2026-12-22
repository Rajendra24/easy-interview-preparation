import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {
  AchievementItem,
  PerformanceTrendSeries,
  ProgressBannerPillar,
  ProgressKpiCardItem,
  ProgressPageData,
  RecentTestPerformanceItem,
  TopicPerformanceItem,
} from '@/types/progress';

export const PROGRESS_BANNER_PILLARS: ProgressBannerPillar[] = [
  {id: 'prog-track', label: 'Track Progress', icon: 'track'},
  {id: 'prog-analyze', label: 'Analyze Performance', icon: 'analyze'},
  {id: 'prog-improve', label: 'Improve Continuously', icon: 'improve'},
];

export const PROGRESS_KPI_CARDS: ProgressKpiCardItem[] = [
  {
    id: 'topics',
    value: '10',
    label: 'Topics',
    subLabel: '8 Completed',
    tone: 'brand',
  },
  {
    id: 'tests',
    value: '24',
    label: 'Practice Tests',
    subLabel: '18 Completed',
    tone: 'success',
  },
  {
    id: 'questions',
    value: '120',
    label: 'Questions Practiced',
    subLabel: '90 Correct',
    tone: 'info',
  },
  {
    id: 'score',
    value: '75%',
    label: 'Overall Score',
    progressBarValue: 75,
    tone: 'warning',
  },
  {
    id: 'learning',
    value: '70%',
    label: 'Learning Progress',
    progressBarValue: 70,
    tone: 'secondary',
  },
];

export const PERFORMANCE_TREND_SERIES: PerformanceTrendSeries[] = [
  {
    id: '5-weeks',
    label: 'Last 5 Weeks',
    points: [
      {label: 'Week 1', score: 40, testsCount: 3},
      {label: 'Week 2', score: 54, testsCount: 4},
      {label: 'Week 3', score: 62, testsCount: 3},
      {label: 'Week 4', score: 70, testsCount: 4},
      {label: 'Week 5', score: 78, testsCount: 4},
    ],
  },
  {
    id: '3-months',
    label: 'Last 3 Months',
    points: [
      {label: 'Oct W1', score: 35, testsCount: 2},
      {label: 'Oct W3', score: 48, testsCount: 3},
      {label: 'Nov W1', score: 58, testsCount: 4},
      {label: 'Nov W3', score: 67, testsCount: 5},
      {label: 'Dec W2', score: 78, testsCount: 4},
    ],
  },
  {
    id: 'all-time',
    label: 'All Time',
    points: [
      {label: 'Start', score: 32, testsCount: 2},
      {label: 'Phase 1', score: 46, testsCount: 4},
      {label: 'Phase 2', score: 59, testsCount: 4},
      {label: 'Phase 3', score: 69, testsCount: 4},
      {label: 'Current', score: 78, testsCount: 4},
    ],
  },
];

export const TOPIC_WISE_PERFORMANCE: TopicPerformanceItem[] = [
  {
    id: 'tp-js-basics',
    title: 'JavaScript Basics',
    scorePercent: 88,
    icon: 'js',
    tone: 'warning',
  },
  {
    id: 'tp-functions-scope',
    title: 'Functions & Scope',
    scorePercent: 76,
    icon: 'function',
    tone: 'info',
  },
  {
    id: 'tp-objects-arrays',
    title: 'Objects & Arrays',
    scorePercent: 72,
    icon: 'braces',
    tone: 'accent',
  },
  {
    id: 'tp-async-js',
    title: 'Async JavaScript',
    scorePercent: 60,
    icon: 'async',
    tone: 'secondary',
  },
  {
    id: 'tp-dom-events',
    title: 'DOM & Events',
    scorePercent: 56,
    icon: 'dom',
    tone: 'brand',
  },
  {
    id: 'tp-variables-types',
    title: 'Variables & Data Types',
    scorePercent: 92,
    icon: 'code',
    tone: 'brand',
  },
  {
    id: 'tp-operators-conditions',
    title: 'Operators & Conditions',
    scorePercent: 84,
    icon: 'code',
    tone: 'secondary',
  },
  {
    id: 'tp-es6-features',
    title: 'ES6+ Features',
    scorePercent: 66,
    icon: 'layers',
    tone: 'info',
  },
  {
    id: 'tp-error-handling',
    title: 'Error Handling',
    scorePercent: 58,
    icon: 'shield',
    tone: 'accent',
  },
  {
    id: 'tp-revision-practice',
    title: 'Revision & Practice',
    scorePercent: 74,
    icon: 'layers',
    tone: 'warning',
  },
];

export const RECENT_TEST_PERFORMANCE: RecentTestPerformanceItem[] = [
  {
    id: 'rtp-test-3',
    title: 'JavaScript – Topic Test 3',
    dateLabel: '10 Dec 2026',
    scorePercent: 80,
    passed: true,
  },
  {
    id: 'rtp-test-2',
    title: 'JavaScript – Topic Test 2',
    dateLabel: '08 Dec 2026',
    scorePercent: 72,
    passed: true,
  },
  {
    id: 'rtp-test-1',
    title: 'JavaScript – Topic Test 1',
    dateLabel: '05 Dec 2026',
    scorePercent: 68,
    passed: true,
  },
  {
    id: 'rtp-mock-1',
    title: 'JavaScript – Beginner Mock 1',
    dateLabel: '02 Dec 2026',
    scorePercent: 76,
    passed: true,
  },
];

export const PROGRESS_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-first-topic',
    title: 'First Topic Completed',
    description: 'Completed your first topic',
    icon: 'star',
    tone: 'success',
    unlocked: true,
  },
  {
    id: 'ach-5-tests',
    title: '5 Tests Completed',
    description: 'Completed 5 practice tests',
    icon: 'target',
    tone: 'brand',
    unlocked: true,
  },
  {
    id: 'ach-70-progress',
    title: '70% Learning Progress',
    description: 'Reached 70% overall progress',
    icon: 'trophy',
    tone: 'warning',
    unlocked: true,
  },
];

export const PROGRESS_MOCK_DATA: ProgressPageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  categoriesMaster: LEARN_CATEGORIES,
  subcategoriesMaster: LEARN_SUBCATEGORIES,
  learningPaths: LEARN_PATH_CATALOG,
  subjectCatalog: LEARN_MOCK_DATA.subjectCatalog ?? {},
  userContext: DEFAULT_LEARN_USER_CONTEXT,
  defaultLanguage: 'english',
  bannerTitle: 'Your Learning Journey',
  bannerSubtitle:
    'See your overall progress, performance insights, and stay on track to crack your next interview.',
  bannerPillars: PROGRESS_BANNER_PILLARS,
  kpiCards: PROGRESS_KPI_CARDS,
  overallBreakdown: {
    overallPercent: 70,
    topicsCompleted: 8,
    totalTopics: 10,
    testsCompleted: 18,
    totalTests: 24,
    questionsPracticed: 120,
    overallScorePercent: 75,
  },
  trendSeries: PERFORMANCE_TREND_SERIES,
  topicPerformance: TOPIC_WISE_PERFORMANCE,
  recentTests: RECENT_TEST_PERFORMANCE,
  achievements: PROGRESS_ACHIEVEMENTS,
  nextGoal: {
    title: 'Complete remaining 2 topics',
    completedCount: 8,
    totalCount: 10,
    progressPercent: 80,
    ctaLabel: 'Continue Learning',
    ctaHref: '/learn',
  },
};
