import type {ThemePreference} from '@/components/ThemeProvider';
import type {SelectDropdownOption} from '@/components/ui/SelectDropdown';
import type {
  LearnCategoryOption,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectOption,
  LearnUserContext,
} from '@/types/learn';
import type {AppHeaderUser, AppNavItem, AppNotification} from '@/types/navigation';

export type SettingsCategoryId =
  | 'general'
  | 'notifications'
  | 'learning'
  | 'privacy'
  | 'account'
  | 'about';

export type SettingsLanguage = 'english' | 'hinglish';
export type SettingsDateFormat = 'dd-mmm-yyyy' | 'mm-dd-yyyy' | 'yyyy-mm-dd';
export type SettingsDifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type SettingsSubjectId = 'javascript' | 'react' | 'nodejs' | 'sql';
export type SettingsDigestFrequency = 'daily' | 'weekly' | 'off';
export type SettingsReminderWindow = 'morning' | 'evening' | 'night';
export type SettingsDailyGoal = '15' | '30' | '45' | '60';
export type SettingsActivityVisibility = 'private';

export interface SettingsCategoryItem {
  id: SettingsCategoryId;
  title: string;
  description: string;
  badge?: string;
}

export interface GeneralSettingsState {
  themePreference: ThemePreference;
  language: SettingsLanguage;
  dateFormat: SettingsDateFormat;
}

export interface NotificationSettingsState {
  studyReminders: boolean;
  learningTipsUpdates: boolean;
  testPerformanceAlerts: boolean;
  emailDigest: SettingsDigestFrequency;
  reminderWindow: SettingsReminderWindow;
}

export interface LearningSettingsState {
  activeSubject: SettingsSubjectId;
  defaultLearningPathId: string;
  defaultSubjectId: string;
  difficultyLevel: SettingsDifficultyLevel;
  dailyGoalMinutes: SettingsDailyGoal;
  hinglishCodeHints: boolean;
  autoBookmarkWeakTopics: boolean;
}

export interface PrivacySecuritySettingsState {
  activityVisibility: SettingsActivityVisibility;
  rememberDeviceSession: boolean;
}

export interface AllSettingsState {
  general: GeneralSettingsState;
  notifications: NotificationSettingsState;
  learning: LearningSettingsState;
  privacy: PrivacySecuritySettingsState;
}

export interface SettingsAccountSummary {
  fullName: string;
  email: string;
  userTypeLabel: string;
  preparationGoal: string;
  experience: string;
  joinedDate: string;
  activeTrackLabel: string;
}

export interface SettingsAboutInfo {
  appName: string;
  version: string;
  releaseStage: string;
  activeCurriculum: string;
  supportedLanguages: string;
  resources: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface SettingsOptionsCatalog {
  languages: SelectDropdownOption<SettingsLanguage>[];
  dateFormats: SelectDropdownOption<SettingsDateFormat>[];
  digestFrequencies: SelectDropdownOption<SettingsDigestFrequency>[];
  reminderWindows: SelectDropdownOption<SettingsReminderWindow>[];
  subjects: SelectDropdownOption<SettingsSubjectId>[];
  difficultyLevels: SelectDropdownOption<SettingsDifficultyLevel>[];
  dailyGoals: SelectDropdownOption<SettingsDailyGoal>[];
  visibilityOptions: SelectDropdownOption<SettingsActivityVisibility>[];
}

export interface SettingsPageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  categories: SettingsCategoryItem[];
  defaultSettings: AllSettingsState;
  options: SettingsOptionsCatalog;
  accountSummary: SettingsAccountSummary;
  about: SettingsAboutInfo;
  userContext?: LearnUserContext;
  categoriesMaster?: LearnCategoryOption[];
  subcategoriesMaster?: LearnSubcategoryOption[];
  learningPaths?: LearnPathOption[];
  subjectCatalog?: Record<string, LearnSubjectOption>;
}
