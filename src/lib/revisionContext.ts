import {
  ADMIN_LESSON_SECTIONS_MOCK_DATA,
  ADMIN_LESSON_TOPICS_MOCK_DATA,
  ADMIN_LESSONS_MOCK_DATA,
} from '@/data/adminLessons';
import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import {REVISION_TOPICS_DETAILS} from '@/data/revisionTopicsContent';
import {WEAK_AREA_TOPICS} from '@/data/revisionWeakAreas';
import {
  getPublishedInterviewQuestionsForSubject,
  getSubjectShortCode,
} from '@/lib/interviewQuestionBank';
import {getPublishedQuestionPoolForSubject} from '@/lib/practiceQuestionBank';
import {resolveAnyPracticeTestById} from '@/lib/practiceStorage';
import type {InterviewSession} from '@/types/interview';
import type {StoredTestRecord} from '@/types/practice';
import type {
  ContinueRevisionItem,
  RevisionFlashcard,
  RevisionInterviewQA,
  RevisionKeyConcept,
  RevisionOverviewStats,
  RevisionTopicDetail,
  RevisionTopicIconKey,
  RevisionTopicItem,
  RevisionTopicStatus,
  TopicRevisionProgressRecord,
  WeakAreaItem,
  WeakAreaPracticeState,
  WeakAreaTopicDetail,
  WeakPracticeQuestion,
} from '@/types/revision';

/** Existing weak-topic scoring thresholds (aligned with PerformanceOverview). */
export const WEAK_TOPIC_THRESHOLD_PERCENT = 60;
export const CRITICAL_WEAK_THRESHOLD_PERCENT = 45;
export const STRONG_TOPIC_THRESHOLD_PERCENT = 70;

const ICON_CYCLE: RevisionTopicIconKey[] = [
  'code',
  'layers',
  'braces',
  'function',
  'async',
  'shield',
  'dom',
];

const TONE_CYCLE: Array<RevisionTopicItem['tone']> = [
  'brand',
  'info',
  'secondary',
  'accent',
  'warning',
];

const WEAK_TONE_CYCLE: Array<WeakAreaItem['tone']> = [
  'warning',
  'accent',
  'info',
  'secondary',
];

function slugifySegment(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getSubjectMeta(adminSubjectId: string): {
  id: string;
  name: string;
  shortCode: string;
  slug: string;
} {
  const match = ADMIN_SUBJECTS_MOCK_DATA.find((s) => s.id === adminSubjectId);
  const name = match?.name ?? (adminSubjectId === 'subject-002' ? 'JavaScript' : 'Subject');
  const shortCode = getSubjectShortCode(adminSubjectId, name);
  const slug = slugifySegment(match?.slug || name || adminSubjectId);
  return {id: adminSubjectId, name, shortCode, slug};
}

function stripMarkdownSnippet(text: string | undefined, maxLen = 180): string {
  if (!text) return '';
  const cleaned = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen).trimEnd()}…`;
}

function buildDynamicTopicDetail(params: {
  adminSubjectId: string;
  subjectName: string;
  subjectCode: string;
  subjectSlug: string;
  sectionName: string;
  topicName: string;
  order: number;
  summaryText: string;
  lessonNotes: string[];
  interviewQAs: RevisionInterviewQA[];
  slug: string;
}): RevisionTopicDetail {
  const {
    adminSubjectId,
    subjectName,
    subjectCode,
    sectionName,
    topicName,
    order,
    summaryText,
    lessonNotes,
    interviewQAs,
    slug,
  } = params;

  const conciseSummary =
    summaryText ||
    `Core ${topicName} concepts from ${sectionName} in ${subjectName}.`;

  const keyPoints: string[] = [
    ...lessonNotes.slice(0, 4).map((note) => stripMarkdownSnippet(note, 160)),
    ...interviewQAs.slice(0, Math.max(0, 4 - lessonNotes.length)).map((qa) => qa.question),
  ].filter(Boolean);

  if (keyPoints.length === 0) {
    keyPoints.push(
      `Understand the role of ${topicName} within ${sectionName}.`,
      `Review common trade-offs and interview talking points for ${topicName}.`,
    );
  }

  const keyConcepts: RevisionKeyConcept[] = [];
  if (interviewQAs.length > 0) {
    interviewQAs.slice(0, 4).forEach((qa, idx) => {
      keyConcepts.push({
        id: `${slug}-kc-${idx + 1}`,
        title: qa.question.length > 84 ? `${qa.question.slice(0, 81)}…` : qa.question,
        explanation: stripMarkdownSnippet(qa.answer, 260) || conciseSummary,
        interviewNote: `Focus on clear, structured reasoning tied to ${topicName}.`,
      });
    });
  } else {
    keyConcepts.push({
      id: `${slug}-kc-1`,
      title: topicName,
      explanation: conciseSummary,
      interviewNote: `Connect ${topicName} back to real ${subjectName} scenarios in interviews.`,
    });
  }

  const flashcards: RevisionFlashcard[] = interviewQAs
    .slice(0, 6)
    .map((qa, idx) => ({
      id: `${slug}-fc-${idx + 1}`,
      front: qa.question,
      back: stripMarkdownSnippet(qa.answer, 280) || conciseSummary,
      hint: `${subjectName} · ${sectionName}`,
    }));

  return {
    slug,
    legacyId: slug,
    order,
    adminSubjectId,
    sectionName,
    subjectName,
    subjectCode,
    title: topicName,
    subtitle: sectionName,
    defaultStatus: 'not-started',
    icon: ICON_CYCLE[(order - 1) % ICON_CYCLE.length],
    tone: TONE_CYCLE[(order - 1) % TONE_CYCLE.length],
    estimatedMinutes: Math.max(5, Math.min(18, 4 + interviewQAs.length * 2 + lessonNotes.length)),
    overview: conciseSummary,
    keyPoints,
    inShort: `${topicName} (${sectionName}) — review key concepts, interview Q&A, and quick recall flashcards for ${subjectName}.`,
    keyConcepts,
    examples: [],
    interviewQAs,
    flashcards,
    relatedTopicSlugs: [],
  };
}

/**
 * Returns deduplicated revision topics scoped strictly to the selected Subject.
 * - JavaScript (`subject-002`) preserves the 10 curated JS revision topics.
 * - All other Subjects derive revision topics from published Admin Lessons / Sections / Topics
 *   and pull descriptive Interview Q&A strictly from the Interview Question Bank (never Practice MCQs).
 */
export function getRevisionTopicsForSubject(
  adminSubjectId: string,
  isMockData: boolean = true,
): RevisionTopicDetail[] {
  if (!isMockData || !adminSubjectId) {
    return [];
  }

  if (adminSubjectId === 'subject-002') {
    return REVISION_TOPICS_DETAILS.map((topic) => ({
      ...topic,
      adminSubjectId: 'subject-002',
    }));
  }

  const meta = getSubjectMeta(adminSubjectId);
  const subjectSections = ADMIN_LESSON_SECTIONS_MOCK_DATA.filter(
    (s) => s.subjectId === adminSubjectId,
  );
  const sectionMap = new Map(subjectSections.map((s) => [s.id, s]));
  const publishedLessons = ADMIN_LESSONS_MOCK_DATA.filter(
    (l) => l.subjectId === adminSubjectId && l.status === 'published',
  );

  // Pull descriptive interview questions strictly from Interview Question Bank.
  const interviewPool = getPublishedInterviewQuestionsForSubject(
    adminSubjectId,
    'interview-questions',
  );

  // Deduplicate topics by normalized topic title across Learning Paths (reusable Subject rule).
  const seenNames = new Set<string>();
  const topicEntries: Array<{
    sectionName: string;
    topicName: string;
    summaryText: string;
    lessonNotes: string[];
  }> = [];

  for (const section of subjectSections) {
    const sectionTopics = ADMIN_LESSON_TOPICS_MOCK_DATA.filter(
      (t) => t.sectionId === section.id,
    );
    if (sectionTopics.length > 0) {
      for (const topic of sectionTopics) {
        const norm = topic.name.trim().toLowerCase();
        if (seenNames.has(norm)) continue;
        seenNames.add(norm);

        const matchingLessons = publishedLessons.filter(
          (l) => l.topicId === topic.id,
        );
        const summaryText =
          matchingLessons
            .map((l) => l.description || stripMarkdownSnippet(l.articleContent, 200))
            .find(Boolean) ?? '';
        const lessonNotes = matchingLessons
          .map((l) => l.notes || l.description || '')
          .filter(Boolean);

        topicEntries.push({
          sectionName: section.name,
          topicName: topic.name,
          summaryText,
          lessonNotes,
        });
      }
    } else {
      const norm = section.name.trim().toLowerCase();
      if (seenNames.has(norm)) continue;
      seenNames.add(norm);
      const matchingLessons = publishedLessons.filter(
        (l) => l.sectionId === section.id,
      );
      topicEntries.push({
        sectionName: meta.name,
        topicName: section.name,
        summaryText:
          matchingLessons
            .map((l) => l.description || stripMarkdownSnippet(l.articleContent, 200))
            .find(Boolean) ?? '',
        lessonNotes: matchingLessons
          .map((l) => l.notes || l.description || '')
          .filter(Boolean),
      });
    }
  }

  // Fallback if lessons exist without sections in mock data.
  if (topicEntries.length === 0 && publishedLessons.length > 0) {
    for (const lesson of publishedLessons) {
      const norm = lesson.title.trim().toLowerCase();
      if (seenNames.has(norm)) continue;
      seenNames.add(norm);
      const sectionName = sectionMap.get(lesson.sectionId)?.name ?? meta.name;
      topicEntries.push({
        sectionName,
        topicName: lesson.title,
        summaryText:
          lesson.description || stripMarkdownSnippet(lesson.articleContent, 200),
        lessonNotes: lesson.notes ? [lesson.notes] : [],
      });
    }
  }

  if (topicEntries.length === 0) {
    return [];
  }

  const built = topicEntries.map((entry, idx) => {
    const slug = `${meta.slug}-${slugifySegment(entry.topicName) || `topic-${idx + 1}`}`;
    const topicNorm = entry.topicName.trim().toLowerCase();
    const sectionNorm = entry.sectionName.trim().toLowerCase();

    const matchedInterviewQAs: RevisionInterviewQA[] = interviewPool
      .filter((q) => {
        const qTopic = (q.topicLabel || '').trim().toLowerCase();
        const qSection = (q.sectionName || '').trim().toLowerCase();
        return (
          qTopic === topicNorm ||
          qSection === sectionNorm ||
          qTopic.includes(topicNorm) ||
          topicNorm.includes(qTopic)
        );
      })
      .slice(0, 6)
      .map((q) => ({
        id: q.id,
        question: q.question,
        answer:
          q.modelAnswer.simpleAnswer ||
          q.modelAnswer.detailedExplanation ||
          'Review the core concept and explain it with a practical example.',
        codeExample: q.modelAnswer.codeExample,
        difficultyLabel:
          q.difficulty === 'beginner' ? 'Beginner' : 'Intermediate',
      }));

    return buildDynamicTopicDetail({
      adminSubjectId,
      subjectName: meta.name,
      subjectCode: meta.shortCode,
      subjectSlug: meta.slug,
      sectionName: entry.sectionName,
      topicName: entry.topicName,
      order: idx + 1,
      summaryText: entry.summaryText,
      lessonNotes: entry.lessonNotes,
      interviewQAs: matchedInterviewQAs,
      slug,
    });
  });

  // Wire related topic slugs to neighboring topics within the SAME Subject only.
  return built.map((topic, idx) => {
    const related: string[] = [];
    if (idx > 0) related.push(built[idx - 1].slug);
    if (idx < built.length - 1) related.push(built[idx + 1].slug);
    if (idx + 2 < built.length) related.push(built[idx + 2].slug);
    return {
      ...topic,
      relatedTopicSlugs: related,
    };
  });
}

/**
 * Resolves either a curated JS revision topic or a dynamically derived Subject revision topic.
 */
export function getRevisionTopicBySlugUniversal(
  idOrSlug: string,
  adminSubjectId?: string,
  isMockData: boolean = true,
): RevisionTopicDetail | null {
  if (!isMockData || !idOrSlug) return null;
  const normalized = idOrSlug.trim().toLowerCase();

  // 1. Check active subject first when provided.
  if (adminSubjectId) {
    const subjectTopics = getRevisionTopicsForSubject(adminSubjectId, isMockData);
    const match = subjectTopics.find(
      (t) =>
        t.slug.toLowerCase() === normalized ||
        t.legacyId.toLowerCase() === normalized,
    );
    if (match) return match;
  }

  // 2. Check curated JS topics.
  const jsMatch = REVISION_TOPICS_DETAILS.find(
    (t) =>
      t.slug.toLowerCase() === normalized ||
      t.legacyId.toLowerCase() === normalized,
  );
  if (jsMatch) {
    return {...jsMatch, adminSubjectId: 'subject-002'};
  }

  // 3. Search across all subjects in Admin Subject Master so deep links always resolve.
  for (const subject of ADMIN_SUBJECTS_MOCK_DATA) {
    if (subject.id === 'subject-002' || subject.id === adminSubjectId) continue;
    const topics = getRevisionTopicsForSubject(subject.id, isMockData);
    const match = topics.find(
      (t) =>
        t.slug.toLowerCase() === normalized ||
        t.legacyId.toLowerCase() === normalized,
    );
    if (match) return match;
  }

  return null;
}

function normalizeTopicKey(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function computeWeakPracticeTopicScore(
  topic: WeakAreaTopicDetail,
  weakPracticeState: WeakAreaPracticeState,
): number | null {
  if (topic.questions.length === 0) return null;
  const answered = topic.questions
    .map((q) => weakPracticeState.answers[q.id])
    .filter(Boolean);
  if (answered.length === 0) return null;
  const correct = answered.filter((a) => a.isCorrect).length;
  return Math.round((correct / answered.length) * 100);
}

function adaptPracticePoolMcqToWeakQuestion(params: {
  adminSubjectId: string;
  weakTopicSlug: string;
  weakTopicTitle: string;
}): WeakPracticeQuestion[] {
  const {adminSubjectId, weakTopicSlug, weakTopicTitle} = params;
  const pool = getPublishedQuestionPoolForSubject(adminSubjectId, []);
  const normTopic = normalizeTopicKey(weakTopicTitle);

  const mcqs = pool
    .filter((q) => q.type === 'mcq' && Array.isArray(q.options) && q.options.length >= 2)
    .filter((q) => {
      const qTopic = normalizeTopicKey(q.topic || '');
      const qSection = normalizeTopicKey(q.sectionName || '');
      return (
        !normTopic ||
        qTopic === normTopic ||
        qSection === normTopic ||
        qTopic.includes(normTopic) ||
        normTopic.includes(qTopic)
      );
    })
    .slice(0, 10);

  return mcqs.map((q) => {
    const correctVal = q.correctOptionId ?? '';
    return {
      id: `wa-dyn-${q.id}`,
      weakTopicSlug,
      weakTopicTitle,
      question: q.prompt,
      codeSnippet: q.codeSnippet,
      options: (q.options ?? []).map((opt, idx) => ({
        id: opt.id || String.fromCharCode(97 + idx),
        label: String.fromCharCode(65 + idx),
        text: opt.text,
      })),
      correctOptionId:
        (q.options ?? []).find(
          (opt) => opt.id === correctVal || opt.text === correctVal,
        )?.id ??
        q.options?.[0]?.id ??
        'a',
      explanation: q.explanation,
    };
  });
}

/**
 * Computes weak areas strictly for the active Subject from real performance records.
 * - Never classifies unattempted topics as weak.
 * - For JavaScript (`subject-002`) in mock mode, preserves the curated weak-area baseline
 *   and blends live Weak Area Practice answers once attempted.
 * - For all other Subjects, surfaces weak topics ONLY from completed Practice Tests /
 *   low-confidence Interview assessments matching that Subject.
 */
export function buildWeakAreasForSubject(params: {
  adminSubjectId: string;
  practiceRecords?: Record<string, StoredTestRecord>;
  weakPracticeState?: WeakAreaPracticeState;
  interviewSessions?: Record<string, InterviewSession>;
  isMockData?: boolean;
}): WeakAreaTopicDetail[] {
  const {
    adminSubjectId,
    practiceRecords = {},
    weakPracticeState,
    interviewSessions = {},
    isMockData = true,
  } = params;

  if (!isMockData || !adminSubjectId) {
    return [];
  }

  // 1. JavaScript preserves curated weak-area mock baseline merged with live targeted practice scores.
  if (adminSubjectId === 'subject-002') {
    const updated = WEAK_AREA_TOPICS.map((topic) => {
      const liveScore = weakPracticeState
        ? computeWeakPracticeTopicScore(topic, weakPracticeState)
        : null;
      const effectiveScore = liveScore ?? topic.previousScorePercent;
      const severity: 'critical' | 'moderate' =
        effectiveScore < CRITICAL_WEAK_THRESHOLD_PERCENT ? 'critical' : 'moderate';
      return {
        ...topic,
        adminSubjectId: 'subject-002',
        isAssessed: true,
        previousScorePercent: effectiveScore,
        severity,
      };
    });

    // Exclude topics the learner has actively improved to Strong (>= 70%) via targeted practice.
    return updated.filter(
      (topic) => topic.previousScorePercent < STRONG_TOPIC_THRESHOLD_PERCENT,
    );
  }

  // 2. All other Subjects: derive strictly from actual completed Practice Tests / Interview assessments.
  const topicAgg = new Map<
    string,
    {title: string; correct: number; total: number; sectionName?: string}
  >();

  for (const [testId, record] of Object.entries(practiceRecords)) {
    if (record.status !== 'completed' || !record.latestResult) continue;
    const def = resolveAnyPracticeTestById(testId);
    if (!def || def.adminSubjectId !== adminSubjectId) continue;

    for (const tp of record.latestResult.topicPerformance) {
      const key = normalizeTopicKey(tp.topic);
      if (!key) continue;
      const prev = topicAgg.get(key) ?? {
        title: tp.topic,
        correct: 0,
        total: 0,
        sectionName: def.sectionName,
      };
      prev.correct += tp.correctCount;
      prev.total += tp.totalCount;
      topicAgg.set(key, prev);
    }
  }

  // Also include completed Interview sessions for this Subject where user marked Need Practice / Not Confident.
  for (const session of Object.values(interviewSessions)) {
    if (
      session.status !== 'completed' ||
      session.config.adminSubjectId !== adminSubjectId
    ) {
      continue;
    }
    const lowConfidenceCount = Object.values(session.assessments).filter(
      (a) => a.confidence === 'need-revision',
    ).length;
    const assessedCount = Object.values(session.assessments).filter(
      (a) => a.confidence !== null,
    ).length;
    if (assessedCount > 0 && lowConfidenceCount > 0) {
      const topicTitle =
        session.config.selectedTopicLabels[0] ||
        `${getSubjectMeta(adminSubjectId).name} Interview`;
      const key = normalizeTopicKey(topicTitle);
      if (!topicAgg.has(key)) {
        const score = Math.round(
          ((assessedCount - lowConfidenceCount) / assessedCount) * 100,
        );
        topicAgg.set(key, {
          title: topicTitle,
          correct: assessedCount - lowConfidenceCount,
          total: assessedCount,
        });
        if (score >= WEAK_TOPIC_THRESHOLD_PERCENT) {
          topicAgg.delete(key);
        }
      }
    }
  }

  const subjectTopics = getRevisionTopicsForSubject(adminSubjectId, isMockData);
  const meta = getSubjectMeta(adminSubjectId);
  const results: WeakAreaTopicDetail[] = [];
  let idx = 0;

  for (const [normKey, agg] of topicAgg.entries()) {
    if (agg.total === 0) continue;
    const pct = Math.round((agg.correct / agg.total) * 100);
    if (pct >= WEAK_TOPIC_THRESHOLD_PERCENT) continue;

    const linkedTopic = subjectTopics.find(
      (t) =>
        normalizeTopicKey(t.title) === normKey ||
        normalizeTopicKey(t.title).includes(normKey) ||
        normKey.includes(normalizeTopicKey(t.title)),
    );

    const weakSlug = `${meta.slug}-${slugifySegment(agg.title) || `weak-${idx + 1}`}`;
    const mcqs = adaptPracticePoolMcqToWeakQuestion({
      adminSubjectId,
      weakTopicSlug: weakSlug,
      weakTopicTitle: agg.title,
    });

    results.push({
      slug: weakSlug,
      legacyId: weakSlug,
      adminSubjectId,
      isAssessed: true,
      badgeText: meta.shortCode,
      title: agg.title,
      subtitle: agg.sectionName
        ? `${agg.sectionName} · ${pct}% accuracy`
        : `${meta.name} · ${pct}% accuracy`,
      previousScorePercent: pct,
      severity: pct < CRITICAL_WEAK_THRESHOLD_PERCENT ? 'critical' : 'moderate',
      tone: WEAK_TONE_CYCLE[idx % WEAK_TONE_CYCLE.length],
      linkedRevisionTopicSlug: linkedTopic?.slug ?? subjectTopics[0]?.slug ?? '',
      estimatedMinutes: Math.max(6, Math.min(15, mcqs.length * 2 || 8)),
      questions: mcqs,
    });
    idx += 1;
  }

  return results.sort((a, b) => a.previousScorePercent - b.previousScorePercent);
}

export interface RevisionContextViewData {
  allTopicDetails: RevisionTopicDetail[];
  allWeakAreaDetails: WeakAreaTopicDetail[];
  topics: RevisionTopicItem[];
  weakAreas: WeakAreaItem[];
  stats: RevisionOverviewStats;
  continueRevision: ContinueRevisionItem | null;
  subjectName: string;
  subjectCode: string;
}

/**
 * Derives complete context-scoped Quick Revision overview data for the active Subject.
 * Never mixes topics, stats, weak areas, or Continue Revision across unrelated Subjects.
 */
export function buildRevisionContextViewData(params: {
  adminSubjectId: string;
  savedProgressMap?: Record<string, TopicRevisionProgressRecord>;
  practiceRecords?: Record<string, StoredTestRecord>;
  weakPracticeState?: WeakAreaPracticeState;
  interviewSessions?: Record<string, InterviewSession>;
  lastActiveTopicSlug?: string;
  isMockData?: boolean;
}): RevisionContextViewData {
  const {
    adminSubjectId,
    savedProgressMap = {},
    practiceRecords = {},
    weakPracticeState,
    interviewSessions = {},
    lastActiveTopicSlug = '',
    isMockData = true,
  } = params;

  const meta = getSubjectMeta(adminSubjectId);
  if (!isMockData || !adminSubjectId) {
    return {
      allTopicDetails: [],
      allWeakAreaDetails: [],
      topics: [],
      weakAreas: [],
      stats: {
        totalTopics: 0,
        revisedCount: 0,
        needFocusCount: 0,
        progressPercent: 0,
      },
      continueRevision: null,
      subjectName: meta.name,
      subjectCode: meta.shortCode,
    };
  }

  const allTopicDetails = getRevisionTopicsForSubject(adminSubjectId, isMockData);
  const allWeakAreaDetails = buildWeakAreasForSubject({
    adminSubjectId,
    practiceRecords,
    weakPracticeState,
    interviewSessions,
    isMockData,
  });

  const weakLinkedSlugs = new Set(
    allWeakAreaDetails
      .map((w) => w.linkedRevisionTopicSlug)
      .filter(Boolean),
  );
  const weakTitleKeys = new Set(
    allWeakAreaDetails.map((w) => normalizeTopicKey(w.title)),
  );

  const topics: RevisionTopicItem[] = allTopicDetails.map((detail) => {
    const saved = savedProgressMap[detail.slug];
    const isRevised = saved ? saved.revised : detail.defaultStatus === 'revised';
    const isWeak =
      weakLinkedSlugs.has(detail.slug) ||
      weakTitleKeys.has(normalizeTopicKey(detail.title)) ||
      (detail.linkedWeakAreaSlug
        ? allWeakAreaDetails.some((w) => w.slug === detail.linkedWeakAreaSlug)
        : false);

    let status: RevisionTopicStatus = 'not-started';
    if (isRevised) {
      status = 'revised';
    } else if (isWeak) {
      status = 'need-focus';
    } else if (
      (saved && saved.completedTabs.length > 1) ||
      detail.defaultStatus === 'in-progress'
    ) {
      status = 'in-progress';
    }

    return {
      id: detail.legacyId,
      slug: detail.slug,
      adminSubjectId,
      sectionName: detail.sectionName,
      title: detail.title,
      status,
      icon: detail.icon,
      tone: detail.tone,
      summaryNote: detail.subtitle,
    };
  });

  const weakAreas: WeakAreaItem[] = allWeakAreaDetails.map((w) => ({
    id: w.legacyId,
    slug: w.slug,
    adminSubjectId,
    badgeText: w.badgeText,
    title: w.title,
    subtitle: w.subtitle,
    scorePercent: w.isAssessed === false ? null : w.previousScorePercent,
    isAssessed: w.isAssessed ?? true,
    severity: w.severity,
    tone: w.tone,
  }));

  const totalTopics = topics.length;
  const revisedCount = topics.filter((t) => t.status === 'revised').length;
  const needFocusCount = weakAreas.length;
  const progressPercent =
    totalTopics > 0 ? Math.round((revisedCount / totalTopics) * 100) : 0;

  // Continue Revision strictly for the active Subject (never points to another Subject).
  let continueRevision: ContinueRevisionItem | null = null;
  if (totalTopics > 0 && revisedCount < totalTopics) {
    const preferred =
      topics.find((t) => t.slug === lastActiveTopicSlug && t.status !== 'revised') ??
      topics.find((t) => t.status === 'in-progress') ??
      topics.find((t) => t.status === 'need-focus') ??
      topics.find((t) => t.status === 'not-started') ??
      null;

    if (preferred) {
      const nextHintTopic = topics.find(
        (t) => t.slug !== preferred.slug && t.status !== 'revised',
      );
      continueRevision = {
        id: `continue-${adminSubjectId}-${preferred.slug ?? preferred.id}`,
        topicSlug: preferred.slug,
        adminSubjectId,
        badgeText: meta.shortCode,
        title: `${preferred.title} – Quick Revision`,
        subtitle: nextHintTopic
          ? `${meta.name} · Next: ${nextHintTopic.title}`
          : `${meta.name} · ${preferred.summaryNote}`,
        completedTopics: revisedCount,
        totalTopics,
        progressPercent,
      };
    }
  }

  return {
    allTopicDetails,
    allWeakAreaDetails,
    topics,
    weakAreas,
    stats: {
      totalTopics,
      revisedCount,
      needFocusCount,
      progressPercent,
    },
    continueRevision,
    subjectName: meta.name,
    subjectCode: meta.shortCode,
  };
}
