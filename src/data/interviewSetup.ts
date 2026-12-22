import {
  ADMIN_LEARNING_PATHS_MOCK_DATA,
  resolveLearningPaths,
} from '@/data/adminLearningPaths';
import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import {INTERVIEW_TOPICS, PREPARATION_AREAS} from '@/data/interview';
import {
  getInterviewTopicsForSubject,
  getPublishedInterviewQuestionsForSubject,
  getSubjectShortCode,
} from '@/lib/interviewQuestionBank';
import type {
  InterviewDifficultyId,
  InterviewDifficultyOption,
  InterviewSessionSetupConfig,
  InterviewSetupTopicItem,
  InterviewTopicId,
  PreparationAreaId,
} from '@/types/interview';

export const INTERVIEW_DIFFICULTY_OPTIONS: InterviewDifficultyOption[] = [
  {
    id: 'beginner',
    label: 'Beginner',
    questionDelta: -1,
    minutesPerQuestion: 2,
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    questionDelta: 0,
    minutesPerQuestion: 2,
  },
  {
    id: 'advanced',
    label: 'Advanced',
    questionDelta: 2,
    minutesPerQuestion: 3,
  },
];

const AREA_SLUG_MAP: Record<PreparationAreaId, string> = {
  'interview-questions': 'questions',
  'coding-practice': 'coding',
  'system-design': 'system-design',
  'mock-interview': 'mock-interview',
};

const SLUG_TO_AREA_MAP: Record<string, PreparationAreaId> = {
  questions: 'interview-questions',
  coding: 'coding-practice',
  'system-design': 'system-design',
  'mock-interview': 'mock-interview',
};

const LEGACY_SUBJECT_SLUG_TO_ADMIN_ID: Record<string, string> = {
  javascript: 'subject-002',
  react: 'subject-009',
  nodejs: 'subject-011',
  mongodb: 'subject-013',
  sql: 'subject-012',
};

const ADMIN_ID_TO_SLUG = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject.slug]),
);

const SUBJECT_BY_SLUG = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.slug.toLowerCase(), subject]),
);

const SUBJECT_BY_ID = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id.toLowerCase(), subject]),
);

const RESOLVED_PATHS = resolveLearningPaths(ADMIN_LEARNING_PATHS_MOCK_DATA);
const PATH_BY_ID = new Map(RESOLVED_PATHS.map((p) => [p.id, p]));

const AREA_TOPICS_MAP: Record<PreparationAreaId, InterviewSetupTopicItem[]> = {
  'interview-questions': [
    {id: 'functions', label: 'Functions', baseQuestions: 4},
    {id: 'closures', label: 'Closures', baseQuestions: 3},
    {id: 'promises', label: 'Promises', baseQuestions: 3},
    {id: 'async-await', label: 'Async / Await', baseQuestions: 3},
    {id: 'error-handling', label: 'Error Handling', baseQuestions: 2},
    {id: 'event-loop', label: 'Event Loop', baseQuestions: 3},
    {id: 'hoisting', label: 'Hoisting', baseQuestions: 2},
    {id: 'others', label: 'Others', baseQuestions: 2},
  ],
  'coding-practice': [
    {id: 'arrays-strings', label: 'Arrays & Strings', baseQuestions: 3},
    {id: 'objects-maps', label: 'Objects & Maps', baseQuestions: 3},
    {id: 'recursion', label: 'Recursion', baseQuestions: 2},
    {id: 'higher-order', label: 'Array Methods', baseQuestions: 3},
    {id: 'async-patterns', label: 'Async Patterns', baseQuestions: 2},
    {id: 'polyfills', label: 'Polyfills', baseQuestions: 2},
    {id: 'dom-tasks', label: 'DOM Tasks', baseQuestions: 2},
    {id: 'debugging', label: 'Debugging', baseQuestions: 2},
  ],
  'system-design': [
    {id: 'component-arch', label: 'Component Architecture', baseQuestions: 3},
    {id: 'state-management', label: 'State Management', baseQuestions: 3},
    {id: 'api-caching', label: 'API & Caching', baseQuestions: 2},
    {id: 'performance', label: 'Performance', baseQuestions: 3},
    {id: 'security', label: 'Web Security', baseQuestions: 2},
    {id: 'accessibility', label: 'Accessibility', baseQuestions: 2},
    {id: 'scalability', label: 'Scalability', baseQuestions: 2},
    {id: 'tradeoffs', label: 'Trade-offs', baseQuestions: 2},
  ],
  'mock-interview': [
    {id: 'core-js', label: 'Core Fundamentals', baseQuestions: 4},
    {id: 'output-rounds', label: 'Output Questions', baseQuestions: 3},
    {id: 'coding-round', label: 'Live Coding', baseQuestions: 3},
    {id: 'async-js', label: 'Async & Event Loop', baseQuestions: 3},
    {id: 'dom-browser', label: 'DOM & Browser APIs', baseQuestions: 2},
    {id: 'es6-modern', label: 'ES6+ Features', baseQuestions: 2},
    {id: 'debugging-round', label: 'Bug Fixing', baseQuestions: 2},
    {id: 'hr-behavioral', label: 'Behavioral Q&A', baseQuestions: 2},
  ],
};

const AREA_METADATA_MAP: Record<
  PreparationAreaId,
  {
    setupDescription: string;
    formatLabel: string;
    defaultDifficulty: InterviewDifficultyId;
    defaultSelectedTopicIds: string[];
    benefits: string[];
  }
> = {
  'interview-questions': {
    setupDescription: 'Practice real interview questions with detailed answers.',
    formatLabel: 'Interview Q&A',
    defaultDifficulty: 'intermediate',
    defaultSelectedTopicIds: ['functions', 'closures', 'promises'],
    benefits: [
      'Real interview questions',
      'Simple and clear answers',
      'Code examples (where needed)',
      'Key concepts and explanations',
      'Interview tips and best practices',
    ],
  },
  'coding-practice': {
    setupDescription:
      'Solve hands-on coding problems with structured approaches and solutions.',
    formatLabel: 'Coding Challenges',
    formatLabelFallback: 'Coding & Approach',
    defaultDifficulty: 'intermediate',
    defaultSelectedTopicIds: ['arrays-strings', 'objects-maps', 'higher-order'],
    benefits: [
      'Frequently asked coding challenges',
      'Step-by-step problem breakdown',
      'Clean reference solutions',
      'Edge-case checklists and complexity notes',
      'Interview tips and best practices',
    ],
  } as {
    setupDescription: string;
    formatLabel: string;
    defaultDifficulty: InterviewDifficultyId;
    defaultSelectedTopicIds: string[];
    benefits: string[];
  },
  'system-design': {
    setupDescription:
      'Walk through practical frontend and architecture design scenarios.',
    formatLabel: 'Design Walkthrough',
    defaultDifficulty: 'intermediate',
    defaultSelectedTopicIds: ['component-arch', 'state-management', 'performance'],
    benefits: [
      'Structured system design prompts',
      'Scalable architecture blueprints',
      'Trade-off and bottleneck discussions',
      'Real-world component and API patterns',
      'Interviewer evaluation rubric tips',
    ],
  },
  'mock-interview': {
    setupDescription:
      'Simulate a timed end-to-end technical interview round with feedback.',
    formatLabel: 'Timed Mock Round',
    defaultDifficulty: 'intermediate',
    defaultSelectedTopicIds: ['core-js', 'output-rounds', 'coding-round'],
    benefits: [
      'Realistic timed interview flow',
      'Balanced mix of Q&A and coding tasks',
      'Structured self-evaluation checklist',
      'Topic-wise readiness highlights',
      'Actionable follow-up recommendations',
    ],
  },
};

function encodePathSuffix(learningPathId?: string): string {
  if (!learningPathId || learningPathId === 'path-003') return '1';
  const match = learningPathId.match(/(\d+)$/);
  if (!match) return '1';
  const num = Number(match[1]);
  if (num === 1) return '101';
  if (num === 3) return '1';
  return String(num);
}

function decodePathIdFromSuffix(suffixNum: string): string {
  const num = Number(suffixNum);
  if (num === 1 || Number.isNaN(num)) return 'path-003';
  if (num === 101) return 'path-001';
  return `path-${String(num).padStart(3, '0')}`;
}

export function buildInterviewSessionId(
  subjectIdOrSlug: InterviewTopicId | string,
  areaId: PreparationAreaId,
  learningPathId?: string,
): string {
  const normalized = subjectIdOrSlug.trim().toLowerCase();
  const slug =
    ADMIN_ID_TO_SLUG.get(normalized) ??
    SUBJECT_BY_ID.get(normalized)?.slug ??
    normalized;
  const suffix = encodePathSuffix(learningPathId);
  return `${slug}-${AREA_SLUG_MAP[areaId]}-${suffix}`;
}

export interface InterviewSetupContextOverrides {
  learningPathId?: string;
  adminSubjectId?: string;
  topicId?: string;
  difficulty?: InterviewDifficultyId;
}

export function resolveInterviewSessionConfig(
  rawSessionId: string,
  overrides?: InterviewSetupContextOverrides,
): InterviewSessionSetupConfig | null {
  const normalized = rawSessionId.trim().toLowerCase();

  // Match pattern: <subjectSlug>-<areaSlug>-<numericSuffix> using known area slugs cleanly
  const areaSlugs = Object.keys(SLUG_TO_AREA_MAP);
  let matchedSubjectSlug = '';
  let matchedAreaSlug = '';
  let matchedNum = '1';

  for (const areaSlug of areaSlugs) {
    const marker = `-${areaSlug}-`;
    const idx = normalized.lastIndexOf(marker);
    if (idx > 0) {
      const candidateNum = normalized.slice(idx + marker.length);
      if (/^\d+$/.test(candidateNum)) {
        matchedSubjectSlug = normalized.slice(0, idx);
        matchedAreaSlug = areaSlug;
        matchedNum = candidateNum;
        break;
      }
    }
  }

  if (!matchedSubjectSlug || !matchedAreaSlug) {
    return null;
  }

  const areaId = SLUG_TO_AREA_MAP[matchedAreaSlug];
  const areaOption = PREPARATION_AREAS.find((area) => area.id === areaId);
  if (!areaId || !areaOption) {
    return null;
  }

  const overrideSubject = overrides?.adminSubjectId
    ? SUBJECT_BY_ID.get(overrides.adminSubjectId.toLowerCase())
    : undefined;
  const adminSubject =
    overrideSubject ??
    SUBJECT_BY_SLUG.get(matchedSubjectSlug) ??
    (LEGACY_SUBJECT_SLUG_TO_ADMIN_ID[matchedSubjectSlug]
      ? SUBJECT_BY_ID.get(LEGACY_SUBJECT_SLUG_TO_ADMIN_ID[matchedSubjectSlug])
      : undefined);

  const legacySubject = INTERVIEW_TOPICS.find(
    (topic) => topic.id === matchedSubjectSlug,
  );

  if (!adminSubject && !legacySubject) {
    return null;
  }

  const resolvedAdminSubjectId =
    adminSubject?.id ??
    LEGACY_SUBJECT_SLUG_TO_ADMIN_ID[matchedSubjectSlug] ??
    'subject-002';
  const subjectName = adminSubject?.name ?? legacySubject?.label ?? 'JavaScript';
  const subjectSlug = adminSubject?.slug ?? legacySubject?.id ?? 'javascript';
  const subjectCode = getSubjectShortCode(resolvedAdminSubjectId, subjectName);

  const resolvedLearningPathId =
    overrides?.learningPathId && PATH_BY_ID.has(overrides.learningPathId)
      ? overrides.learningPathId
      : decodePathIdFromSuffix(matchedNum);
  const resolvedLearningPath = PATH_BY_ID.get(resolvedLearningPathId);

  const meta = AREA_METADATA_MAP[areaId];

  // For JavaScript curated interactive sets, keep existing topic IDs; otherwise derive topics from published Subject questions
  const isJsCuratedArea =
    resolvedAdminSubjectId === 'subject-002' &&
    (areaId === 'interview-questions' || areaId === 'coding-practice');

  const derivedTopics = isJsCuratedArea
    ? AREA_TOPICS_MAP[areaId]
    : getInterviewTopicsForSubject(resolvedAdminSubjectId, areaId);

  const availableTopics =
    derivedTopics.length > 0 ? derivedTopics : AREA_TOPICS_MAP[areaId];

  const availablePool = getPublishedInterviewQuestionsForSubject(
    resolvedAdminSubjectId,
    areaId,
  );

  const requestedTopicParam = overrides?.topicId?.toLowerCase();
  const matchedTopic = requestedTopicParam
    ? availableTopics.find(
        (t) => t.id.toLowerCase() === requestedTopicParam,
      ) ??
      availableTopics.find(
        (t) =>
          requestedTopicParam.includes(t.id.toLowerCase()) ||
          t.id.toLowerCase().includes(requestedTopicParam),
      )
    : undefined;
  const requestedTopicValid = matchedTopic?.id ?? null;

  const defaultSelectedTopicIds = requestedTopicValid
    ? [requestedTopicValid]
    : isJsCuratedArea
      ? meta.defaultSelectedTopicIds
      : availableTopics.slice(0, Math.min(3, availableTopics.length)).map((t) => t.id);

  const defaultDifficulty: InterviewDifficultyId =
    overrides?.difficulty &&
    (overrides.difficulty === 'beginner' ||
      overrides.difficulty === 'intermediate' ||
      overrides.difficulty === 'advanced')
      ? overrides.difficulty
      : meta.defaultDifficulty;

  return {
    sessionId: normalized,
    learningPathId: resolvedLearningPathId,
    learningPathName: resolvedLearningPath?.name,
    adminSubjectId: resolvedAdminSubjectId,
    subjectId: subjectSlug,
    subjectName,
    subjectCode,
    areaId,
    preparationType: areaOption.title,
    preparationDescription: meta.setupDescription,
    formatLabel: meta.formatLabel,
    tone: areaOption.tone,
    defaultDifficulty,
    defaultSelectedTopicIds,
    availableTopics,
    benefits: meta.benefits,
    availableQuestionCount: availablePool.length,
  };
}

export function calculateInterviewSessionMetrics(params: {
  availableTopics: InterviewSetupTopicItem[];
  selectedTopicIds: string[];
  difficulty: InterviewDifficultyId;
  maxAvailableQuestions?: number;
}): {totalQuestions: number; estimatedMinutes: number} {
  const {
    availableTopics,
    selectedTopicIds,
    difficulty,
    maxAvailableQuestions,
  } = params;
  if (selectedTopicIds.length === 0) {
    return {totalQuestions: 0, estimatedMinutes: 0};
  }

  const difficultyOption =
    INTERVIEW_DIFFICULTY_OPTIONS.find((item) => item.id === difficulty) ??
    INTERVIEW_DIFFICULTY_OPTIONS[1];

  const baseSum = availableTopics
    .filter((topic) => selectedTopicIds.includes(topic.id))
    .reduce((sum, topic) => sum + topic.baseQuestions, 0);

  let totalQuestions = Math.max(2, baseSum + difficultyOption.questionDelta);
  if (typeof maxAvailableQuestions === 'number' && maxAvailableQuestions > 0) {
    totalQuestions = Math.min(totalQuestions, maxAvailableQuestions);
  }
  const estimatedMinutes = totalQuestions * difficultyOption.minutesPerQuestion;

  return {totalQuestions, estimatedMinutes};
}
