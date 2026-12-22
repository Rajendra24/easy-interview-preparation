import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PRACTICE_TEST_DEFINITIONS} from '@/data/practiceTestsCatalog';
import {getTotalMarks} from '@/lib/practiceScoring';
import type {
  PracticeCategoryOption,
  PracticeJourneyStep,
  PracticePageData,
  PracticeQuickActionItem,
  PracticeTestDefinition,
  PracticeTestItem,
  PracticeTestStatus,
  RecentAttemptedTestItem,
} from '@/types/practice';

export const PRACTICE_CATEGORIES: PracticeCategoryOption[] = [
  {id: 'all', label: 'All Tests'},
  {id: 'topic-wise', label: 'Topic Tests'},
  {id: 'section-wise', label: 'Section Tests'},
  {id: 'full-length', label: 'Full Tests'},
];

export const PRACTICE_JOURNEY_STEPS: PracticeJourneyStep[] = [
  {
    id: 'practice',
    title: 'Practice',
    description: 'Solve topic-wise and section tests.',
    hinglishDescription: 'Topic-wise aur section tests solve karein.',
    icon: 'practice',
    tone: 'brand',
  },
  {
    id: 'analyze',
    title: 'Analyze',
    description: 'Check results and explanations.',
    hinglishDescription: 'Apne results aur explanations check karein.',
    icon: 'analyze',
    tone: 'info',
  },
  {
    id: 'improve',
    title: 'Improve',
    description: 'Retake tests and focus on weak areas.',
    hinglishDescription: 'Tests retake karein aur weak areas strong karein.',
    icon: 'improve',
    tone: 'accent',
  },
  {
    id: 'ready',
    title: 'Get Ready',
    description: 'Build confidence for interviews.',
    hinglishDescription: 'Interviews ke liye full confidence build karein.',
    icon: 'ready',
    tone: 'warning',
  },
];

const INITIAL_STATUS_BY_TEST_ID: Record<string, PracticeTestStatus> = {
  'js-basics-test-1': 'completed',
  'test-functions-scope': 'in-progress',
  'test-dom-events': 'completed',
  'test-es6-features': 'in-progress',
  'test-full-js-beginner-1': 'completed',
  'test-interview-output-qa': 'in-progress',
};

const BOOKMARKED_TEST_IDS = new Set([
  'js-basics-test-1',
  'test-functions-scope',
  'test-async-js',
  'test-full-js-beginner-1',
  'test-interview-output-qa',
]);

export function mapTestDefinitionToItem(
  def: PracticeTestDefinition,
  orderIndex: number,
  overrideStatus?: PracticeTestStatus,
  latestPercentage?: number | null,
): PracticeTestItem {
  return {
    id: def.id,
    adminSubjectId: def.adminSubjectId ?? 'subject-002',
    subjectName: def.subjectName,
    title: def.title,
    subtitle: def.subtitle,
    category: def.category,
    difficulty: def.difficulty ?? 'beginner',
    testType: def.testType ?? 'mcq',
    sectionName: def.sectionName,
    topics: def.topicsCovered,
    questionCount: def.questions.length,
    totalMarks: getTotalMarks(def),
    durationMinutes: def.durationMinutes,
    status: overrideStatus ?? INITIAL_STATUS_BY_TEST_ID[def.id] ?? 'not-started',
    latestPercentage: latestPercentage ?? null,
    icon: def.icon ?? 'code',
    tone: def.tone ?? 'brand',
    bookmarked: BOOKMARKED_TEST_IDS.has(def.id),
    isCustom: def.isCustom,
    createdAt: def.createdAt,
    orderIndex,
  };
}

export const PRACTICE_TESTS_LIST: PracticeTestItem[] =
  PRACTICE_TEST_DEFINITIONS.map((def, idx) =>
    mapTestDefinitionToItem(def, idx),
  );

export const RECENT_ATTEMPTED_TESTS: RecentAttemptedTestItem[] = [
  {
    id: 'recent-js-basics-1',
    testId: 'js-basics-test-1',
    title: 'JavaScript Basics – Test 1',
    totalMarks: 20,
    scoredMarks: 18,
    percentage: 90,
    status: 'completed',
    badgeText: 'JS',
    tone: 'warning',
    attemptedAt: 'Yesterday',
  },
  {
    id: 'recent-functions-scope-1',
    testId: 'test-functions-scope',
    title: 'Functions & Scope – Test 1',
    totalMarks: 12,
    scoredMarks: null,
    percentage: null,
    status: 'in-progress',
    badgeText: 'f()',
    tone: 'info',
    attemptedAt: '2 days ago',
  },
  {
    id: 'recent-arrays-objects-1',
    testId: 'test-objects-arrays',
    title: 'Objects & Arrays – Test 1',
    totalMarks: 10,
    scoredMarks: null,
    percentage: null,
    status: 'not-started',
    badgeText: '[ ]',
    tone: 'brand',
    attemptedAt: 'Queued next',
  },
  {
    id: 'recent-dom-events-1',
    testId: 'test-dom-events',
    title: 'DOM & Events – Test 1',
    totalMarks: 10,
    scoredMarks: 8,
    percentage: 80,
    status: 'completed',
    badgeText: 'DOM',
    tone: 'secondary',
    attemptedAt: '4 days ago',
  },
];

export const PRACTICE_QUICK_ACTIONS: PracticeQuickActionItem[] = [
  {
    id: 'random',
    title: 'Take a Random Test',
    subtitle: 'Mixed questions from all topics',
    tone: 'brand',
  },
  {
    id: 'weak-areas',
    title: 'Focus on Weak Areas',
    subtitle: 'Practice the topics you struggle with',
    tone: 'info',
  },
  {
    id: 'interview',
    title: 'Interview Level Test',
    subtitle: 'Real interview-style questions',
    tone: 'warning',
  },
];

export const PRACTICE_MOCK_DATA: PracticePageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  overview: {
    subjectCode: 'JS',
    title: 'JavaScript – Practice Tests',
    subtitle: 'Topic-wise, section-wise and full-length tests.',
    availableTests: PRACTICE_TESTS_LIST.filter(
      (t) => t.adminSubjectId === 'subject-002',
    ).length,
    completedTests: 3,
    totalTests: PRACTICE_TESTS_LIST.filter(
      (t) => t.adminSubjectId === 'subject-002',
    ).length,
    inProgressTests: 3,
    notStartedTests: 7,
    averageScorePercent: 86,
    completionPercent: 25,
    highlightTitle: 'Test & Improve',
    highlightSteps: 'Practice → Analyze → Improve → Get Ready',
  },
  categories: PRACTICE_CATEGORIES,
  tests: PRACTICE_TESTS_LIST,
  recentAttempts: RECENT_ATTEMPTED_TESTS,
  quickActions: PRACTICE_QUICK_ACTIONS,
  journeySteps: PRACTICE_JOURNEY_STEPS,
  categoriesMaster: LEARN_CATEGORIES,
  subcategoriesMaster: LEARN_SUBCATEGORIES,
  learningPaths: LEARN_PATH_CATALOG,
  subjectCatalog: LEARN_MOCK_DATA.subjectCatalog ?? {},
  userContext: DEFAULT_LEARN_USER_CONTEXT,
  defaultLanguage: 'english',
};
