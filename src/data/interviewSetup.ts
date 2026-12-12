import {INTERVIEW_TOPICS, PREPARATION_AREAS} from '@/data/interview';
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

const SUBJECT_CODE_MAP: Record<InterviewTopicId, string> = {
  javascript: 'JS',
  react: 'RE',
  nodejs: 'NJ',
  mongodb: 'DB',
  sql: 'SQL',
  more: 'DEV',
};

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
    defaultDifficulty: 'intermediate',
    defaultSelectedTopicIds: ['arrays-strings', 'objects-maps', 'higher-order'],
    benefits: [
      'Frequently asked coding challenges',
      'Step-by-step problem breakdown',
      'Clean reference solutions',
      'Edge-case checklists and complexity notes',
      'Interview tips and best practices',
    ],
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

export function buildInterviewSessionId(
  subjectId: InterviewTopicId,
  areaId: PreparationAreaId,
): string {
  return `${subjectId}-${AREA_SLUG_MAP[areaId]}-1`;
}

export function resolveInterviewSessionConfig(
  rawSessionId: string,
): InterviewSessionSetupConfig | null {
  const normalized = rawSessionId.trim().toLowerCase();

  // Match pattern: <subjectId>-<areaSlug>-<number>
  const match = normalized.match(/^([a-z0-9]+)-([a-z-]+)-(\d+)$/);
  if (!match) {
    return null;
  }

  const [, rawSubject, rawAreaSlug] = match;
  const subjectOption = INTERVIEW_TOPICS.find(
    (topic) => topic.id === rawSubject,
  );
  const areaId = SLUG_TO_AREA_MAP[rawAreaSlug];
  const areaOption = PREPARATION_AREAS.find((area) => area.id === areaId);

  if (!subjectOption || !areaId || !areaOption) {
    return null;
  }

  const meta = AREA_METADATA_MAP[areaId];

  return {
    sessionId: normalized,
    subjectId: subjectOption.id,
    subjectName: subjectOption.label,
    subjectCode: SUBJECT_CODE_MAP[subjectOption.id],
    areaId,
    preparationType: areaOption.title,
    preparationDescription: meta.setupDescription,
    formatLabel: meta.formatLabel,
    tone: areaOption.tone,
    defaultDifficulty: meta.defaultDifficulty,
    defaultSelectedTopicIds: meta.defaultSelectedTopicIds,
    availableTopics: AREA_TOPICS_MAP[areaId],
    benefits: meta.benefits,
  };
}

export function calculateInterviewSessionMetrics(params: {
  availableTopics: InterviewSetupTopicItem[];
  selectedTopicIds: string[];
  difficulty: InterviewDifficultyId;
}): {totalQuestions: number; estimatedMinutes: number} {
  const {availableTopics, selectedTopicIds, difficulty} = params;
  if (selectedTopicIds.length === 0) {
    return {totalQuestions: 0, estimatedMinutes: 0};
  }

  const difficultyOption =
    INTERVIEW_DIFFICULTY_OPTIONS.find((item) => item.id === difficulty) ??
    INTERVIEW_DIFFICULTY_OPTIONS[1];

  const baseSum = availableTopics
    .filter((topic) => selectedTopicIds.includes(topic.id))
    .reduce((sum, topic) => sum + topic.baseQuestions, 0);

  const totalQuestions = Math.max(2, baseSum + difficultyOption.questionDelta);
  const estimatedMinutes = totalQuestions * difficultyOption.minutesPerQuestion;

  return {totalQuestions, estimatedMinutes};
}
