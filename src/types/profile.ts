import type {
  LearnCategoryOption,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectOption,
  LearnUserContext,
} from '@/types/learn';
import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type ProfileTabId =
  | 'overview'
  | 'learning-profile'
  | 'edit-profile'
  | 'change-password'
  | 'preferences';

export type ProfileUserType =
  | 'student-fresher'
  | 'working-professional'
  | 'trainee-intern';

export type StudyLanguagePreference = 'english' | 'hinglish';

export type StudyLevelPreference = 'beginner' | 'intermediate' | 'advanced';

export interface ProfileDetails {
  fullName: string;
  email: string;
  initial: string;
  userType: ProfileUserType;
  userTypeLabel: string;
  preparationGoal: string;
  experience: string;
  joinedDate: string;
  categoryId?: string;
  subcategoryId?: string;
}

export interface ProfileTabOption {
  id: ProfileTabId;
  label: string;
}

export interface ProfileStatItem {
  id: 'topics' | 'tests' | 'questions' | 'score';
  value: string;
  label: string;
  tone: 'brand' | 'success' | 'info' | 'warning';
}

export interface ProfileProgressSummary {
  overallPercent: number;
  topicsCompleted: number;
  totalTopics: number;
  testsCompleted: number;
  totalTests: number;
  questionsPracticed: number;
}

export interface ProfileAchievementItem {
  id: string;
  title: string;
  description: string;
  icon: 'award' | 'target' | 'star';
  tone: 'success' | 'brand' | 'warning';
  unlocked: boolean;
}

export interface StudyPreferencesState {
  studyReminders: boolean;
  language: StudyLanguagePreference;
  defaultSubject: string;
  questionLevel: StudyLevelPreference;
}

export interface RecentActivityItem {
  id: string;
  title: string;
  timestamp: string;
  scorePercent?: number;
  tone: 'success' | 'brand' | 'info' | 'warning';
}

export interface UserTypeOption {
  id: ProfileUserType;
  title: string;
  description: string;
}

export interface ProfilePageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  profile: ProfileDetails;
  tabs: ProfileTabOption[];
  stats: ProfileStatItem[];
  progress: ProfileProgressSummary;
  achievements: ProfileAchievementItem[];
  defaultPreferences: StudyPreferencesState;
  recentActivity: RecentActivityItem[];
  userTypeOptions: UserTypeOption[];
  userContext?: LearnUserContext;
  categoriesMaster?: LearnCategoryOption[];
  subcategoriesMaster?: LearnSubcategoryOption[];
  learningPaths?: LearnPathOption[];
  subjectCatalog?: Record<string, LearnSubjectOption>;
}
