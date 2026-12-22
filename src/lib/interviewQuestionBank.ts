import {
  ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA,
  resolveInterviewQuestions,
} from '@/data/adminInterviewQuestions';
import {
  ADMIN_LESSON_SECTIONS_MOCK_DATA,
  ADMIN_LESSON_TOPICS_MOCK_DATA,
} from '@/data/adminLessons';
import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import {
  INTERVIEW_QUESTIONS_BANK,
  getInterviewQuestionById as getCuratedQuestionById,
} from '@/data/interviewQuestionsBank';
import type {ResolvedInterviewQuestion} from '@/types/adminInterviewQuestions';
import type {
  InterviewDifficultyId,
  InterviewProgressSummary,
  InterviewQuestion,
  InterviewQuestionPreview,
  InterviewSession,
  InterviewSetupTopicItem,
  PreparationAreaId,
  SessionConfiguration,
} from '@/types/interview';

const SUBJECT_BY_ID = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject]),
);

let cachedPublishedAdminInterviewQuestions: ResolvedInterviewQuestion[] | null =
  null;

function getPublishedAdminInterviewQuestions(): ResolvedInterviewQuestion[] {
  if (!cachedPublishedAdminInterviewQuestions) {
    const published = ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA.filter(
      (q) =>
        q.status === 'published' && q.includeInInterviewPreparation !== false,
    );
    cachedPublishedAdminInterviewQuestions = resolveInterviewQuestions(published);
  }
  return cachedPublishedAdminInterviewQuestions;
}

export function slugifyInterviewTopic(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getSubjectShortCode(
  adminSubjectId: string,
  subjectName?: string,
): string {
  switch (adminSubjectId) {
    case 'subject-002':
      return 'JS';
    case 'subject-006':
      return 'HT';
    case 'subject-007':
      return 'CS';
    case 'subject-008':
      return 'TS';
    case 'subject-009':
      return 'RE';
    case 'subject-010':
      return 'NG';
    case 'subject-011':
      return 'NJ';
    case 'subject-012':
      return 'SQL';
    case 'subject-013':
      return 'DB';
    case 'subject-003':
      return 'DS';
    case 'subject-018':
      return 'PY';
    case 'subject-019':
      return 'JV';
    default:
      return (subjectName ?? 'IT').slice(0, 2).toUpperCase();
  }
}

export function adaptAdminInterviewQuestion(
  q: ResolvedInterviewQuestion,
): InterviewQuestion {
  const topicLabel = q.topicName ?? q.sectionName ?? `${q.subjectName} Core`;
  const topicId = slugifyInterviewTopic(topicLabel) || 'core-concepts';
  const rawAnswer = (q.answer ?? '').trim();
  const sentences = rawAnswer
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const simpleAnswer =
    sentences[0] ??
    rawAnswer ??
    `Key concept explanation for ${topicLabel} in ${q.subjectName}.`;
  const detailedExplanation =
    rawAnswer ||
    `Focus on core fundamentals, trade-offs, and practical real-world examples when answering ${topicLabel} interview questions.`;

  const keyPoints =
    q.tags && q.tags.length > 0
      ? q.tags.slice(0, 4).map((tag) => `Connect your answer to ${tag}`)
      : [
          `Explain ${topicLabel} clearly with a concise definition`,
          'Provide a concrete real-world example or trade-off',
          'Highlight edge cases or performance implications',
        ];

  return {
    id: q.id,
    adminSubjectId: q.subjectId,
    sectionName: q.sectionName ?? `${q.subjectName} Core`,
    topicId,
    topicLabel,
    areaId: 'interview-questions',
    difficulty: q.difficulty,
    typeLabel: 'Interview Q&A',
    question: q.questionText,
    tags: q.tags,
    modelAnswer: {
      simpleAnswer,
      detailedExplanation,
      keyPoints,
    },
  };
}

let cachedAdminQuestionById: Map<string, InterviewQuestion> | null = null;

function getAdminQuestionLookup(): Map<string, InterviewQuestion> {
  if (!cachedAdminQuestionById) {
    cachedAdminQuestionById = new Map(
      getPublishedAdminInterviewQuestions().map((q) => [
        q.id,
        adaptAdminInterviewQuestion(q),
      ]),
    );
  }
  return cachedAdminQuestionById;
}

/**
 * Resolves any InterviewQuestion by stable ID across both the curated interactive
 * bank (`iq-fn-1`, `cp-arr-1`, ...) and the published Admin Interview Question Master (`iq-0001`...).
 */
export function getInterviewQuestionByIdUniversal(
  questionId: string,
): InterviewQuestion | undefined {
  return (
    getCuratedQuestionById(questionId) ??
    getAdminQuestionLookup().get(questionId)
  );
}

/**
 * Deduplicates published interview questions for a reusable Subject by prompt text
 * so a Subject shared across multiple Learning Paths never shows duplicates.
 */
export function getPublishedInterviewQuestionsForSubject(
  adminSubjectId: string,
  areaId?: PreparationAreaId,
): InterviewQuestion[] {
  const seenPrompts = new Set<string>();
  const results: InterviewQuestion[] = [];

  // 1. Curated interactive JavaScript interview bank (with code challenges & model answers)
  if (adminSubjectId === 'subject-002') {
    for (const q of INTERVIEW_QUESTIONS_BANK) {
      if (areaId && q.areaId !== areaId) continue;
      const norm = q.question.trim().toLowerCase();
      if (seenPrompts.has(norm)) continue;
      seenPrompts.add(norm);
      results.push({
        ...q,
        adminSubjectId: 'subject-002',
        sectionName: q.topicLabel,
      });
    }
  }

  // 2. Published Admin Interview Questions for this Subject (excluding coding-practice when interactive JS coding bank is requested)
  if (areaId !== 'coding-practice' || adminSubjectId !== 'subject-002') {
    for (const adminQ of getPublishedAdminInterviewQuestions()) {
      if (adminQ.subjectId !== adminSubjectId) continue;
      const norm = adminQ.questionText.trim().toLowerCase();
      if (seenPrompts.has(norm)) continue;
      seenPrompts.add(norm);
      const adapted = adaptAdminInterviewQuestion(adminQ);
      results.push(
        areaId === 'coding-practice'
          ? {
              ...adapted,
              areaId: 'coding-practice',
              typeLabel: 'Coding & Approach',
            }
          : adapted,
      );
    }
  }

  return results;
}

/**
 * Returns Setup topic options scoped strictly to the selected Subject & Area.
 */
export function getInterviewTopicsForSubject(
  adminSubjectId: string,
  areaId: PreparationAreaId,
): InterviewSetupTopicItem[] {
  const pool = getPublishedInterviewQuestionsForSubject(adminSubjectId, areaId);
  const byTopic = new Map<string, {label: string; count: number}>();

  for (const q of pool) {
    const existing = byTopic.get(q.topicId);
    if (existing) {
      existing.count += 1;
    } else {
      byTopic.set(q.topicId, {label: q.topicLabel, count: 1});
    }
  }

  // Also include published Lesson Topics for this Subject so topic checklists stay consistent with curriculum
  const subjectSectionIds = new Set(
    ADMIN_LESSON_SECTIONS_MOCK_DATA.filter(
      (s) => s.subjectId === adminSubjectId,
    ).map((s) => s.id),
  );
  for (const lessonTopic of ADMIN_LESSON_TOPICS_MOCK_DATA) {
    if (!subjectSectionIds.has(lessonTopic.sectionId)) continue;
    const tid = slugifyInterviewTopic(lessonTopic.name);
    if (tid && !byTopic.has(tid) && pool.some((q) => q.topicId === tid)) {
      byTopic.set(tid, {label: lessonTopic.name, count: 2});
    }
  }

  return Array.from(byTopic.entries())
    .slice(0, 8)
    .map(([id, info]) => ({
      id,
      label: info.label,
      baseQuestions: Math.max(2, info.count),
    }));
}

/**
 * Selects real published Interview Questions matching the session's Subject, Area,
 * Topics, and Difficulty without creating fake questions.
 */
export function selectQuestionsForSessionUniversal(
  config: SessionConfiguration,
): InterviewQuestion[] {
  const adminSubjectId = config.adminSubjectId ?? 'subject-002';
  const targetCount = Math.max(1, config.totalQuestions);
  const pool = getPublishedInterviewQuestionsForSubject(
    adminSubjectId,
    config.areaId,
  );
  const selectedTopicSet = new Set(
    config.selectedTopicIds.map((t) => t.toLowerCase()),
  );

  const exactTopicAndDifficulty = pool.filter(
    (q) =>
      selectedTopicSet.has(q.topicId.toLowerCase()) &&
      q.difficulty === config.difficulty,
  );
  const exactTopicAnyDifficulty = pool.filter(
    (q) =>
      selectedTopicSet.has(q.topicId.toLowerCase()) &&
      q.difficulty !== config.difficulty,
  );
  const sameSubjectFallback = pool.filter(
    (q) => !selectedTopicSet.has(q.topicId.toLowerCase()),
  );

  const ordered = [
    ...exactTopicAndDifficulty,
    ...exactTopicAnyDifficulty,
    ...sameSubjectFallback,
  ];

  const unique: InterviewQuestion[] = [];
  const seen = new Set<string>();
  for (const q of ordered) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      unique.push(q);
    }
    if (unique.length >= targetCount) break;
  }

  return unique;
}

const DEFAULT_SEEDED_PRACTICED_IDS = new Set([
  'iq-fn-1',
  'iq-fn-3',
  'iq-ho-1',
  'iq-pr-1',
]);
const DEFAULT_SEEDED_IN_PROGRESS_IDS = new Set([
  'iq-fn-2',
  'iq-cl-1',
  'cp-arr-1',
]);

/**
 * Computes context-aware question preview statuses & overall Interview Prep Progress
 * for the selected Learning Path + Subject using stored InterviewSessions.
 */
export function buildInterviewContextViewData(params: {
  learningPathId: string;
  adminSubjectId: string;
  areaId: 'interview-questions' | 'coding-practice';
  storedSessions: Record<string, InterviewSession>;
  isMockData: boolean;
}): {
  questions: InterviewQuestionPreview[];
  progress: InterviewProgressSummary;
  resumableSession: InterviewSession | null;
} {
  const {
    learningPathId,
    adminSubjectId,
    areaId,
    storedSessions,
    isMockData,
  } = params;

  const subject = SUBJECT_BY_ID.get(adminSubjectId);
  const allAreaQuestions = getPublishedInterviewQuestionsForSubject(
    adminSubjectId,
    areaId,
  );
  const allSubjectQuestions = getPublishedInterviewQuestionsForSubject(
    adminSubjectId,
  );

  // Collect all sessions scoped to this Subject (and matching Learning Path when specified)
  const sessionsList = Object.values(storedSessions);
  const subjectSessions = sessionsList.filter((s) => {
    const sSubjectId =
      s.config.adminSubjectId ??
      (s.config.subjectId === 'javascript' ? 'subject-002' : undefined);
    return sSubjectId === adminSubjectId;
  });

  const pathSubjectSessions = subjectSessions.filter((s) => {
    const sPathId = s.config.learningPathId ?? 'path-003';
    return !learningPathId || sPathId === learningPathId;
  });

  // Question completion across sessions for this Subject (reusable subject rule: deduplicated by stable ID)
  const practicedQuestionIds = new Set<string>();
  const inProgressQuestionIds = new Set<string>();

  for (const session of subjectSessions) {
    for (const qId of session.questionIds) {
      const hasAnswer = (session.answers[qId]?.text.trim().length ?? 0) > 0;
      const hasConfidence = Boolean(session.assessments[qId]?.confidence);
      const isMarked = Boolean(session.assessments[qId]?.markedForRevision);

      if (
        (session.status === 'completed' && (hasAnswer || hasConfidence)) ||
        session.assessments[qId]?.confidence === 'confident'
      ) {
        practicedQuestionIds.add(qId);
        inProgressQuestionIds.delete(qId);
      } else if (
        session.status === 'in-progress' &&
        (hasAnswer || hasConfidence || isMarked || session.visitedQuestionIds.includes(qId))
      ) {
        if (!practicedQuestionIds.has(qId)) {
          inProgressQuestionIds.add(qId);
        }
      }
    }
  }

  // Default JavaScript beginner mock activity when no sessions are saved yet for JS
  const hasAnyStoredJsSession = subjectSessions.length > 0;
  if (isMockData && adminSubjectId === 'subject-002' && !hasAnyStoredJsSession) {
    for (const id of DEFAULT_SEEDED_PRACTICED_IDS) {
      practicedQuestionIds.add(id);
    }
    for (const id of DEFAULT_SEEDED_IN_PROGRESS_IDS) {
      if (!practicedQuestionIds.has(id)) {
        inProgressQuestionIds.add(id);
      }
    }
  }

  const previews: InterviewQuestionPreview[] = allAreaQuestions.map((q) => {
    const status: InterviewQuestionPreview['status'] = practicedQuestionIds.has(
      q.id,
    )
      ? 'practiced'
      : inProgressQuestionIds.has(q.id)
        ? 'in-progress'
        : 'not-started';

    const levelLabel =
      q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);

    return {
      id: q.id,
      areaId,
      adminSubjectId,
      topicId: q.topicId,
      sectionName: q.sectionName,
      question: q.question,
      topicTag: q.topicLabel,
      levelLabel,
      difficulty: q.difficulty,
      status,
    };
  });

  // Compute progress strictly for active Learning Path + Subject
  const pathPracticedIds = new Set<string>();
  for (const session of pathSubjectSessions) {
    for (const qId of session.questionIds) {
      const hasAnswer = (session.answers[qId]?.text.trim().length ?? 0) > 0;
      const hasConfidence = Boolean(session.assessments[qId]?.confidence);
      if (
        (session.status === 'completed' && (hasAnswer || hasConfidence)) ||
        session.assessments[qId]?.confidence === 'confident'
      ) {
        pathPracticedIds.add(qId);
      }
    }
  }

  // Merge subject-wide practiced status into path count without exceeding mapped total
  for (const q of allSubjectQuestions) {
    if (practicedQuestionIds.has(q.id)) {
      pathPracticedIds.add(q.id);
    }
  }

  const uniqueTopicIds = new Set(allSubjectQuestions.map((q) => q.topicId));
  const completedTopicIds = new Set<string>();
  for (const topicId of uniqueTopicIds) {
    const topicQuestions = allSubjectQuestions.filter(
      (q) => q.topicId === topicId,
    );
    if (
      topicQuestions.length > 0 &&
      topicQuestions.some((q) => pathPracticedIds.has(q.id))
    ) {
      completedTopicIds.add(topicId);
    }
  }

  const totalTopics = uniqueTopicIds.size;
  const totalQuestions = allSubjectQuestions.length;
  const completedSessionsCount = pathSubjectSessions.filter(
    (s) => s.status === 'completed',
  ).length;

  let questionsPracticed = pathPracticedIds.size;
  let topicsCompleted = completedTopicIds.size;
  let interviewSetsCompleted = completedSessionsCount;

  // Preserve realistic non-zero mock baseline for default Frontend Development -> JavaScript when storage is empty
  const isDefaultSeededJsContext =
    isMockData &&
    adminSubjectId === 'subject-002' &&
    learningPathId === 'path-003' &&
    pathSubjectSessions.length === 0;

  if (isDefaultSeededJsContext && totalQuestions > 0) {
    topicsCompleted = Math.min(totalTopics, Math.max(topicsCompleted, 3));
    questionsPracticed = Math.min(
      totalQuestions,
      Math.max(questionsPracticed, Math.round(totalQuestions * 0.42)),
    );
    interviewSetsCompleted = Math.max(interviewSetsCompleted, 2);
  }

  const overallPercent =
    totalQuestions > 0
      ? Math.min(100, Math.round((questionsPracticed / totalQuestions) * 100))
      : 0;

  // Latest resumable in-progress session matching active Learning Path + Subject
  const inProgressSessions = pathSubjectSessions
    .filter((s) => s.status === 'in-progress')
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const resumableSession = inProgressSessions[0] ?? null;

  // Keep subject lookup referenced for future metadata consistency
  void subject;

  return {
    questions: previews,
    progress: {
      overallPercent,
      topicsCompleted,
      totalTopics,
      questionsPracticed,
      totalQuestions,
      interviewSetsCompleted,
    },
    resumableSession,
  };
}

export function formatSubjectTitle(adminSubjectId: string): string {
  return SUBJECT_BY_ID.get(adminSubjectId)?.name ?? 'Subject';
}
