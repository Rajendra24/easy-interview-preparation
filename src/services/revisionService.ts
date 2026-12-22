import {IS_MOCK_DATA} from '@/config/dataSource';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {REVISION_MOCK_DATA} from '@/data/revision';
import {
  getRevisionTopicBySlugUniversal,
  getRevisionTopicsForSubject,
} from '@/lib/revisionContext';
import type {RevisionPageData, RevisionTopicDetail} from '@/types/revision';

const EMPTY_REVISION_DATA: RevisionPageData = {
  user: {
    name: 'Learner',
    email: '',
    roleLabel: 'Member',
    initial: 'L',
    preferredLanguage: 'EN / Hinglish',
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: [],
  categoriesMaster: [],
  subcategoriesMaster: [],
  learningPaths: [],
  subjectCatalog: {},
  defaultLanguage: 'english',
  bannerTitle: REVISION_MOCK_DATA.bannerTitle,
  bannerSubtitle: REVISION_MOCK_DATA.bannerSubtitle,
  bannerPillars: REVISION_MOCK_DATA.bannerPillars,
  stats: {
    totalTopics: 0,
    revisedCount: 0,
    needFocusCount: 0,
    progressPercent: 0,
  },
  weakAreas: [],
  quickTools: [],
  continueRevision: null,
  topics: [],
  resources: [],
};

/**
 * Repository/service contract for Quick Revision & Weak Areas data.
 * Returns static mock data when `isMockData` is true, otherwise clean empty-state data.
 */
export function getRevisionPageData(
  isMockData: boolean = IS_MOCK_DATA,
): RevisionPageData {
  if (isMockData) {
    return REVISION_MOCK_DATA;
  }
  return EMPTY_REVISION_DATA;
}

export function getRevisionTopicDetail(
  topicSlug: string,
  isMockData: boolean = IS_MOCK_DATA,
  adminSubjectId?: string,
): RevisionTopicDetail | null {
  if (!isMockData) {
    return null;
  }
  return getRevisionTopicBySlugUniversal(topicSlug, adminSubjectId, isMockData);
}

export function getAllRevisionTopics(
  isMockData: boolean = IS_MOCK_DATA,
  adminSubjectId: string = 'subject-002',
): RevisionTopicDetail[] {
  if (!isMockData) {
    return [];
  }
  return getRevisionTopicsForSubject(adminSubjectId, isMockData);
}
