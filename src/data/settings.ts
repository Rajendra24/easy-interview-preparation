import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PROFILE_MOCK_DATA} from '@/data/profile';
import type {
  AllSettingsState,
  SettingsAboutInfo,
  SettingsCategoryItem,
  SettingsOptionsCatalog,
  SettingsPageData,
} from '@/types/settings';

export const SETTINGS_CATEGORIES: SettingsCategoryItem[] = [
  {
    id: 'general',
    title: 'General',
    description: 'App appearance, language, date format',
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Manage email and app alerts',
  },
  {
    id: 'learning',
    title: 'Learning & Content',
    description: 'Default path, subject, level & study options',
    badge: 'New',
  },
  {
    id: 'privacy',
    title: 'Privacy & Security',
    description: 'Data, login, and account security',
  },
  {
    id: 'account',
    title: 'Account',
    description: 'Manage your account and profile details',
  },
  {
    id: 'about',
    title: 'About',
    description: 'App version, help and support',
  },
];

export const DEFAULT_SETTINGS_STATE: AllSettingsState = {
  general: {
    themePreference: 'light',
    language: 'english',
    dateFormat: 'dd-mmm-yyyy',
  },
  notifications: {
    studyReminders: true,
    learningTipsUpdates: true,
    testPerformanceAlerts: true,
    emailDigest: 'weekly',
    reminderWindow: 'evening',
  },
  learning: {
    activeSubject: 'javascript',
    defaultLearningPathId: '',
    defaultSubjectId: '',
    difficultyLevel: 'beginner',
    dailyGoalMinutes: '30',
    hinglishCodeHints: true,
    autoBookmarkWeakTopics: true,
  },
  privacy: {
    activityVisibility: 'private',
    rememberDeviceSession: true,
  },
};

export const SETTINGS_OPTIONS_CATALOG: SettingsOptionsCatalog = {
  languages: [
    {value: 'english', label: 'English (EN)'},
    {value: 'hinglish', label: 'Hinglish'},
  ],
  dateFormats: [
    {value: 'dd-mmm-yyyy', label: 'DD MMM YYYY (10 Dec 2026)'},
    {value: 'mm-dd-yyyy', label: 'MM/DD/YYYY (12/10/2026)'},
    {value: 'yyyy-mm-dd', label: 'YYYY-MM-DD (2026-12-10)'},
  ],
  digestFrequencies: [
    {value: 'daily', label: 'Daily Summary'},
    {value: 'weekly', label: 'Weekly Digest'},
    {value: 'off', label: 'Off'},
  ],
  reminderWindows: [
    {value: 'morning', label: 'Morning (8:00 AM)'},
    {value: 'evening', label: 'Evening (7:00 PM)'},
    {value: 'night', label: 'Night (9:30 PM)'},
  ],
  subjects: [
    {value: 'javascript', label: 'JavaScript'},
    {value: 'react', label: 'React', badge: 'Soon', disabled: true},
    {value: 'nodejs', label: 'Node.js', badge: 'Soon', disabled: true},
    {value: 'sql', label: 'SQL', badge: 'Soon', disabled: true},
  ],
  difficultyLevels: [
    {value: 'beginner', label: 'Beginner'},
    {value: 'intermediate', label: 'Intermediate', badge: 'Soon'},
    {value: 'advanced', label: 'Advanced', badge: 'Soon'},
  ],
  dailyGoals: [
    {value: '15', label: '15 mins / day'},
    {value: '30', label: '30 mins / day'},
    {value: '45', label: '45 mins / day'},
    {value: '60', label: '60 mins / day'},
  ],
  visibilityOptions: [{value: 'private', label: 'Private (Only Me)'}],
};

export const SETTINGS_ABOUT_INFO: SettingsAboutInfo = {
  appName: 'Easy Interview Preparation',
  version: 'v1.0.0',
  releaseStage: 'MVP v1',
  activeCurriculum: 'JavaScript Beginner (10 Structured Sections)',
  supportedLanguages: 'English & Hinglish',
  resources: [
    {
      id: 'help-faq',
      title: 'Help & Frequently Asked Questions',
      description: 'Guides for study tracks, practice tests, and revision tools.',
    },
    {
      id: 'feedback',
      title: 'Share Product Feedback',
      description: 'Suggest topics, explanations, or UI improvements.',
    },
    {
      id: 'terms',
      title: 'Terms of Use & Privacy Policy',
      description: 'Review how your learning progress and account data are handled.',
    },
  ],
};

export const SETTINGS_MOCK_DATA: SettingsPageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  categories: SETTINGS_CATEGORIES,
  defaultSettings: DEFAULT_SETTINGS_STATE,
  options: SETTINGS_OPTIONS_CATALOG,
  accountSummary: {
    fullName: PROFILE_MOCK_DATA.profile.fullName,
    email: PROFILE_MOCK_DATA.profile.email,
    userTypeLabel: PROFILE_MOCK_DATA.profile.userTypeLabel,
    preparationGoal: PROFILE_MOCK_DATA.profile.preparationGoal,
    experience: PROFILE_MOCK_DATA.profile.experience,
    joinedDate: PROFILE_MOCK_DATA.profile.joinedDate,
    activeTrackLabel: 'JavaScript Beginner (MVP v1)',
  },
  about: SETTINGS_ABOUT_INFO,
};
