import {
  ADMIN_LESSON_SECTIONS_MOCK_DATA,
  ADMIN_LESSON_TOPICS_MOCK_DATA,
  ADMIN_LESSONS_MOCK_DATA,
} from '@/data/adminLessons';
import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import {PRACTICE_TEST_DEFINITIONS} from '@/data/practiceTestsCatalog';
import {PROGRESS_MOCK_DATA} from '@/data/progress';
import {resolveAnyPracticeTestById} from '@/lib/practiceStorage';
import {getRevisionTopicsForSubject} from '@/lib/revisionContext';
import type {StoredTestRecord} from '@/types/practice';
import type {
  AchievementItem,
  NextLearningGoal,
  OverallProgressBreakdown,
  PerformanceTrendPoint,
  PerformanceTrendSeries,
  ProgressKpiCardItem,
  RecentTestPerformanceItem,
  TopicIconKey,
  TopicPerformanceItem,
} from '@/types/progress';
import type {TopicRevisionProgressRecord} from '@/types/revision';

const TOPIC_ICON_CYCLE: TopicIconKey[] = [
  'code',
  'layers',
  'braces',
  'function',
  'async',
  'dom',
  'shield',
];

const TOPIC_TONE_CYCLE: Array<TopicPerformanceItem['tone']> = [
  'brand',
  'info',
  'secondary',
  'accent',
  'warning',
];

function getSubjectName(adminSubjectId: string): string {
  return (
    ADMIN_SUBJECTS_MOCK_DATA.find((s) => s.id === adminSubjectId)?.name ??
    (adminSubjectId === 'subject-002' ? 'JavaScript' : 'Subject')
  );
}

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function buildContextQuery(pathId: string, adminSubjectId: string): string {
  const params = new URLSearchParams();
  if (pathId) params.set('path', pathId);
  if (adminSubjectId) params.set('subject', adminSubjectId);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

function getDeduplicatedTopicCountForSubject(adminSubjectId: string): {
  totalTopics: number;
  topicSlugs: string[];
} {
  if (adminSubjectId === 'subject-002') {
    const jsTopics = getRevisionTopicsForSubject('subject-002', true);
    return {
      totalTopics: jsTopics.length,
      topicSlugs: jsTopics.map((t) => t.slug),
    };
  }

  const seen = new Set<string>();
  const sections = ADMIN_LESSON_SECTIONS_MOCK_DATA.filter(
    (s) => s.subjectId === adminSubjectId,
  );

  for (const section of sections) {
    const sectionTopics = ADMIN_LESSON_TOPICS_MOCK_DATA.filter(
      (t) => t.sectionId === section.id,
    );
    if (sectionTopics.length > 0) {
      for (const topic of sectionTopics) {
        const key = normalizeKey(topic.name);
        if (key) seen.add(key);
      }
    } else {
      const key = normalizeKey(section.name);
      if (key) seen.add(key);
    }
  }

  if (seen.size === 0) {
    const lessons = ADMIN_LESSONS_MOCK_DATA.filter(
      (l) => l.subjectId === adminSubjectId && l.status === 'published',
    );
    for (const lesson of lessons) {
      const key = normalizeKey(lesson.title);
      if (key) seen.add(key);
    }
  }

  const revisionTopics = getRevisionTopicsForSubject(adminSubjectId, true);
  return {
    totalTopics: Math.max(seen.size, revisionTopics.length),
    topicSlugs: revisionTopics.map((t) => t.slug),
  };
}

export interface ProgressContextViewData {
  subjectName: string;
  kpiCards: ProgressKpiCardItem[];
  overallBreakdown: OverallProgressBreakdown;
  trendSeries: PerformanceTrendSeries[];
  topicPerformance: TopicPerformanceItem[];
  recentTests: RecentTestPerformanceItem[];
  achievements: AchievementItem[];
  nextGoal: NextLearningGoal | null;
}

/**
 * Derives context-scoped Progress & Performance metrics for the selected Learning Path & Subject.
 * - JavaScript (`subject-002`) preserves the approved curated mock dashboard baseline (`10 Topics`,
 *   `8 Completed`, `24 Practice Tests`, `18 Completed`, `120 Questions Practiced`, `90 Correct`,
 *   `75% Overall Score`, `70% Learning Progress`, trend series, topic breakdown, recent tests).
 * - All other Subjects compute metrics strictly from real mapped Topics, Practice Test catalog
 *   definitions, and completed Practice Test records matching `adminSubjectId` (never fabricating
 *   or leaking JavaScript records).
 * - Achievements remain global across Subject switches.
 */
export function buildProgressContextViewData(params: {
  learningPathId: string;
  adminSubjectId: string;
  practiceRecords?: Record<string, StoredTestRecord>;
  revisionProgressMap?: Record<string, TopicRevisionProgressRecord>;
  isMockData?: boolean;
}): ProgressContextViewData {
  const {
    learningPathId,
    adminSubjectId,
    practiceRecords = {},
    revisionProgressMap = {},
    isMockData = true,
  } = params;

  const subjectName = getSubjectName(adminSubjectId);
  const contextQuery = buildContextQuery(learningPathId, adminSubjectId);

  if (!isMockData || !adminSubjectId) {
    return {
      subjectName,
      kpiCards: [
        {id: 'topics', value: '0', label: 'Topics', subLabel: '0 Completed', tone: 'brand'},
        {id: 'tests', value: '0', label: 'Practice Tests', subLabel: '0 Completed', tone: 'success'},
        {id: 'questions', value: '0', label: 'Questions Practiced', subLabel: '0 Correct', tone: 'info'},
        {id: 'score', value: '0%', label: 'Overall Score', progressBarValue: 0, tone: 'warning'},
        {id: 'learning', value: '0%', label: 'Learning Progress', progressBarValue: 0, tone: 'secondary'},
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
  }

  // 1. Preserve curated JavaScript dashboard baseline (consistent with approved screenshot).
  if (adminSubjectId === 'subject-002') {
    const baseGoal = PROGRESS_MOCK_DATA.nextGoal;
    return {
      subjectName,
      kpiCards: PROGRESS_MOCK_DATA.kpiCards,
      overallBreakdown: PROGRESS_MOCK_DATA.overallBreakdown,
      trendSeries: PROGRESS_MOCK_DATA.trendSeries,
      topicPerformance: PROGRESS_MOCK_DATA.topicPerformance,
      recentTests: PROGRESS_MOCK_DATA.recentTests,
      achievements: PROGRESS_MOCK_DATA.achievements,
      nextGoal: baseGoal
        ? {
            ...baseGoal,
            ctaHref: `/learn${contextQuery}`,
          }
        : null,
    };
  }

  // 2. Dynamic Subject derivation from real mapped catalog + completed Practice Test records.
  const {totalTopics, topicSlugs} =
    getDeduplicatedTopicCountForSubject(adminSubjectId);
  const topicsCompleted = topicSlugs.filter(
    (slug) => revisionProgressMap[slug]?.revised,
  ).length;
  const learningProgressPercent =
    totalTopics > 0 ? Math.round((topicsCompleted / totalTopics) * 100) : 0;

  // Deduplicated available tests strictly for this Subject.
  const availableTests = PRACTICE_TEST_DEFINITIONS.filter(
    (t) => t.adminSubjectId === adminSubjectId && !t.isCustom,
  );
  const totalTests = availableTests.length;

  // Completed practice test records strictly for this Subject.
  const completedEntries: Array<{
    testId: string;
    title: string;
    submittedAt: string;
    percentage: number;
    correctCount: number;
    answeredCount: number;
    topicPerformance: Array<{topic: string; correctCount: number; totalCount: number}>;
  }> = [];

  for (const [testId, record] of Object.entries(practiceRecords)) {
    if (record.status !== 'completed' || !record.latestResult) continue;
    const def = resolveAnyPracticeTestById(testId);
    if (!def || def.adminSubjectId !== adminSubjectId) continue;

    const r = record.latestResult;
    const answeredCount = r.correctCount + r.incorrectCount;
    completedEntries.push({
      testId,
      title: def.title,
      submittedAt: r.submittedAt,
      percentage: r.percentage,
      correctCount: r.correctCount,
      answeredCount,
      topicPerformance: r.topicPerformance,
    });
  }

  // Sort most recent first.
  completedEntries.sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  );

  const testsCompleted = completedEntries.length;
  const questionsPracticed = completedEntries.reduce(
    (sum, item) => sum + item.answeredCount,
    0,
  );
  const correctAnswers = completedEntries.reduce(
    (sum, item) => sum + item.correctCount,
    0,
  );
  const overallScorePercent =
    testsCompleted > 0
      ? Math.round(
          completedEntries.reduce((sum, item) => sum + item.percentage, 0) /
            testsCompleted,
        )
      : 0;

  // Topic-wise Performance strictly from completed test question results (never fabricated).
  const topicAgg = new Map<string, {title: string; correct: number; total: number}>();
  for (const entry of completedEntries) {
    for (const tp of entry.topicPerformance) {
      const key = normalizeKey(tp.topic);
      if (!key) continue;
      const prev = topicAgg.get(key) ?? {
        title: tp.topic,
        correct: 0,
        total: 0,
      };
      prev.correct += tp.correctCount;
      prev.total += tp.totalCount;
      topicAgg.set(key, prev);
    }
  }

  const topicPerformance: TopicPerformanceItem[] = Array.from(topicAgg.values())
    .filter((t) => t.total > 0)
    .map((t, idx) => ({
      id: `tp-${adminSubjectId}-${normalizeKey(t.title).replace(/\s+/g, '-')}`,
      title: t.title,
      scorePercent: Math.round((t.correct / t.total) * 100),
      icon: TOPIC_ICON_CYCLE[idx % TOPIC_ICON_CYCLE.length],
      tone: TOPIC_TONE_CYCLE[idx % TOPIC_TONE_CYCLE.length],
    }))
    .sort((a, b) => b.scorePercent - a.scorePercent);

  const recentTests: RecentTestPerformanceItem[] = completedEntries.map(
    (entry) => ({
      id: entry.testId,
      title: entry.title,
      dateLabel: formatShortDate(entry.submittedAt),
      scorePercent: entry.percentage,
      passed: entry.percentage >= 60,
    }),
  );

  // Performance Trend strictly from actual completed attempt dates (empty when no attempts).
  let trendSeries: PerformanceTrendSeries[] = [];
  if (completedEntries.length > 0) {
    const chrono = [...completedEntries].reverse();
    const points: PerformanceTrendPoint[] = chrono.map((entry, idx) => ({
      label: formatShortDate(entry.submittedAt).slice(0, 6) || `Test ${idx + 1}`,
      score: entry.percentage,
      testsCount: 1,
    }));
    trendSeries = [
      {id: '5-weeks', label: 'Last 5 Weeks', points},
      {id: '3-months', label: 'Last 3 Months', points},
      {id: 'all-time', label: 'All Time', points},
    ];
  }

  const remainingTopics = Math.max(0, totalTopics - topicsCompleted);
  const nextGoal: NextLearningGoal | null =
    totalTopics === 0
      ? null
      : remainingTopics === 0
        ? {
            title: `All ${totalTopics} ${subjectName} topics completed`,
            completedCount: topicsCompleted,
            totalCount: totalTopics,
            progressPercent: 100,
            ctaLabel: 'Review Subject',
            ctaHref: `/learn${contextQuery}`,
          }
        : {
            title: `Complete remaining ${remainingTopics} ${remainingTopics === 1 ? 'topic' : 'topics'}`,
            completedCount: topicsCompleted,
            totalCount: totalTopics,
            progressPercent: learningProgressPercent,
            ctaLabel: 'Continue Learning',
            ctaHref: `/learn${contextQuery}`,
          };

  const kpiCards: ProgressKpiCardItem[] = [
    {
      id: 'topics',
      value: `${totalTopics}`,
      label: 'Topics',
      subLabel: `${topicsCompleted} Completed`,
      tone: 'brand',
    },
    {
      id: 'tests',
      value: `${totalTests}`,
      label: 'Practice Tests',
      subLabel: `${testsCompleted} Completed`,
      tone: 'success',
    },
    {
      id: 'questions',
      value: `${questionsPracticed}`,
      label: 'Questions Practiced',
      subLabel: `${correctAnswers} Correct`,
      tone: 'info',
    },
    {
      id: 'score',
      value: `${overallScorePercent}%`,
      label: 'Overall Score',
      progressBarValue: overallScorePercent,
      tone: 'warning',
    },
    {
      id: 'learning',
      value: `${learningProgressPercent}%`,
      label: 'Learning Progress',
      progressBarValue: learningProgressPercent,
      tone: 'secondary',
    },
  ];

  const overallBreakdown: OverallProgressBreakdown = {
    overallPercent: learningProgressPercent,
    topicsCompleted,
    totalTopics,
    testsCompleted,
    totalTests,
    questionsPracticed,
    overallScorePercent,
  };

  return {
    subjectName,
    kpiCards,
    overallBreakdown,
    trendSeries,
    topicPerformance,
    recentTests,
    // Keep global achievements visible across Subject switches (Section 27).
    achievements: PROGRESS_MOCK_DATA.achievements,
    nextGoal,
  };
}
