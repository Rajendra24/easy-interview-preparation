import {IS_MOCK_DATA} from '@/config/dataSource';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PROFILE_MOCK_DATA} from '@/data/profile';
import type {ProfilePageData} from '@/types/profile';

const EMPTY_PROFILE_DATA: ProfilePageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  profile: {
    fullName: 'Learner',
    email: 'Not connected',
    initial: 'L',
    userType: 'student-fresher',
    userTypeLabel: 'Not set',
    preparationGoal: 'Not set',
    experience: '',
    joinedDate: 'Not set',
    categoryId: '',
    subcategoryId: '',
  },
  tabs: PROFILE_MOCK_DATA.tabs,
  stats: [
    {
      id: 'topics',
      value: '0 / 0',
      label: 'Topics Completed',
      tone: 'brand',
    },
    {
      id: 'tests',
      value: '0',
      label: 'Tests Completed',
      tone: 'success',
    },
    {
      id: 'questions',
      value: '0',
      label: 'Questions Practiced',
      tone: 'info',
    },
    {
      id: 'score',
      value: '0%',
      label: 'Average Score',
      tone: 'warning',
    },
  ],
  progress: {
    overallPercent: 0,
    topicsCompleted: 0,
    totalTopics: 0,
    testsCompleted: 0,
    totalTests: 0,
    questionsPracticed: 0,
  },
  achievements: [],
  defaultPreferences: {
    studyReminders: false,
    language: 'english',
    defaultSubject: '',
    questionLevel: 'beginner',
  },
  recentActivity: [],
  userTypeOptions: PROFILE_MOCK_DATA.userTypeOptions,
  categoriesMaster: [],
  subcategoriesMaster: [],
  learningPaths: [],
  subjectCatalog: {},
};

/**
 * Repository/service contract for User Profile data.
 * Returns static mock data enriched with shared Learning Context catalogs when `isMockData` is true,
 * otherwise clean zero-state data.
 */
export function getProfilePageData(
  isMockData: boolean = IS_MOCK_DATA,
): ProfilePageData {
  if (isMockData) {
    return {
      ...PROFILE_MOCK_DATA,
      profile: {
        ...PROFILE_MOCK_DATA.profile,
        categoryId: DEFAULT_LEARN_USER_CONTEXT.signupCategoryId,
        subcategoryId: DEFAULT_LEARN_USER_CONTEXT.signupSubcategoryId,
      },
      defaultPreferences: {
        ...PROFILE_MOCK_DATA.defaultPreferences,
        defaultSubject:
          DEFAULT_LEARN_USER_CONTEXT.defaultSubjectIdByPath[
            DEFAULT_LEARN_USER_CONTEXT.defaultActivePathId
          ] ?? 'subject-002',
      },
      userContext: DEFAULT_LEARN_USER_CONTEXT,
      categoriesMaster: LEARN_CATEGORIES,
      subcategoriesMaster: LEARN_SUBCATEGORIES,
      learningPaths: LEARN_PATH_CATALOG,
      subjectCatalog: LEARN_MOCK_DATA.subjectCatalog,
    };
  }
  return EMPTY_PROFILE_DATA;
}
