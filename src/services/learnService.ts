import {IS_MOCK_DATA} from '@/config/dataSource';
import {LEARN_MOCK_DATA} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {LearnPageData} from '@/types/learn';

const EMPTY_LEARN_DATA: LearnPageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  subjects: [],
  subject: null,
  levels: [],
  sections: [],
  journeySteps: LEARN_MOCK_DATA.journeySteps,
  defaultSelectedSectionId: '',
  categories: [],
  subcategories: [],
  learningPaths: [],
  subjectCatalog: {},
  sectionsBySubject: {},
  userContext: {
    signupCategoryId: '',
    signupCategoryName: 'Not selected',
    signupSubcategoryId: '',
    signupSubcategoryName: 'Select a path to start',
    enrolledPathIds: [],
    defaultActivePathId: '',
    defaultSubjectIdByPath: {},
  },
};

/**
 * Repository/service contract for Learn page curriculum and progress data.
 * Returns static mock data when `isMockData` is true, otherwise clean empty-state data.
 */
export function getLearnPageData(
  isMockData: boolean = IS_MOCK_DATA,
): LearnPageData {
  if (isMockData) {
    return LEARN_MOCK_DATA;
  }
  return EMPTY_LEARN_DATA;
}
