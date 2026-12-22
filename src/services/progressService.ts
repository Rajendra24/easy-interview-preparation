import {IS_MOCK_DATA} from '@/config/dataSource';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import {PROGRESS_MOCK_DATA} from '@/data/progress';
import {TEST_HISTORY_RECORDS} from '@/data/progressHistory';
import type {ProgressPageData, TestHistoryRecord} from '@/types/progress';

const EMPTY_PROGRESS_DATA: ProgressPageData = {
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
  bannerTitle: PROGRESS_MOCK_DATA.bannerTitle,
  bannerSubtitle: PROGRESS_MOCK_DATA.bannerSubtitle,
  bannerPillars: PROGRESS_MOCK_DATA.bannerPillars,
  kpiCards: [
    {
      id: 'topics',
      value: '0 / 0',
      label: 'Topics Completed',
      tone: 'brand',
    },
    {
      id: 'tests',
      value: '0 / 0',
      label: 'Tests Completed',
      tone: 'success',
    },
    {
      id: 'questions',
      value: '0',
      label: 'Questions Practiced',
      tone: 'info',
    },
    {
      id: 'score',
      value: '0%',
      label: 'Average Score',
      tone: 'warning',
    },
    {
      id: 'learning',
      value: '0%',
      label: 'Overall Progress',
      progressBarValue: 0,
      tone: 'secondary',
    },
  ],
  overallBreakdown: {
    overallPercent: 0,
    topicsCompleted: 0,
    totalTopics: 0,
    testsCompleted: 0,
    totalTests: 0,
    questionsPracticed: 0,
    overallScorePercent: 0,
  },
  trendSeries: [],
  topicPerformance: [],
  recentTests: [],
  achievements: [],
  nextGoal: null,
};

/**
 * Repository/service contract for Progress & Performance data.
 * Returns static mock data when `isMockData` is true, otherwise clean zero-state data.
 */
export function getProgressPageData(
  isMockData: boolean = IS_MOCK_DATA,
): ProgressPageData {
  if (isMockData) {
    return PROGRESS_MOCK_DATA;
  }
  return EMPTY_PROGRESS_DATA;
}

export function getTestHistoryRecords(
  isMockData: boolean = IS_MOCK_DATA,
): TestHistoryRecord[] {
  if (isMockData) {
    return TEST_HISTORY_RECORDS;
  }
  return [];
}
