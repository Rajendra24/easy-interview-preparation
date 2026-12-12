import {selectQuestionsForSession} from '@/data/interviewQuestionsBank';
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
  const questions = selectQuestionsForSession(config);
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
