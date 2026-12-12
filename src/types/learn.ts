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
  | 'dsa';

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
  | 'dsa';

export interface LearnSubjectOption {
  id: LearnSubjectId;
  name: string;
  shortCode: string;
  iconKey: LearnSubjectIconKey;
  available: boolean;
  primary: boolean;
}

export interface SubjectOverviewData {
  subjectCode: string;
  subjectName: string;
  trackBadge: string;
  description: string;
  hinglishDescription: string;
  totalSections: number;
  completedSections: number;
  overallProgressPercent: number;
}

export interface LearnPageData {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications: AppNotification[];
  subjects: LearnSubjectOption[];
  subject: SubjectOverviewData;
  levels: LearningLevelOption[];
  sections: CurriculumSectionItem[];
  journeySteps: LearningJourneyStep[];
  defaultSelectedSectionId: string;
}
