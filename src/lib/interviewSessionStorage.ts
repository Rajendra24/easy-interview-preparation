import {selectQuestionsForSessionUniversal} from '@/lib/interviewQuestionBank';
import type {
  InterviewSession,
  SessionConfiguration,
} from '@/types/interview';

const SESSIONS_STORAGE_KEY = 'eip-interview-sessions-v1';

type StoredSessionsMap = Record<string, InterviewSession>;

function readAllSessions(): StoredSessionsMap {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StoredSessionsMap;
  } catch {
    return {};
  }
}

function writeAllSessions(map: StoredSessionsMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or privacy-mode errors cleanly
  }
}

export function loadAllInterviewSessions(
  isMockData: boolean = true,
): StoredSessionsMap {
  if (!isMockData) {
    return {};
  }
  return readAllSessions();
}

export function getStoredInterviewSession(
  sessionId: string,
): InterviewSession | null {
  const all = readAllSessions();
  return all[sessionId] ?? null;
}

/**
 * Creates and persists a new in-progress InterviewSession from the user's Setup configuration.
 */
export function createInterviewSessionFromSetup(
  config: SessionConfiguration,
): InterviewSession {
  const questions = selectQuestionsForSessionUniversal(config);
  const questionIds = questions.map((q) => q.id);
  const now = new Date().toISOString();

  const session: InterviewSession = {
    sessionId: config.sessionId,
    status: 'in-progress',
    config: {
      ...config,
      totalQuestions: questionIds.length,
    },
    questionIds,
    currentQuestionIndex: 0,
    visitedQuestionIds: questionIds[0] ? [questionIds[0]] : [],
    answers: {},
    assessments: {},
    remainingSeconds: config.estimatedMinutes * 60,
    startedAt: now,
    updatedAt: now,
    completedAt: null,
  };

  const all = readAllSessions();
  all[config.sessionId] = session;
  writeAllSessions(all);

  return session;
}

export function saveInterviewSession(session: InterviewSession): InterviewSession {
  const updated: InterviewSession = {
    ...session,
    updatedAt: new Date().toISOString(),
  };

  const all = readAllSessions();
  all[session.sessionId] = updated;
  writeAllSessions(all);

  return updated;
}

/**
 * Marks the interview session as completed while preserving all answers,
 * confidence selections, and revision flags for the upcoming Review/Result screen.
 */
export function completeInterviewSession(
  session: InterviewSession,
): InterviewSession {
  const now = new Date().toISOString();
  const completed: InterviewSession = {
    ...session,
    status: 'completed',
    updatedAt: now,
    completedAt: now,
  };

  const all = readAllSessions();
  all[session.sessionId] = completed;
  writeAllSessions(all);

  return completed;
}

/**
 * Hydrates a real 10-question intermediate JavaScript session at 40% (4 of 10 completed)
 * when the user clicks Resume/Continue on the initial default Continue Preparation card
 * before having started any custom JS session in localStorage.
 */
export function ensureSeededJsInterviewSession(
  sessionId: string = 'javascript-questions-1',
  focusQuestionId?: string,
): InterviewSession {
  const existing = getStoredInterviewSession(sessionId);
  if (existing) {
    if (focusQuestionId && existing.status === 'in-progress') {
      const idx = existing.questionIds.indexOf(focusQuestionId);
      if (idx >= 0 && idx !== existing.currentQuestionIndex) {
        return saveInterviewSession({
          ...existing,
          currentQuestionIndex: idx,
          visitedQuestionIds: existing.visitedQuestionIds.includes(
            focusQuestionId,
          )
            ? existing.visitedQuestionIds
            : [...existing.visitedQuestionIds, focusQuestionId],
        });
      }
    }
    return existing;
  }

  const seededConfig: SessionConfiguration = {
    sessionId,
    learningPathId: 'path-003',
    learningPathName: 'Frontend Development',
    adminSubjectId: 'subject-002',
    subjectId: 'javascript',
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    areaId: 'interview-questions',
    preparationType: 'Interview Questions',
    difficulty: 'intermediate',
    difficultyLabel: 'Intermediate',
    selectedTopicIds: ['functions', 'closures', 'promises', 'hoisting'],
    selectedTopicLabels: ['Functions', 'Closures', 'Promises', 'Hoisting'],
    totalQuestions: 10,
    estimatedMinutes: 20,
    formatLabel: 'Interview Q&A',
    preparedAt: new Date().toISOString(),
  };

  const questions = selectQuestionsForSessionUniversal(seededConfig);
  const questionIds = questions.map((q) => q.id);
  const now = new Date().toISOString();

  const completedSeedIds = questionIds.slice(0, 4);
  const answers: InterviewSession['answers'] = {};
  const assessments: InterviewSession['assessments'] = {};

  for (const id of completedSeedIds) {
    answers[id] = {
      questionId: id,
      text: 'Reviewed core concept, behavior differences, and practical JavaScript usage notes.',
      updatedAt: now,
    };
    assessments[id] = {
      confidence: 'confident',
      markedForRevision: false,
    };
  }

  let initialIndex = Math.min(4, Math.max(0, questionIds.length - 1));
  if (focusQuestionId) {
    const focusIdx = questionIds.indexOf(focusQuestionId);
    if (focusIdx >= 0) {
      initialIndex = focusIdx;
    }
  }

  const visited = Array.from(
    new Set([
      ...completedSeedIds,
      ...(questionIds[initialIndex] ? [questionIds[initialIndex]] : []),
    ]),
  );

  const seededSession: InterviewSession = {
    sessionId,
    status: 'in-progress',
    config: {
      ...seededConfig,
      totalQuestions: questionIds.length,
    },
    questionIds,
    currentQuestionIndex: initialIndex,
    visitedQuestionIds: visited,
    answers,
    assessments,
    remainingSeconds: seededConfig.estimatedMinutes * 60 - 420,
    startedAt: now,
    updatedAt: now,
    completedAt: null,
  };

  const all = readAllSessions();
  all[sessionId] = seededSession;
  writeAllSessions(all);

  return seededSession;
}

