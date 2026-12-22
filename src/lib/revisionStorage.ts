import type {
  TopicRevisionProgressRecord,
  TopicRevisionTabId,
  WeakAreaPracticeAnswer,
  WeakAreaPracticeState,
} from '@/types/revision';

const TOPIC_PROGRESS_KEY = 'eip-revision-topic-progress-v1';
const LAST_TOPIC_KEY = 'eip-revision-last-topic-v1';
const WEAK_AREA_PRACTICE_KEY = 'eip-revision-weak-practice-v1';

type TopicProgressMap = Record<string, TopicRevisionProgressRecord>;

function readTopicProgressMap(): TopicProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(TOPIC_PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as TopicProgressMap;
  } catch {
    return {};
  }
}

function writeTopicProgressMap(map: TopicProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TOPIC_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota / private mode failures cleanly
  }
}

export function getAllTopicRevisionProgress(): TopicProgressMap {
  return readTopicProgressMap();
}

export function getTopicRevisionProgress(
  slug: string,
  defaultRevised: boolean,
): TopicRevisionProgressRecord {
  const map = readTopicProgressMap();
  const existing = map[slug];
  if (existing) {
    return existing;
  }

  return {
    slug,
    revised: defaultRevised,
    bookmarked: false,
    completedTabs: defaultRevised
      ? ['summary', 'concepts', 'examples', 'qa', 'flashcards']
      : ['summary'],
    masteredFlashcardIds: [],
    practicedQAIds: [],
    personalNotes: '',
    updatedAt: new Date().toISOString(),
  };
}

export function saveTopicRevisionProgress(
  record: TopicRevisionProgressRecord,
): TopicRevisionProgressRecord {
  const next: TopicRevisionProgressRecord = {
    ...record,
    updatedAt: new Date().toISOString(),
  };
  const map = readTopicProgressMap();
  map[next.slug] = next;
  writeTopicProgressMap(map);
  return next;
}

export function markTopicTabVisited(
  record: TopicRevisionProgressRecord,
  tab: TopicRevisionTabId,
): TopicRevisionProgressRecord {
  if (record.completedTabs.includes(tab)) {
    return record;
  }
  return saveTopicRevisionProgress({
    ...record,
    completedTabs: [...record.completedTabs, tab],
  });
}

const LAST_TOPIC_BY_SUBJECT_KEY = 'eip-revision-last-topic-by-subject-v1';

export function getLastActiveRevisionTopicSlug(): string {
  if (typeof window === 'undefined') return 'javascript-basics';
  try {
    return window.localStorage.getItem(LAST_TOPIC_KEY) || 'javascript-basics';
  } catch {
    return 'javascript-basics';
  }
}

export function setLastActiveRevisionTopicSlug(slug: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_TOPIC_KEY, slug);
  } catch {
    // Ignore storage quota errors
  }
}

export function getLastActiveRevisionTopicSlugForSubject(
  adminSubjectId: string,
  fallbackSlug: string = '',
): string {
  if (typeof window === 'undefined') return fallbackSlug;
  try {
    const raw = window.localStorage.getItem(LAST_TOPIC_BY_SUBJECT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      if (parsed[adminSubjectId]) {
        return parsed[adminSubjectId];
      }
    }
    if (adminSubjectId === 'subject-002') {
      return window.localStorage.getItem(LAST_TOPIC_KEY) || fallbackSlug;
    }
    return fallbackSlug;
  } catch {
    return fallbackSlug;
  }
}

export function setLastActiveRevisionTopicSlugForSubject(
  adminSubjectId: string,
  slug: string,
): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(LAST_TOPIC_BY_SUBJECT_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    parsed[adminSubjectId] = slug;
    window.localStorage.setItem(
      LAST_TOPIC_BY_SUBJECT_KEY,
      JSON.stringify(parsed),
    );
    if (adminSubjectId === 'subject-002') {
      window.localStorage.setItem(LAST_TOPIC_KEY, slug);
    }
  } catch {
    // Ignore storage quota errors
  }
}

const DEFAULT_WEAK_PRACTICE_STATE: WeakAreaPracticeState = {
  answers: {},
  markedQuestionIds: [],
  completedPlanIds: ['plan-revise-concepts'],
  lastPracticedTopic: null,
  updatedAt: '',
};

export function getWeakAreaPracticeState(): WeakAreaPracticeState {
  if (typeof window === 'undefined') return DEFAULT_WEAK_PRACTICE_STATE;
  try {
    const raw = window.localStorage.getItem(WEAK_AREA_PRACTICE_KEY);
    if (!raw) return DEFAULT_WEAK_PRACTICE_STATE;
    const parsed = JSON.parse(raw) as Partial<WeakAreaPracticeState>;
    return {
      answers: parsed.answers ?? {},
      markedQuestionIds: parsed.markedQuestionIds ?? [],
      completedPlanIds: parsed.completedPlanIds ?? ['plan-revise-concepts'],
      lastPracticedTopic: parsed.lastPracticedTopic ?? null,
      updatedAt: parsed.updatedAt ?? '',
    };
  } catch {
    return DEFAULT_WEAK_PRACTICE_STATE;
  }
}

export function saveWeakAreaPracticeState(
  state: WeakAreaPracticeState,
): WeakAreaPracticeState {
  const next: WeakAreaPracticeState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WEAK_AREA_PRACTICE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function recordWeakAreaAnswer(
  state: WeakAreaPracticeState,
  answer: WeakAreaPracticeAnswer,
): WeakAreaPracticeState {
  return saveWeakAreaPracticeState({
    ...state,
    answers: {
      ...state.answers,
      [answer.questionId]: answer,
    },
  });
}
