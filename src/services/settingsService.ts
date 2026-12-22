import {IS_MOCK_DATA} from '@/config/dataSource';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {SETTINGS_MOCK_DATA} from '@/data/settings';
import type {SettingsPageData} from '@/types/settings';

const EMPTY_SETTINGS_DATA: SettingsPageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  categories: SETTINGS_MOCK_DATA.categories,
  defaultSettings: {
    general: {
      themePreference: 'system',
      language: 'english',
      dateFormat: 'dd-mmm-yyyy',
    },
    notifications: {
      studyReminders: false,
      learningTipsUpdates: false,
      testPerformanceAlerts: false,
      emailDigest: 'off',
      reminderWindow: 'evening',
    },
    learning: {
      activeSubject: 'javascript',
      defaultLearningPathId: '',
      defaultSubjectId: '',
      difficultyLevel: 'beginner',
      dailyGoalMinutes: '30',
      hinglishCodeHints: false,
      autoBookmarkWeakTopics: false,
    },
    privacy: {
      activityVisibility: 'private',
      rememberDeviceSession: true,
    },
  },
  options: SETTINGS_MOCK_DATA.options,
  accountSummary: {
    fullName: 'Learner',
    email: 'Not connected',
    userTypeLabel: 'Not set',
    preparationGoal: 'Not set',
    experience: 'Not set',
    joinedDate: 'Not set',
    activeTrackLabel: 'No active track',
  },
  about: SETTINGS_MOCK_DATA.about,
  categoriesMaster: [],
  subcategoriesMaster: [],
  learningPaths: [],
  subjectCatalog: {},
};

/**
 * Service abstraction for Settings Page data.
 * Returns static mock data enriched with shared Learning Context catalogs when `isMockData` is true,
 * otherwise clean default settings.
 */
export function getSettingsPageData(
  isMockData: boolean = IS_MOCK_DATA,
): SettingsPageData {
  if (isMockData) {
    const enrolledIdSet = new Set(DEFAULT_LEARN_USER_CONTEXT.enrolledPathIds);
    const defaultPath =
      LEARN_PATH_CATALOG.find(
        (path) =>
          path.id === DEFAULT_LEARN_USER_CONTEXT.defaultActivePathId &&
          enrolledIdSet.has(path.id),
      ) ?? null;

    const candidateSubjectId = defaultPath
      ? (DEFAULT_LEARN_USER_CONTEXT.defaultSubjectIdByPath[defaultPath.id] ?? '')
      : '';
    const validSubjectId =
      defaultPath &&
      candidateSubjectId &&
      defaultPath.subjectIds.includes(candidateSubjectId) &&
      Boolean(LEARN_MOCK_DATA.subjectCatalog?.[candidateSubjectId])
        ? candidateSubjectId
        : '';

    return {
      ...SETTINGS_MOCK_DATA,
      defaultSettings: {
        ...SETTINGS_MOCK_DATA.defaultSettings,
        learning: {
          ...SETTINGS_MOCK_DATA.defaultSettings.learning,
          defaultLearningPathId: defaultPath?.id ?? '',
          defaultSubjectId: validSubjectId,
        },
      },
      userContext: DEFAULT_LEARN_USER_CONTEXT,
      categoriesMaster: LEARN_CATEGORIES,
      subcategoriesMaster: LEARN_SUBCATEGORIES,
      learningPaths: LEARN_PATH_CATALOG,
      subjectCatalog: LEARN_MOCK_DATA.subjectCatalog,
    };
  }
  return EMPTY_SETTINGS_DATA;
}
