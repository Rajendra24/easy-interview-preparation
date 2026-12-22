import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
} from '@/types/navigation';

export type LearningLanguage = 'english' | 'hinglish';

export type LearningLevelId = 'beginner' | 'intermediate' | 'advanced';

export type CurriculumSectionStatus = 'completed' | 'in-progress' | 'not-started';

export interface LearningLevelOption {
  id: LearningLevelId;
  label: string;
  subtitle: string;
  available: boolean;
  badgeText?: string;
}

export interface CurriculumSectionItem {
  id: string;
  order: number;
  title: string;
  description: string;
  hinglishDescription: string;
  status: CurriculumSectionStatus;
  progressPercent: number;
  estimatedMinutes: number;
  suggestedPrompts: string[];
  hinglishPrompts: string[];
}

export interface LearningJourneyStep {
  id: string;
  title: string;
  description: string;
  hinglishDescription: string;
  icon: 'learn' | 'ask-ai' | 'practice' | 'review';
  tone: 'brand' | 'info' | 'accent' | 'secondary';
}

export type LearnSubjectId =
  | 'javascript'
  | 'react'
  | 'angular'
  | 'nodejs'
  | 'mongodb'
  | 'sql'
  | 'typescript'
  | 'html-css'
  | 'nextjs'
  | 'dsa'
  | (string & {});

export type LearnSubjectIconKey =
  | 'js'
  | 'react'
  | 'angular'
  | 'node'
  | 'mongo'
  | 'sql'
  | 'ts'
  | 'html'
  | 'next'
  | 'dsa'
  | 'css'
  | 'python'
  | 'java'
  | 'math'
  | 'general';

export interface LearnSubjectOption {
  id: LearnSubjectId;
  adminSubjectId?: string;
  name: string;
  slug?: string;
  shortCode: string;
  iconKey: LearnSubjectIconKey;
  available: boolean;
  hasInteractiveLessons?: boolean;
  primary: boolean;
  description?: string;
  hinglishDescription?: string;
}

export interface SubjectOverviewData {
  subjectCode: string;
  subjectName: string;
  iconKey?: LearnSubjectIconKey;
  trackBadge: string;
  description: string;
  hinglishDescription: string;
  totalSections: number;
  completedSections: number;
  overallProgressPercent: number;
}

export interface LearnCategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface LearnSubcategoryOption {
  id: string;
  categoryId: string;
  name: string;
}

export interface LearnPathOption {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
  subjectIds: string[];
  status: string;
}

export interface LearnUserContext {
  signupCategoryId: string;
  signupCategoryName: string;
  signupSubcategoryId: string;
  signupSubcategoryName: string;
  enrolledPathIds: string[];
  defaultActivePathId: string;
  defaultSubjectIdByPath: Record<string, string>;
}

export interface LearnPageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  subjects: LearnSubjectOption[];
  subject: SubjectOverviewData | null;
  levels: LearningLevelOption[];
  sections: CurriculumSectionItem[];
  journeySteps: LearningJourneyStep[];
  defaultSelectedSectionId: string;
  categories?: LearnCategoryOption[];
  subcategories?: LearnSubcategoryOption[];
  learningPaths?: LearnPathOption[];
  subjectCatalog?: Record<string, LearnSubjectOption>;
  sectionsBySubject?: Record<string, Partial<Record<LearningLevelId, CurriculumSectionItem[]>>>;
  userContext?: LearnUserContext;
}
