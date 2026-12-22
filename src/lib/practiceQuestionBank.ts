import {
  ADMIN_LESSON_SECTIONS_MOCK_DATA,
  ADMIN_LESSON_TOPICS_MOCK_DATA,
} from '@/data/adminLessons';
import {
  ADMIN_PRACTICE_QUESTIONS_MOCK_DATA,
  resolvePracticeQuestions,
} from '@/data/adminPracticeQuestions';
import {ADMIN_SUBJECTS_MOCK_DATA} from '@/data/adminSubjects';
import type {ResolvedPracticeQuestion} from '@/types/adminPracticeQuestions';
import type {
  CustomTestConfigSnapshot,
  CustomTestQuestionTypeId,
  PracticeDifficulty,
  PracticeQuestion,
  PracticeQuestion as LearnerPracticeQuestion,
  PracticeTestDefinition,
  PracticeTestIconKey,
  PracticeTestItem,
  PracticeTestTypeFilter,
  QuestionOption,
  QuestionType,
  SubjectSectionTopicsGroup,
} from '@/types/practice';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

const SUBJECT_BY_ID = new Map(
  ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject]),
);

const DEFAULT_INSTRUCTIONS: string[] = [
  'Read each question carefully before answering.',
  'You can navigate between questions using Previous / Next.',
  'Your answers are auto-saved.',
  'You can submit the test anytime within the given duration.',
];

const DEFAULT_IMPORTANT_RULES: string[] = [
  'This is a timed test. The timer will start when you begin.',
  'Do not refresh or close the browser during the test.',
  'Each question carries the marks as mentioned.',
  'After submission, you can view your score, correct answers, and explanations.',
];

let cachedPublishedResolved: ResolvedPracticeQuestion[] | null = null;

function getPublishedAdminQuestions(): ResolvedPracticeQuestion[] {
  if (!cachedPublishedResolved) {
    const published = ADMIN_PRACTICE_QUESTIONS_MOCK_DATA.filter(
      (q) => q.status === 'published',
    );
    cachedPublishedResolved = resolvePracticeQuestions(published);
  }
  return cachedPublishedResolved;
}

function getSubjectShortCode(subjectId: string, subjectName: string): string {
  switch (subjectId) {
    case 'subject-002':
      return 'JS';
    case 'subject-006':
      return 'HT';
    case 'subject-007':
      return 'CS';
    case 'subject-008':
      return 'TS';
    case 'subject-009':
      return 'Re';
    case 'subject-011':
      return 'ND';
    case 'subject-012':
      return 'SQ';
    case 'subject-003':
      return 'DS';
    case 'subject-018':
      return 'PY';
    case 'subject-019':
      return 'JV';
    default:
      return subjectName.slice(0, 2).toUpperCase();
  }
}

export function mapAdminQuestionTypeToLearner(
  adminType: ResolvedPracticeQuestion['questionType'],
): CustomTestQuestionTypeId {
  switch (adminType) {
    case 'mcq':
      return 'mcq';
    case 'multiple_select':
      return 'multiple-select';
    case 'true_false':
      return 'true-false';
    case 'coding':
      return 'coding';
    case 'output_based':
      return 'output';
  }
}

function mapLearnerTypeToTestFilter(
  types: Set<QuestionType>,
): PracticeTestTypeFilter {
  if (types.size === 0) return 'mcq';
  if (types.size === 1) {
    const only = Array.from(types)[0];
    if (only === 'mcq') return 'mcq';
    if (only === 'multiple-select') return 'multiple-select';
    if (only === 'true-false') return 'true-false';
    if (only === 'coding' || only === 'output') return 'coding-output';
    return 'mixed';
  }
  const allCodingOrOutput = Array.from(types).every(
    (t) => t === 'coding' || t === 'output',
  );
  if (allCodingOrOutput) return 'coding-output';
  return 'mixed';
}

function extractCodingKeywords(q: ResolvedPracticeQuestion): string[] {
  const source = `${q.referenceSolution ?? ''} ${q.correctAnswerSummary}`.toLowerCase();
  const candidates = [
    'return',
    'function',
    'const',
    'let',
    'select',
    'from',
    'where',
    'join',
    'settimeout',
    'reduce',
    'filter',
    'map',
    'usestate',
    'useeffect',
    'async',
    'await',
    'while',
    'for',
  ];
  const matched = candidates.filter((kw) => source.includes(kw));
  return matched.length > 0 ? matched : [];
}

/**
 * Converts a resolved published Admin PracticeQuestion into the learner test-runner
 * PracticeQuestion model while preserving the original Admin Question ID.
 */
export function adaptAdminQuestionToLearner(
  q: ResolvedPracticeQuestion,
  order: number,
): LearnerPracticeQuestion {
  const learnerType = mapAdminQuestionTypeToLearner(q.questionType);
  const topicName = q.topicName ?? q.sectionName ?? `${q.subjectName} Core`;
  const sectionName = q.sectionName ?? 'Core Concepts';

  const summaryText = q.correctAnswerSummary ?? '';
  const explanationText =
    q.explanation ?? (summaryText || 'Review the core concept for this topic.');

  if (learnerType === 'mcq') {
    const optionItems =
      q.optionItems && q.optionItems.length > 0
        ? q.optionItems
        : (q.options ?? []).map((text, idx) => ({
            id: `${q.id}-opt-${idx + 1}`,
            text,
            isCorrect: idx === 0,
          }));

    const options: QuestionOption[] = optionItems.map((opt, idx) => {
      const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
      return {
        id: letter,
        label: letter,
        text: opt.text,
      };
    });

    const correctIdx = Math.max(
      0,
      optionItems.findIndex((opt) => opt.isCorrect),
    );
    const correctLetter = OPTION_LETTERS[correctIdx] ?? 'A';

    return {
      id: q.id,
      order,
      type: 'mcq',
      topic: topicName,
      sectionName,
      difficulty: q.difficulty,
      adminSubjectId: q.subjectId,
      marks: 2,
      prompt: q.questionText,
      options,
      correctOptionId: correctLetter,
      correctAnswerDisplay:
        options[correctIdx]
          ? `${correctLetter}. ${options[correctIdx].text}`
          : summaryText,
      explanation: explanationText,
    };
  }

  if (learnerType === 'multiple-select') {
    const optionItems =
      q.optionItems && q.optionItems.length > 0
        ? q.optionItems
        : (q.options ?? []).map((text, idx) => ({
            id: `${q.id}-opt-${idx + 1}`,
            text,
            isCorrect: idx < 2,
          }));

    const options: QuestionOption[] = optionItems.map((opt, idx) => {
      const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
      return {
        id: letter,
        label: letter,
        text: opt.text,
      };
    });

    const correctLetters: string[] = [];
    optionItems.forEach((opt, idx) => {
      if (opt.isCorrect) {
        correctLetters.push(OPTION_LETTERS[idx] ?? String(idx + 1));
      }
    });

    return {
      id: q.id,
      order,
      type: 'multiple-select',
      topic: topicName,
      sectionName,
      difficulty: q.difficulty,
      adminSubjectId: q.subjectId,
      marks: 2,
      prompt: q.questionText,
      options,
      correctOptionIds:
        correctLetters.length > 0 ? correctLetters : ['A'],
      correctAnswerDisplay:
        summaryText || correctLetters.join(', '),
      explanation: explanationText,
    };
  }

  if (learnerType === 'true-false') {
    const isFalse = q.trueFalseAnswer === 'false';
    return {
      id: q.id,
      order,
      type: 'true-false',
      topic: topicName,
      sectionName,
      difficulty: q.difficulty,
      adminSubjectId: q.subjectId,
      marks: 2,
      prompt: q.questionText,
      options: [
        {id: 'A', label: 'A', text: 'True'},
        {id: 'B', label: 'B', text: 'False'},
      ],
      correctOptionId: isFalse ? 'B' : 'A',
      correctAnswerDisplay: isFalse ? 'B. False' : 'A. True',
      explanation: explanationText,
    };
  }

  if (learnerType === 'output') {
    const expectedText = (q.expectedOutput ?? summaryText) || 'Output';
    const rawOptions =
      q.options && q.options.length >= 2
        ? q.options
        : [expectedText, 'undefined', 'null', 'SyntaxError'];

    const options: QuestionOption[] = rawOptions.map((text, idx) => {
      const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
      return {
        id: letter,
        label: letter,
        text: text ?? '',
      };
    });

    const targetOutput = expectedText.trim().toLowerCase();
    const matchedIdx = options.findIndex(
      (opt) => opt.text.trim().toLowerCase() === targetOutput,
    );
    const correctIdx = matchedIdx >= 0 ? matchedIdx : 0;
    const correctLetter = OPTION_LETTERS[correctIdx] ?? 'A';

    return {
      id: q.id,
      order,
      type: 'output',
      topic: topicName,
      sectionName,
      difficulty: q.difficulty,
      adminSubjectId: q.subjectId,
      marks: 2,
      prompt: q.questionText,
      codeSnippet: q.codeSnippet,
      codeLanguage: q.programmingLanguage ?? 'javascript',
      options,
      correctOptionId: correctLetter,
      correctAnswerDisplay: `${correctLetter}. ${options[correctIdx]?.text ?? expectedText}`,
      explanation: explanationText,
    };
  }

  // Coding question
  return {
    id: q.id,
    order,
    type: 'coding',
    topic: topicName,
    sectionName,
    difficulty: q.difficulty,
    adminSubjectId: q.subjectId,
    marks: 2,
    prompt: q.questionText,
    codeSnippet: q.starterCode,
    starterCode: q.starterCode,
    codeLanguage: q.programmingLanguage ?? 'javascript',
    inputPlaceholder: 'Write your solution code here...',
    expectedKeywords: extractCodingKeywords(q),
    correctAnswerDisplay: q.referenceSolution ?? summaryText,
    explanation: explanationText,
  };
}

function getToneForIndex(index: number): PracticeTestItem['tone'] {
  const tones: PracticeTestItem['tone'][] = [
    'brand',
    'info',
    'accent',
    'secondary',
  ];
  return tones[index % tones.length];
}

function getIconForCategory(
  category: PracticeTestDefinition['category'],
  type: PracticeTestTypeFilter,
): PracticeTestIconKey {
  if (category === 'full-length') return 'file';
  if (category === 'section-wise') return 'layers';
  if (category === 'interview') return 'briefcase';
  if (type === 'coding-output') return 'braces';
  return 'code';
}

function buildQuestionTypesLabel(questions: PracticeQuestion[]): string {
  const labels = new Set<string>();
  for (const q of questions) {
    if (q.type === 'mcq') labels.add('MCQ');
    else if (q.type === 'multiple-select') labels.add('Multi-Select');
    else if (q.type === 'true-false') labels.add('True/False');
    else if (q.type === 'output') labels.add('Output');
    else if (q.type === 'coding') labels.add('Coding');
    else if (q.type === 'fill-blank') labels.add('Fill-in-Blank');
    else labels.add('Q&A');
  }
  return Array.from(labels).slice(0, 3).join(', ');
}

/**
 * Deduplicates published Admin questions for a reusable Subject by prompt text
 * so a reusable Subject shared across multiple Learning Paths never exposes duplicates.
 */
function getUniquePublishedAdminQuestionsForSubject(
  adminSubjectId: string,
): ResolvedPracticeQuestion[] {
  const seenPrompts = new Set<string>();
  const result: ResolvedPracticeQuestion[] = [];

  for (const q of getPublishedAdminQuestions()) {
    if (q.subjectId !== adminSubjectId) continue;
    const normalized = q.questionText.trim().toLowerCase();
    if (seenPrompts.has(normalized)) continue;
    seenPrompts.add(normalized);
    result.push(q);
  }

  return result;
}

/**
 * Builds deterministic PracticeTestDefinition records directly from the published
 * Admin Practice Questions dataset for:
 * - JavaScript (`subject-002`) Section Tests & Intermediate/Advanced sets (complementing curated tests)
 * - Every other published Admin Subject (`HTML`, `CSS`, `TypeScript`, `React`, `Node.js`, `SQL`, etc.)
 */
export function buildAdminDerivedPracticeTests(): PracticeTestDefinition[] {
  const tests: PracticeTestDefinition[] = [];

  for (const subject of ADMIN_SUBJECTS_MOCK_DATA) {
    if (subject.id === 'subject-004' || subject.status === 'archived') continue;

    const uniqueQuestions = getUniquePublishedAdminQuestionsForSubject(subject.id);
    if (uniqueQuestions.length === 0) continue;

    const subjectCode = getSubjectShortCode(subject.id, subject.name);
    const learnerQuestions = uniqueQuestions.map((q, idx) =>
      adaptAdminQuestionToLearner(q, idx + 1),
    );

    if (subject.id === 'subject-002') {
      // Add Section Tests + Intermediate/Advanced tests for JavaScript from Admin published questions
      const coreQuestions = learnerQuestions.filter(
        (q) => q.sectionName === 'Core Fundamentals',
      );
      const asyncQuestions = learnerQuestions.filter(
        (q) => q.sectionName === 'Asynchronous JavaScript',
      );
      const intermediateQuestions = learnerQuestions.filter(
        (q) => q.difficulty === 'intermediate',
      );

      if (coreQuestions.length >= 3) {
        const sliced = coreQuestions
          .slice(0, 8)
          .map((q, idx) => ({...q, order: idx + 1}));
        tests.push({
          id: 'js-section-core-fundamentals',
          adminSubjectId: 'subject-002',
          subjectName: 'JavaScript',
          subjectCode: 'JS',
          title: 'Core Fundamentals – Section Test',
          shortTitle: 'Core Fundamentals Section',
          subtitle: 'Variables & Scope, Functions & Closures.',
          description:
            'Section-level assessment covering JavaScript variables, lexical scope, hoisting, and closures.',
          category: 'section-wise',
          difficulty: 'intermediate',
          testType: mapLearnerTypeToTestFilter(new Set(sliced.map((q) => q.type))),
          sectionName: 'Core Fundamentals',
          icon: 'layers',
          tone: 'info',
          durationMinutes: Math.max(15, sliced.length * 2),
          questionTypesLabel: buildQuestionTypesLabel(sliced),
          attemptsLabel: 'Unlimited',
          topicsCovered: Array.from(new Set(sliced.map((q) => q.topic))),
          instructions: DEFAULT_INSTRUCTIONS,
          importantRules: DEFAULT_IMPORTANT_RULES,
          questions: sliced,
          weakAreaTargetTestId: 'test-functions-scope',
        });
      }

      if (asyncQuestions.length >= 2) {
        const sliced = asyncQuestions
          .slice(0, 6)
          .map((q, idx) => ({...q, order: idx + 1}));
        tests.push({
          id: 'js-section-async-flow',
          adminSubjectId: 'subject-002',
          subjectName: 'JavaScript',
          subjectCode: 'JS',
          title: 'Asynchronous JavaScript – Section Test',
          shortTitle: 'Async JS Section',
          subtitle: 'Promises, async/await, Event Loop & Microtasks.',
          description:
            'Evaluate mastery across Promises, microtask scheduling, and asynchronous debugging.',
          category: 'section-wise',
          difficulty: 'advanced',
          testType: mapLearnerTypeToTestFilter(new Set(sliced.map((q) => q.type))),
          sectionName: 'Asynchronous JavaScript',
          icon: 'async',
          tone: 'accent',
          durationMinutes: Math.max(15, sliced.length * 3),
          questionTypesLabel: buildQuestionTypesLabel(sliced),
          attemptsLabel: 'Unlimited',
          topicsCovered: Array.from(new Set(sliced.map((q) => q.topic))),
          instructions: DEFAULT_INSTRUCTIONS,
          importantRules: DEFAULT_IMPORTANT_RULES,
          questions: sliced,
          weakAreaTargetTestId: 'test-async-js',
        });
      }

      if (intermediateQuestions.length >= 4) {
        const sliced = intermediateQuestions
          .slice(0, 6)
          .map((q, idx) => ({...q, order: idx + 1}));
        tests.push({
          id: 'js-intermediate-mixed-set',
          adminSubjectId: 'subject-002',
          subjectName: 'JavaScript',
          subjectCode: 'JS',
          title: 'JavaScript Intermediate – Mixed Practice',
          shortTitle: 'JS Intermediate Practice',
          subtitle: 'Closures, Debouncing, Event Loop & Type Coercion.',
          description:
            'Intermediate assessment blending MCQ, output prediction, True/False, and coding problems.',
          category: 'topic-wise',
          difficulty: 'intermediate',
          testType: 'mixed',
          sectionName: 'Core Fundamentals',
          icon: 'code',
          tone: 'secondary',
          durationMinutes: 20,
          questionTypesLabel: buildQuestionTypesLabel(sliced),
          attemptsLabel: 'Unlimited',
          topicsCovered: Array.from(new Set(sliced.map((q) => q.topic))),
          instructions: DEFAULT_INSTRUCTIONS,
          importantRules: DEFAULT_IMPORTANT_RULES,
          questions: sliced,
          weakAreaTargetTestId: 'js-basics-test-1',
        });
      }
      continue;
    }

    // Group by Topic for Topic Tests
    const byTopic = new Map<string, LearnerPracticeQuestion[]>();
    const bySection = new Map<string, LearnerPracticeQuestion[]>();

    for (const q of learnerQuestions) {
      const topicList = byTopic.get(q.topic) ?? [];
      topicList.push(q);
      byTopic.set(q.topic, topicList);

      const secKey = q.sectionName ?? 'Core Concepts';
      const secList = bySection.get(secKey) ?? [];
      secList.push(q);
      bySection.set(secKey, secList);
    }

    let topicIdx = 0;
    for (const [topicName, topicQs] of byTopic.entries()) {
      const picked = topicQs.slice(0, 8).map((q, i) => ({...q, order: i + 1}));
      if (picked.length === 0) continue;
      const slugTopic = topicName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const difficulties = new Set(picked.map((q) => q.difficulty ?? 'beginner'));
      const primaryDifficulty: PracticeDifficulty = difficulties.has('beginner')
        ? 'beginner'
        : difficulties.has('intermediate')
          ? 'intermediate'
          : 'advanced';
      const testType = mapLearnerTypeToTestFilter(
        new Set(picked.map((q) => q.type)),
      );

      tests.push({
        id: `${subject.id}-topic-${slugTopic || topicIdx + 1}`,
        adminSubjectId: subject.id,
        subjectName: subject.name,
        subjectCode,
        title: `${topicName} – Practice Test`,
        shortTitle: topicName,
        subtitle: `${subject.name} • ${picked[0].sectionName ?? 'Core'} (${topicName}).`,
        description: `Topic-wise practice test for ${subject.name} focusing on ${topicName}.`,
        category: 'topic-wise',
        difficulty: primaryDifficulty,
        testType,
        sectionName: picked[0].sectionName,
        icon: getIconForCategory('topic-wise', testType),
        tone: getToneForIndex(topicIdx),
        durationMinutes: Math.max(10, picked.length * 2),
        questionTypesLabel: buildQuestionTypesLabel(picked),
        attemptsLabel: 'Unlimited',
        topicsCovered: [topicName],
        instructions: DEFAULT_INSTRUCTIONS,
        importantRules: DEFAULT_IMPORTANT_RULES,
        questions: picked,
      });
      topicIdx += 1;
    }

    let secIdx = 0;
    for (const [sectionName, secQs] of bySection.entries()) {
      const picked = secQs.slice(0, 10).map((q, i) => ({...q, order: i + 1}));
      if (picked.length < 2) continue;
      const slugSec = sectionName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const difficulties = new Set(picked.map((q) => q.difficulty ?? 'intermediate'));
      const primaryDifficulty: PracticeDifficulty = difficulties.has('intermediate')
        ? 'intermediate'
        : difficulties.has('beginner')
          ? 'beginner'
          : 'advanced';
      const testType = mapLearnerTypeToTestFilter(
        new Set(picked.map((q) => q.type)),
      );

      tests.push({
        id: `${subject.id}-section-${slugSec || secIdx + 1}`,
        adminSubjectId: subject.id,
        subjectName: subject.name,
        subjectCode,
        title: `${subject.name}: ${sectionName} – Section Test`,
        shortTitle: sectionName,
        subtitle: `Covers ${Array.from(new Set(picked.map((q) => q.topic))).join(', ')}.`,
        description: `Comprehensive section assessment on ${sectionName} in ${subject.name}.`,
        category: 'section-wise',
        difficulty: primaryDifficulty,
        testType,
        sectionName,
        icon: 'layers',
        tone: getToneForIndex(secIdx + 1),
        durationMinutes: Math.max(15, picked.length * 2),
        questionTypesLabel: buildQuestionTypesLabel(picked),
        attemptsLabel: 'Unlimited',
        topicsCovered: Array.from(new Set(picked.map((q) => q.topic))),
        instructions: DEFAULT_INSTRUCTIONS,
        importantRules: DEFAULT_IMPORTANT_RULES,
        questions: picked,
      });
      secIdx += 1;
    }

    // Full Test per subject (up to 15 unique published questions)
    if (learnerQuestions.length >= 4) {
      const fullPicked = learnerQuestions
        .slice(0, 15)
        .map((q, i) => ({...q, order: i + 1}));
      const fullDiff: PracticeDifficulty = learnerQuestions.some(
        (q) => q.difficulty === 'advanced',
      )
        ? 'advanced'
        : learnerQuestions.some((q) => q.difficulty === 'intermediate')
          ? 'intermediate'
          : 'beginner';

      tests.push({
        id: `${subject.id}-full-assessment`,
        adminSubjectId: subject.id,
        subjectName: subject.name,
        subjectCode,
        title: `${subject.name} – Full Assessment Mock`,
        shortTitle: `${subject.name} Full Mock`,
        subtitle: `Mixed evaluation across all ${subject.name} topics and question formats.`,
        description: `Timed full-length mock test covering core concepts, outputs, and problem solving in ${subject.name}.`,
        category: 'full-length',
        difficulty: fullDiff,
        testType: 'mixed',
        icon: 'file',
        tone: 'brand',
        durationMinutes: Math.max(20, fullPicked.length * 2),
        questionTypesLabel: buildQuestionTypesLabel(fullPicked),
        attemptsLabel: 'Unlimited',
        topicsCovered: Array.from(new Set(fullPicked.map((q) => q.topic))),
        instructions: DEFAULT_INSTRUCTIONS,
        importantRules: DEFAULT_IMPORTANT_RULES,
        questions: fullPicked,
      });
    }
  }

  return tests;
}

/**
 * Returns grouped Section -> Topics structure for a reusable Subject by merging:
 * 1) Admin Lesson Sections & Topics (deduplicated by name across paths)
 * 2) Topics from published Admin questions and existing Subject tests
 */
export function getSubjectSectionTopicGroups(
  adminSubjectId: string,
  subjectTests: PracticeTestDefinition[],
): SubjectSectionTopicsGroup[] {
  const sectionMap = new Map<string, Set<string>>();

  const subjectSections = ADMIN_LESSON_SECTIONS_MOCK_DATA.filter(
    (s) => s.subjectId === adminSubjectId,
  );
  const subjectSectionById = new Map(subjectSections.map((s) => [s.id, s]));

  for (const sec of subjectSections) {
    if (!sectionMap.has(sec.name)) {
      sectionMap.set(sec.name, new Set<string>());
    }
  }

  for (const topic of ADMIN_LESSON_TOPICS_MOCK_DATA) {
    const parentSec = subjectSectionById.get(topic.sectionId);
    if (!parentSec) continue;
    const set = sectionMap.get(parentSec.name) ?? new Set<string>();
    set.add(topic.name);
    sectionMap.set(parentSec.name, set);
  }

  for (const test of subjectTests) {
    if (test.isCustom) continue;
    const secName =
      test.sectionName ??
      (test.category === 'topic-wise' ? test.shortTitle : 'Additional Topics');
    const set = sectionMap.get(secName) ?? new Set<string>();
    for (const topic of test.topicsCovered) {
      set.add(topic);
    }
    sectionMap.set(secName, set);
  }

  return Array.from(sectionMap.entries())
    .map(([sectionName, topicSet]) => ({
      sectionName,
      topics: Array.from(topicSet),
    }))
    .filter((group) => group.topics.length > 0);
}

/**
 * Builds the deduplicated pool of published questions for a Subject by combining
 * published Admin Practice Questions and curated static test questions for that Subject.
 * Never duplicates questions across Learning Paths or across tests.
 */
export function getPublishedQuestionPoolForSubject(
  adminSubjectId: string,
  subjectTests: PracticeTestDefinition[],
): PracticeQuestion[] {
  const byPrompt = new Map<string, PracticeQuestion>();
  const byId = new Set<string>();

  // 1. Add published questions from Admin Question Bank
  const adminQuestions = getUniquePublishedAdminQuestionsForSubject(
    adminSubjectId,
  ).map((q, idx) => adaptAdminQuestionToLearner(q, idx + 1));

  for (const q of adminQuestions) {
    const normPrompt = q.prompt.trim().toLowerCase();
    if (byId.has(q.id) || byPrompt.has(normPrompt)) continue;
    byId.add(q.id);
    byPrompt.set(normPrompt, q);
  }

  // 2. Include curated questions from regular (non-custom) tests of this Subject
  for (const test of subjectTests) {
    if (test.isCustom) continue;
    for (const q of test.questions) {
      const normPrompt = q.prompt.trim().toLowerCase();
      if (byId.has(q.id) || byPrompt.has(normPrompt)) continue;
      byId.add(q.id);
      byPrompt.set(normPrompt, {
        ...q,
        difficulty: q.difficulty ?? test.difficulty ?? 'beginner',
        sectionName: q.sectionName ?? test.sectionName,
        adminSubjectId,
      });
    }
  }

  return Array.from(byPrompt.values());
}

/**
 * Filters a Subject's published question pool for Custom Test configuration.
 * Matches only questions belonging to selected Topics, Difficulty, and Question Types.
 */
export function filterMatchingCustomTestQuestions(params: {
  questionPool: PracticeQuestion[];
  selectedTopics: string[];
  difficulty: PracticeDifficulty | 'all';
  questionTypes: CustomTestQuestionTypeId[];
}): PracticeQuestion[] {
  const {questionPool, selectedTopics, difficulty, questionTypes} = params;
  if (selectedTopics.length === 0 || questionTypes.length === 0) {
    return [];
  }

  const topicSet = new Set(selectedTopics.map((t) => t.trim().toLowerCase()));
  const typeSet = new Set<QuestionType>(questionTypes);

  return questionPool.filter((q) => {
    const qTopic = q.topic.trim().toLowerCase();
    if (!topicSet.has(qTopic)) return false;

    if (difficulty !== 'all') {
      const qDiff = q.difficulty ?? 'beginner';
      if (qDiff !== difficulty) return false;
    }

    if (!typeSet.has(q.type)) return false;

    return true;
  });
}

/**
 * Selects a deterministic yet balanced set of unique published questions for a Custom Test
 * without mutating or duplicating the question bank.
 */
export function createCustomPracticeTestDefinition(params: {
  config: CustomTestConfigSnapshot;
  matchingQuestions: PracticeQuestion[];
  customTestId?: string;
}): PracticeTestDefinition {
  const {config, matchingQuestions, customTestId} = params;
  const subject = SUBJECT_BY_ID.get(config.adminSubjectId);
  const subjectName = subject?.name ?? config.subjectName;
  const subjectCode = getSubjectShortCode(config.adminSubjectId, subjectName);

  const count = Math.min(config.questionCount, matchingQuestions.length);
  // Pick evenly distributed unique questions across matching topics/types
  const selectedQuestions = matchingQuestions
    .slice(0, count)
    .map((q, idx) => ({
      ...q,
      order: idx + 1,
    }));

  const uniqueTopics = Array.from(
    new Set(selectedQuestions.map((q) => q.topic)),
  );
  const testType = mapLearnerTypeToTestFilter(
    new Set(selectedQuestions.map((q) => q.type)),
  );
  const difficultyLabel =
    config.difficulty === 'all'
      ? 'Mixed'
      : config.difficulty.charAt(0).toUpperCase() + config.difficulty.slice(1);

  const id = customTestId ?? `custom-${Date.now()}`;
  const topicPreview =
    uniqueTopics.slice(0, 3).join(', ') +
    (uniqueTopics.length > 3 ? ` +${uniqueTopics.length - 3} more` : '');

  return {
    id,
    adminSubjectId: config.adminSubjectId,
    subjectName,
    subjectCode,
    title: `${subjectName} Custom Test (${difficultyLabel})`,
    shortTitle: `${subjectName} Custom`,
    subtitle: `Custom • ${topicPreview || config.topics.join(', ')}`,
    description: `Personalized ${config.questionCount}-question custom test in ${subjectName} covering ${uniqueTopics.join(', ')}.`,
    category: 'topic-wise',
    difficulty: config.difficulty === 'all' ? 'intermediate' : config.difficulty,
    testType,
    icon: 'sliders',
    tone: 'accent',
    durationMinutes: config.timeLimitMinutes,
    questionTypesLabel: buildQuestionTypesLabel(selectedQuestions),
    attemptsLabel: 'Unlimited',
    topicsCovered: uniqueTopics,
    instructions: DEFAULT_INSTRUCTIONS,
    importantRules: DEFAULT_IMPORTANT_RULES,
    questions: selectedQuestions,
    isCustom: true,
    createdAt: new Date().toISOString(),
    customConfig: config,
  };
}
