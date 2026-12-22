import {IS_MOCK_DATA} from '@/config/dataSource';
import {INTERVIEW_MOCK_DATA} from '@/data/interview';
import {
  resolveInterviewSessionConfig,
  type InterviewSetupContextOverrides,
} from '@/data/interviewSetup';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {
  InterviewPageData,
  InterviewSessionSetupConfig,
} from '@/types/interview';

const EMPTY_INTERVIEW_DATA: InterviewPageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  bannerTitle: INTERVIEW_MOCK_DATA.bannerTitle,
  bannerSubtitle: INTERVIEW_MOCK_DATA.bannerSubtitle,
  pillars: INTERVIEW_MOCK_DATA.pillars,
  topics: [],
  preparationAreas: [],
  sampleQuestions: [],
  continuePreparation: null,
  progress: {
    overallPercent: 0,
    topicsCompleted: 0,
    totalTopics: 0,
    questionsPracticed: 0,
    totalQuestions: 0,
    interviewSetsCompleted: 0,
  },
  quickResources: [],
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
 * Repository/service contract for Interview Preparation data.
 * Returns static mock data when `isMockData` is true, otherwise clean empty-state data.
 */
export function getInterviewPageData(
  isMockData: boolean = IS_MOCK_DATA,
): InterviewPageData {
  if (isMockData) {
    return INTERVIEW_MOCK_DATA;
  }
  return EMPTY_INTERVIEW_DATA;
}

export function getInterviewSessionSetup(
  sessionId: string,
  isMockData: boolean = IS_MOCK_DATA,
  overrides?: InterviewSetupContextOverrides,
): InterviewSessionSetupConfig | null {
  if (!isMockData) {
    return null;
  }
  return resolveInterviewSessionConfig(sessionId, overrides);
}
