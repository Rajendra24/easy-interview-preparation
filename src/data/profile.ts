import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {
  ProfileAchievementItem,
  ProfilePageData,
  ProfileStatItem,
  ProfileTabOption,
  RecentActivityItem,
  UserTypeOption,
} from '@/types/profile';

export const PROFILE_TABS: ProfileTabOption[] = [
  {id: 'overview', label: 'Overview'},
  {id: 'learning-profile', label: 'Learning Profile'},
  {id: 'edit-profile', label: 'Edit Profile'},
  {id: 'change-password', label: 'Change Password'},
  {id: 'preferences', label: 'Preferences'},
];

export const PROFILE_USER_TYPE_OPTIONS: UserTypeOption[] = [
  {
    id: 'student-fresher',
    title: 'Student / Fresher',
    description: 'Learning & preparing for my first job',
  },
  {
    id: 'working-professional',
    title: 'Working Professional',
    description: 'Experienced & preparing for a job switch',
  },
  {
    id: 'trainee-intern',
    title: 'Trainee / Intern',
    description: 'Gaining practical experience & skills',
  },
];

export const PROFILE_STATS: ProfileStatItem[] = [
  {id: 'topics', value: '10', label: 'Topics', tone: 'brand'},
  {id: 'tests', value: '24', label: 'Practice Tests', tone: 'success'},
  {id: 'questions', value: '120', label: 'Questions Practiced', tone: 'info'},
  {id: 'score', value: '75%', label: 'Overall Score', tone: 'warning'},
];

export const PROFILE_ACHIEVEMENTS: ProfileAchievementItem[] = [
  {
    id: 'p-ach-first-topic',
    title: 'First Topic Completed',
    description: 'Completed your first topic',
    icon: 'award',
    tone: 'success',
    unlocked: true,
  },
  {
    id: 'p-ach-5-tests',
    title: '5 Practice Tests',
    description: 'Completed 5 practice tests',
    icon: 'target',
    tone: 'brand',
    unlocked: true,
  },
  {
    id: 'p-ach-70-progress',
    title: '70% Progress',
    description: 'Reached 70% overall progress',
    icon: 'star',
    tone: 'warning',
    unlocked: true,
  },
];

export const PROFILE_RECENT_ACTIVITY: RecentActivityItem[] = [
  {
    id: 'act-arrays',
    title: 'Completed: JavaScript – Arrays',
    timestamp: 'Today, 11:20 AM',
    tone: 'success',
  },
  {
    id: 'act-test-3',
    title: 'Practice Test: JS Basics – Test 3',
    timestamp: 'Yesterday, 07:45 PM',
    scorePercent: 80,
    tone: 'brand',
  },
  {
    id: 'act-rev-functions',
    title: 'Revised: Functions & Scope',
    timestamp: '08 Dec 2026, 06:30 PM',
    tone: 'info',
  },
  {
    id: 'act-variables',
    title: 'Completed: JavaScript – Variables',
    timestamp: '06 Dec 2026, 05:15 PM',
    tone: 'warning',
  },
  {
    id: 'act-test-2',
    title: 'Practice Test: Functions & Scope – Test 1',
    timestamp: '04 Dec 2026, 08:10 PM',
    scorePercent: 72,
    tone: 'brand',
  },
];

export const PROFILE_MOCK_DATA: ProfilePageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  profile: {
    fullName: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    userType: 'working-professional',
    userTypeLabel: 'Working Professional',
    preparationGoal: 'Frontend Developer',
    experience: '2–4 Years',
    joinedDate: '10 Oct 2026',
  },
  tabs: PROFILE_TABS,
  stats: PROFILE_STATS,
  progress: {
    overallPercent: 70,
    topicsCompleted: 8,
    totalTopics: 10,
    testsCompleted: 18,
    totalTests: 24,
    questionsPracticed: 120,
  },
  achievements: PROFILE_ACHIEVEMENTS,
  defaultPreferences: {
    studyReminders: true,
    language: 'english',
    defaultSubject: 'javascript',
    questionLevel: 'beginner',
  },
  recentActivity: PROFILE_RECENT_ACTIVITY,
  userTypeOptions: PROFILE_USER_TYPE_OPTIONS,
};
