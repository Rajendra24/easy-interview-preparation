import {IS_MOCK_DATA} from '@/config/dataSource';
import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {resolveInterviewSessionConfig} from '@/data/interviewSetup';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {resolvePracticeTestById} from '@/data/practiceTestsCatalog';
import {resolveRevisionTopicSlug} from '@/data/revisionTopicsContent';
import type {
  ContinueLearningModule,
  DashboardData,
  RecommendedTopicItem,
  UpcomingTestItem,
} from '@/types/dashboard';

function resolveValidatedLessonHref(
  subjectSlug?: string,
  levelSlug?: string,
  sectionSlug?: string,
): string {
  if (!subjectSlug || !levelSlug || !sectionSlug) {
    return '/learn';
  }

  const normalizedSubject = subjectSlug.trim().toLowerCase();
  const normalizedLevel = levelSlug.trim().toLowerCase();
  const normalizedSection = sectionSlug.trim().toLowerCase();

  const validSubject = LEARN_MOCK_DATA.subjects.some(
    (item) => item.id === normalizedSubject && item.available,
  );
  const validLevel = LEARN_MOCK_DATA.levels.some(
    (item) => item.id === normalizedLevel && item.available,
  );
  const validSection = LEARN_MOCK_DATA.sections.some(
    (item) => item.id === normalizedSection,
  );

  if (!validSubject || !validLevel || !validSection) {
    return '/learn';
  }

  return `/learn/${normalizedSubject}/${normalizedLevel}/${normalizedSection}`;
}

function resolveValidatedPracticeTestHref(test: UpcomingTestItem): string {
  const candidateId = test.testId ?? test.id;
  const matched = resolvePracticeTestById(candidateId);
  if (!matched) {
    return '/practice';
  }
  return `/practice/${matched.id}?view=instructions`;
}

function resolveValidatedInterviewHref(sessionId?: string): string {
  if (!sessionId) {
    return '/interview';
  }
  const config = resolveInterviewSessionConfig(sessionId);
  if (!config) {
    return '/interview';
  }
  return `/interview/${config.sessionId}?view=setup`;
}

function resolveValidatedRevisionHref(topicId?: string): string {
  if (!topicId) {
    return '/revision';
  }
  const slug = resolveRevisionTopicSlug(topicId);
  return slug ? `/revision/${slug}` : '/revision';
}

function hydrateModuleRoute(
  item: ContinueLearningModule,
): ContinueLearningModule {
  return {
    ...item,
    href: resolveValidatedLessonHref(
      item.subjectSlug,
      item.levelSlug,
      item.sectionSlug,
    ),
  };
}

function hydrateRecommendedTopicRoute(
  item: RecommendedTopicItem,
): RecommendedTopicItem {
  if (item.available === false) {
    return item;
  }

  switch (item.targetType) {
    case 'interview':
      return {
        ...item,
        href: resolveValidatedInterviewHref(item.sessionId),
      };
    case 'practice': {
      const matched = item.testId ? resolvePracticeTestById(item.testId) : null;
      return {
        ...item,
        href: matched ? `/practice/${matched.id}?view=instructions` : '/practice',
      };
    }
    case 'revision':
      return {
        ...item,
        href: resolveValidatedRevisionHref(item.revisionTopicId),
      };
    case 'lesson':
    default:
      return {
        ...item,
        href: resolveValidatedLessonHref(
          item.subjectSlug,
          item.levelSlug,
          item.sectionSlug,
        ),
      };
  }
}

const EMPTY_DASHBOARD_DATA: DashboardData = {
  user: {
    name: 'Learner',
    firstName: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    activeTrack: 'No active track selected',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  quickActions: DASHBOARD_MOCK_DATA.quickActions,
  learningProgress: {
    overallPercent: 0,
    completedCount: 0,
    inProgressCount: 0,
    notStartedCount: 0,
    trackLabel: 'No track active yet',
  },
  practiceStats: {
    testsTaken: 0,
    passed: 0,
    toImprove: 0,
    availableTests: 0,
    completedTests: 0,
  },
  streak: {
    days: 0,
    message: 'Complete your first lesson or test to start a streak.',
    weeklyGoalCompleted: 0,
    weeklyGoalTarget: 7,
  },
  continueLearning: [],
  upcomingTest: null,
  recommendedTopics: [],
  defaultLanguage: 'english',
  categoriesMaster: [],
  subcategoriesMaster: [],
  learningPaths: [],
  subjectCatalog: {},
};

/**
 * Repository/service contract for Dashboard data.
 * Returns static mock data with validated navigation routes when `isMockData` is true,
 * otherwise clean zero-state data.
 */
export function getDashboardData(
  isMockData: boolean = IS_MOCK_DATA,
): DashboardData {
  if (isMockData) {
    return {
      ...DASHBOARD_MOCK_DATA,
      continueLearning: DASHBOARD_MOCK_DATA.continueLearning.map(hydrateModuleRoute),
      upcomingTest: DASHBOARD_MOCK_DATA.upcomingTest
        ? {
            ...DASHBOARD_MOCK_DATA.upcomingTest,
            href: resolveValidatedPracticeTestHref(DASHBOARD_MOCK_DATA.upcomingTest),
          }
        : null,
      recommendedTopics: DASHBOARD_MOCK_DATA.recommendedTopics.map(
        hydrateRecommendedTopicRoute,
      ),
      defaultLanguage: 'english',
      userContext: DEFAULT_LEARN_USER_CONTEXT,
      categoriesMaster: LEARN_CATEGORIES,
      subcategoriesMaster: LEARN_SUBCATEGORIES,
      learningPaths: LEARN_PATH_CATALOG,
      subjectCatalog: LEARN_MOCK_DATA.subjectCatalog,
    };
  }
  return EMPTY_DASHBOARD_DATA;
}
