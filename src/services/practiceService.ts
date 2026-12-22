import {IS_MOCK_DATA} from '@/config/dataSource';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PRACTICE_MOCK_DATA} from '@/data/practice';
import {
  PRACTICE_TEST_DEFINITIONS,
  resolvePracticeTestById,
} from '@/data/practiceTestsCatalog';
import type {
  PracticePageData,
  PracticeTestDefinition,
} from '@/types/practice';

const EMPTY_PRACTICE_DATA: PracticePageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  overview: {
    subjectCode: 'PT',
    title: 'Practice Tests',
    subtitle:
      'Practice topic-wise assessments, section tests, and full mocks once tests are available.',
    availableTests: 0,
    completedTests: 0,
    totalTests: 0,
    inProgressTests: 0,
    notStartedTests: 0,
    averageScorePercent: null,
    completionPercent: 0,
    highlightTitle: 'No tests loaded yet',
    highlightSteps: 'Connect live test catalog to start practicing',
  },
  categories: PRACTICE_MOCK_DATA.categories,
  tests: [],
  recentAttempts: [],
  quickActions: PRACTICE_MOCK_DATA.quickActions,
  journeySteps: PRACTICE_MOCK_DATA.journeySteps,
  categoriesMaster: [],
  subcategoriesMaster: [],
  learningPaths: [],
  subjectCatalog: {},
  userContext: {
    signupCategoryId: '',
    signupCategoryName: 'Not selected',
    signupSubcategoryId: '',
    signupSubcategoryName: 'Select a path to start',
    enrolledPathIds: [],
    defaultActivePathId: '',
    defaultSubjectIdByPath: {},
  },
  defaultLanguage: 'english',
};

/**
 * Repository/service contract for Practice Tests data.
 * Returns static mock data when `isMockData` is true, otherwise clean empty-state data.
 */
export function getPracticePageData(
  isMockData: boolean = IS_MOCK_DATA,
): PracticePageData {
  if (isMockData) {
    return PRACTICE_MOCK_DATA;
  }
  return EMPTY_PRACTICE_DATA;
}

export function getAllPracticeTestDefinitions(
  isMockData: boolean = IS_MOCK_DATA,
): PracticeTestDefinition[] {
  if (!isMockData) {
    return [];
  }
  return PRACTICE_TEST_DEFINITIONS;
}

export function getPracticeTestById(
  testId: string,
  isMockData: boolean = IS_MOCK_DATA,
): PracticeTestDefinition | null {
  if (!isMockData) {
    return null;
  }
  return resolvePracticeTestById(testId);
}
