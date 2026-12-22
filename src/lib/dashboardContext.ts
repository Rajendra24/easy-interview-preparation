import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {LEARN_PATH_CATALOG} from '@/data/learn';
import {PRACTICE_TEST_DEFINITIONS} from '@/data/practiceTestsCatalog';
import {
  getPublishedInterviewQuestionsForSubject,
  getSubjectShortCode,
} from '@/lib/interviewQuestionBank';
import {
  WEAK_TOPIC_THRESHOLD_PERCENT,
  buildWeakAreasForSubject,
  getRevisionTopicsForSubject,
} from '@/lib/revisionContext';
import type {
  ContinueLearningModule,
  DashboardTone,
  LearningProgressSummary,
  LearningStreakSummary,
  PracticeTestStats,
  RecommendedTopicItem,
  UpcomingTestItem,
} from '@/types/dashboard';
import type {StoredTestRecord} from '@/types/practice';
import type {
  TopicRevisionProgressRecord,
  WeakAreaPracticeState,
} from '@/types/revision';

const TONE_CYCLE: DashboardTone[] = ['accent', 'brand', 'secondary', 'info'];

function appendContextQuery(
  href: string,
  learningPathId: string,
  adminSubjectId: string,
): string {
  const params = new URLSearchParams();
  if (learningPathId) params.set('path', learningPathId);
  if (adminSubjectId) params.set('subject', adminSubjectId);
  const qs = params.toString();
  if (!qs) return href;

  const [base, existingQuery] = href.split('?');
  const merged = new URLSearchParams(existingQuery ?? '');
  if (learningPathId && !merged.has('path')) merged.set('path', learningPathId);
  if (adminSubjectId && !merged.has('subject')) merged.set('subject', adminSubjectId);
  return `${base}?${merged.toString()}`;
}

function getDifficultyLabel(difficulty: string): string {
  if (!difficulty) return 'Beginner';
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();
}

function getSubjectMeta(adminSubjectId: string): {
  id: string;
  name: string;
  shortCode: string;
} {
  const match = ADMIN_SUBJECTS_MOCK_DATA.find((s) => s.id === adminSubjectId);
  const name = match?.name ?? (adminSubjectId === 'subject-002' ? 'JavaScript' : 'Subject');
  const shortCode = getSubjectShortCode(adminSubjectId, name);
  return {id: adminSubjectId, name, shortCode};
}

export interface DashboardContextViewData {
  subjectName: string;
  subjectCode: string;
  learningProgress: LearningProgressSummary;
  hasLearningProgress: boolean;
  practiceStats: PracticeTestStats;
  hasPracticeTests: boolean;
  streak: LearningStreakSummary;
  continueLearning: ContinueLearningModule[];
  upcomingTest: UpcomingTestItem | null;
  recommendedTopics: RecommendedTopicItem[];
  contextQuery: string;
}

/**
 * Computes context-aware Dashboard data strictly scoped to the selected Learning Path & Subject
 * while keeping user-level metrics (Learning Streak) untouched when switching context.
 */
export function buildDashboardContextViewData(params: {
  learningPathId: string;
  adminSubjectId: string;
  practiceRecords?: Record<string, StoredTestRecord>;
  revisionProgressMap?: Record<string, TopicRevisionProgressRecord>;
  weakPracticeState?: WeakAreaPracticeState;
  isMockData?: boolean;
}): DashboardContextViewData {
  const {
    learningPathId,
    adminSubjectId,
    practiceRecords = {},
    revisionProgressMap = {},
    weakPracticeState,
    isMockData = true,
  } = params;

  const contextQueryParams = new URLSearchParams();
  if (learningPathId) contextQueryParams.set('path', learningPathId);
  if (adminSubjectId) contextQueryParams.set('subject', adminSubjectId);
  const qs = contextQueryParams.toString();
  const contextQuery = qs ? `?${qs}` : '';

  // User-level streak is NEVER filtered or reset when switching Learning Path or Subject.
  const streak: LearningStreakSummary = isMockData
    ? DASHBOARD_MOCK_DATA.streak
    : {
        days: 0,
        message: 'Complete your first lesson or test to start a streak.',
        weeklyGoalCompleted: 0,
        weeklyGoalTarget: 7,
      };

  const meta = getSubjectMeta(adminSubjectId);
  const activePath = LEARN_PATH_CATALOG.find((p) => p.id === learningPathId);

  if (!isMockData || !adminSubjectId) {
    return {
      subjectName: meta.name,
      subjectCode: meta.shortCode,
      learningProgress: {
        overallPercent: 0,
        completedCount: 0,
        inProgressCount: 0,
        notStartedCount: 0,
        trackLabel: activePath ? `${activePath.name}` : 'No subject selected',
        unitLabel: 'Topics',
      },
      hasLearningProgress: false,
      practiceStats: {
        testsTaken: 0,
        passed: 0,
        toImprove: 0,
        availableTests: 0,
        completedTests: 0,
      },
      hasPracticeTests: false,
      streak,
      continueLearning: [],
      upcomingTest: null,
      recommendedTopics: [],
      contextQuery,
    };
  }

  // Deduplicated available tests strictly scoped to the selected Subject.
  const seenTestIds = new Set<string>();
  const availableTestsList = PRACTICE_TEST_DEFINITIONS.filter((test) => {
    if (test.adminSubjectId !== adminSubjectId) return false;
    if (test.isCustom) return false;
    if (seenTestIds.has(test.id)) return false;
    seenTestIds.add(test.id);
    return true;
  });

  const availableTestsCount = availableTestsList.length;
  let completedTestsCount = 0;
  let passedCount = 0;
  let toImproveCount = 0;

  for (const test of availableTestsList) {
    const record = practiceRecords[test.id];
    if (record?.status === 'completed' && record.latestResult) {
      completedTestsCount += 1;
      if (record.latestResult.percentage < WEAK_TOPIC_THRESHOLD_PERCENT) {
        toImproveCount += 1;
      } else {
        passedCount += 1;
      }
    }
  }

  const practiceStats: PracticeTestStats = {
    testsTaken: completedTestsCount,
    passed: passedCount,
    toImprove: toImproveCount,
    availableTests: availableTestsCount,
    completedTests: completedTestsCount,
  };

  // Curated baseline for JavaScript (`subject-002`) preserves existing mock dashboard fidelity
  // while still forwarding active Learning Path & Subject query context and honest live test counts.
  if (adminSubjectId === 'subject-002') {
    const jsUpcoming = DASHBOARD_MOCK_DATA.upcomingTest
      ? {
          ...DASHBOARD_MOCK_DATA.upcomingTest,
          isScheduled: true,
          href: appendContextQuery(
            DASHBOARD_MOCK_DATA.upcomingTest.href,
            learningPathId,
            adminSubjectId,
          ),
        }
      : null;

    return {
      subjectName: meta.name,
      subjectCode: meta.shortCode,
      learningProgress: {
        ...DASHBOARD_MOCK_DATA.learningProgress,
        unitLabel: DASHBOARD_MOCK_DATA.learningProgress.unitLabel ?? 'Sections',
      },
      hasLearningProgress: true,
      practiceStats,
      hasPracticeTests: availableTestsCount > 0,
      streak,
      continueLearning: DASHBOARD_MOCK_DATA.continueLearning.map((item) => ({
        ...item,
        href: appendContextQuery(item.href, learningPathId, adminSubjectId),
      })),
      upcomingTest: jsUpcoming,
      recommendedTopics: DASHBOARD_MOCK_DATA.recommendedTopics.map((item) => ({
        ...item,
        href: appendContextQuery(item.href, learningPathId, adminSubjectId),
      })),
      contextQuery,
    };
  }

  // Dynamic Subject-scoped derivation using deduplicated Topic records.
  const subjectTopics = getRevisionTopicsForSubject(adminSubjectId, isMockData);
  let completedCount = 0;
  let inProgressCount = 0;
  let notStartedCount = 0;

  const topicStatuses = subjectTopics.map((topic) => {
    const saved = revisionProgressMap[topic.slug];
    const isCompleted = saved ? saved.revised : topic.defaultStatus === 'revised';
    const isInProgress =
      !isCompleted &&
      ((saved && saved.completedTabs.length > 1) ||
        topic.defaultStatus === 'in-progress');

    if (isCompleted) {
      completedCount += 1;
      return {topic, status: 'completed' as const, progressPercent: 100};
    }
    if (isInProgress) {
      inProgressCount += 1;
      const visitedRatio = saved
        ? Math.min(85, Math.max(25, Math.round((saved.completedTabs.length / 5) * 100)))
        : 45;
      return {topic, status: 'in-progress' as const, progressPercent: visitedRatio};
    }
    notStartedCount += 1;
    return {topic, status: 'not-started' as const, progressPercent: 0};
  });

  const totalTopics = subjectTopics.length;
  const overallPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const learningProgress: LearningProgressSummary = {
    overallPercent,
    completedCount,
    inProgressCount,
    notStartedCount,
    trackLabel: `${meta.name} (${totalTopics} Topics)`,
    unitLabel: 'Topics',
  };

  // Continue Learning: prioritize in-progress topics, then next not-started topics (max 3).
  const orderedIncomplete = [
    ...topicStatuses.filter((entry) => entry.status === 'in-progress'),
    ...topicStatuses.filter((entry) => entry.status === 'not-started'),
  ];

  const continueLearning: ContinueLearningModule[] = orderedIncomplete
    .slice(0, 3)
    .map((entry, idx) => ({
      id: `${adminSubjectId}-${entry.topic.slug}`,
      badgeText: meta.shortCode,
      badgeTone: TONE_CYCLE[idx % TONE_CYCLE.length],
      subjectTitle: entry.topic.title,
      moduleSubtitle: entry.topic.sectionName
        ? `${entry.topic.sectionName}`
        : meta.name,
      progressPercent: entry.progressPercent,
      estimatedMinutes: entry.topic.estimatedMinutes,
      href: appendContextQuery('/learn', learningPathId, adminSubjectId),
    }));

  // Upcoming Test: never fabricate a scheduled date; show "Available Now" for unscheduled tests.
  const nextAvailableTest =
    availableTestsList.find((test) => practiceRecords[test.id]?.status !== 'completed') ??
    null;

  const upcomingTest: UpcomingTestItem | null = nextAvailableTest
    ? {
        id: `avail-${nextAvailableTest.id}`,
        testId: nextAvailableTest.id,
        title: nextAvailableTest.title,
        scheduledDate: 'Available Now',
        isScheduled: false,
        durationMinutes: nextAvailableTest.durationMinutes,
        levelLabel: getDifficultyLabel(nextAvailableTest.difficulty ?? 'beginner'),
        questionCount: nextAvailableTest.questions.length,
        href: appendContextQuery(
          `/practice/${nextAvailableTest.id}?view=instructions`,
          learningPathId,
          adminSubjectId,
        ),
      }
    : null;

  // Deterministic Recommendations (no fabricated weak labels):
  // 1. In-progress topics -> 2. Weak topics (with real performance data) ->
  // 3. Upcoming learning topics -> 4. Interview Q&A if available.
  const recommendations: RecommendedTopicItem[] = [];
  const usedTitles = new Set<string>();

  const pushRecommendation = (item: RecommendedTopicItem) => {
    const key = item.title.trim().toLowerCase();
    if (usedTitles.has(key) || recommendations.length >= 3) return;
    usedTitles.add(key);
    recommendations.push(item);
  };

  for (const entry of topicStatuses) {
    if (entry.status !== 'in-progress') continue;
    pushRecommendation({
      id: `rec-ip-${entry.topic.slug}`,
      codeLabel: meta.shortCode,
      tone: 'brand',
      title: entry.topic.title,
      description: `Continue reviewing ${entry.topic.sectionName || meta.name}.`,
      sectionLabel: 'In Progress',
      targetType: 'revision',
      revisionTopicId: entry.topic.slug,
      href: appendContextQuery(`/revision/${entry.topic.slug}`, learningPathId, adminSubjectId),
      available: true,
    });
  }

  const weakAreas = buildWeakAreasForSubject({
    adminSubjectId,
    practiceRecords,
    weakPracticeState,
    isMockData,
  });
  for (const weak of weakAreas) {
    pushRecommendation({
      id: `rec-weak-${weak.slug}`,
      codeLabel: meta.shortCode,
      tone: 'accent',
      title: weak.title,
      description: `Recent score: ${weak.previousScorePercent}%. Practice to strengthen.`,
      sectionLabel: 'Needs Focus',
      targetType: 'revision',
      href: appendContextQuery('/revision', learningPathId, adminSubjectId),
      available: true,
    });
  }

  for (const entry of topicStatuses) {
    if (entry.status !== 'not-started') continue;
    pushRecommendation({
      id: `rec-next-${entry.topic.slug}`,
      codeLabel: meta.shortCode,
      tone: 'secondary',
      title: entry.topic.title,
      description: entry.topic.sectionName
        ? `Core topic in ${entry.topic.sectionName}.`
        : `Explore this ${meta.name} concept.`,
      sectionLabel: entry.topic.sectionName ? entry.topic.sectionName : meta.name,
      targetType: 'lesson',
      href: appendContextQuery('/learn', learningPathId, adminSubjectId),
      available: true,
    });
  }

  const interviewPool = getPublishedInterviewQuestionsForSubject(
    adminSubjectId,
    'interview-questions',
  );
  if (interviewPool.length > 0 && recommendations.length < 3) {
    pushRecommendation({
      id: `rec-interview-${adminSubjectId}`,
      codeLabel: 'Q&A',
      tone: 'brand',
      title: `${meta.name} Interview Q&A`,
      description: `Practice ${interviewPool.length} real interview questions.`,
      sectionLabel: 'Interview Prep',
      targetType: 'interview',
      href: appendContextQuery('/interview', learningPathId, adminSubjectId),
      available: true,
    });
  }

  return {
    subjectName: meta.name,
    subjectCode: meta.shortCode,
    learningProgress,
    hasLearningProgress: totalTopics > 0,
    practiceStats,
    hasPracticeTests: availableTestsCount > 0,
    streak,
    continueLearning,
    upcomingTest,
    recommendedTopics: recommendations,
    contextQuery,
  };
}
