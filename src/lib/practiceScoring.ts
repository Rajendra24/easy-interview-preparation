import type {
  EvaluatedQuestionResult,
  PracticeQuestion,
  PracticeTestDefinition,
  QuestionAnswerValue,
  TestResult,
  TopicPerformanceItem,
} from '@/types/practice';

export function isQuestionAnswered(value: QuestionAnswerValue | undefined): boolean {
  if (value === undefined) return false;
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value.trim().length > 0;
}

export function getTotalMarks(test: PracticeTestDefinition): number {
  return test.questions.reduce((sum, q) => sum + q.marks, 0);
}

function formatOptionSelection(
  question: PracticeQuestion,
  optionIds: string[],
): string {
  if (optionIds.length === 0) return 'Not Answered';
  const labels = optionIds
    .map((id) => {
      const match = question.options?.find((opt) => opt.id === id);
      return match ? `${match.label}. ${match.text}` : id;
    })
    .filter(Boolean);
  return labels.join(', ');
}

export function evaluateQuestion(
  question: PracticeQuestion,
  rawAnswer: QuestionAnswerValue | undefined,
  codingPassed?: boolean,
): EvaluatedQuestionResult {
  const answered = isQuestionAnswered(rawAnswer);

  if (!answered || rawAnswer === undefined) {
    return {
      questionId: question.id,
      order: question.order,
      topic: question.topic,
      type: question.type,
      marks: question.marks,
      earnedMarks: 0,
      status: 'skipped',
      userAnswer: null,
      userAnswerDisplay: 'Skipped (No answer selected)',
      correctAnswerDisplay: question.correctAnswerDisplay,
    };
  }

  let isCorrect = false;
  let userAnswerDisplay = '';

  if (
    question.type === 'mcq' ||
    question.type === 'output' ||
    question.type === 'true-false'
  ) {
    const selected = typeof rawAnswer === 'string' ? rawAnswer : rawAnswer[0] ?? '';
    isCorrect = selected === question.correctOptionId;
    userAnswerDisplay = formatOptionSelection(question, selected ? [selected] : []);
  } else if (question.type === 'multiple-select') {
    const selected = Array.isArray(rawAnswer) ? [...rawAnswer].sort() : [rawAnswer];
    const expected = [...(question.correctOptionIds ?? [])].sort();
    isCorrect =
      selected.length === expected.length &&
      selected.every((val, idx) => val === expected[idx]);
    userAnswerDisplay = formatOptionSelection(question, selected);
  } else if (question.type === 'fill-blank') {
    const typed = typeof rawAnswer === 'string' ? rawAnswer.trim() : '';
    const normalizedTyped = typed.toLowerCase();
    isCorrect = (question.acceptedAnswers ?? []).some(
      (accepted) => accepted.trim().toLowerCase() === normalizedTyped,
    );
    userAnswerDisplay = typed;
  } else if (question.type === 'coding') {
    const typed = typeof rawAnswer === 'string' ? rawAnswer.trim() : '';
    if (typeof codingPassed === 'boolean') {
      isCorrect = codingPassed;
    } else {
      const lowered = typed.toLowerCase();
      const keywords = question.expectedKeywords ?? [];
      isCorrect =
        typed.length >= 10 &&
        (keywords.length === 0 ||
          keywords.some((kw) => lowered.includes(kw.toLowerCase())));
    }
    userAnswerDisplay = typed;
  } else {
    // interview-qa: evaluate against expected domain keywords for static mock grading
    const typed = typeof rawAnswer === 'string' ? rawAnswer.trim() : '';
    const lowered = typed.toLowerCase();
    const keywords = question.expectedKeywords ?? [];
    isCorrect =
      typed.length >= 10 &&
      (keywords.length === 0 ||
        keywords.some((kw) => lowered.includes(kw.toLowerCase())));
    userAnswerDisplay = typed;
  }

  return {
    questionId: question.id,
    order: question.order,
    topic: question.topic,
    type: question.type,
    marks: question.marks,
    earnedMarks: isCorrect ? question.marks : 0,
    status: isCorrect ? 'correct' : 'incorrect',
    userAnswer: rawAnswer,
    userAnswerDisplay,
    correctAnswerDisplay: question.correctAnswerDisplay,
  };
}

export function buildTestResult(params: {
  test: PracticeTestDefinition;
  attemptNumber: number;
  answers: Record<string, QuestionAnswerValue>;
  codingPassed?: Record<string, boolean>;
  timeTakenSeconds: number;
  submittedAt: string;
}): TestResult {
  const {
    test,
    attemptNumber,
    answers,
    codingPassed,
    timeTakenSeconds,
    submittedAt,
  } = params;

  const questionResults = test.questions.map((question) =>
    evaluateQuestion(
      question,
      answers[question.id],
      codingPassed?.[question.id],
    ),
  );

  const totalQuestions = test.questions.length;
  const totalMarks = getTotalMarks(test);
  const scoredMarks = questionResults.reduce((sum, item) => sum + item.earnedMarks, 0);
  const correctCount = questionResults.filter((item) => item.status === 'correct').length;
  const incorrectCount = questionResults.filter((item) => item.status === 'incorrect').length;
  const skippedCount = questionResults.filter((item) => item.status === 'skipped').length;
  const percentage =
    totalMarks > 0 ? Math.round((scoredMarks / totalMarks) * 100) : 0;

  const performanceLabel: TestResult['performanceLabel'] =
    percentage >= 80
      ? 'Excellent'
      : percentage >= 60
        ? 'Good Progress'
        : 'Needs Practice';

  // Preserve the test's declared topic ordering
  const topicBuckets = new Map<string, {correct: number; total: number}>();
  for (const topic of test.topicsCovered) {
    topicBuckets.set(topic, {correct: 0, total: 0});
  }
  for (const result of questionResults) {
    const bucket = topicBuckets.get(result.topic) ?? {correct: 0, total: 0};
    bucket.total += 1;
    if (result.status === 'correct') {
      bucket.correct += 1;
    }
    topicBuckets.set(result.topic, bucket);
  }

  const topicPerformance: TopicPerformanceItem[] = Array.from(topicBuckets.entries())
    .filter(([, stats]) => stats.total > 0)
    .map(([topic, stats]) => ({
      topic,
      correctCount: stats.correct,
      totalCount: stats.total,
      percentage: Math.round((stats.correct / stats.total) * 100),
    }));

  const weakTopics = topicPerformance
    .filter((item) => item.percentage < 75)
    .map((item) => item.topic);

  const insights: string[] = [
    `You scored ${percentage}% (${scoredMarks} out of ${totalMarks}).`,
    percentage >= 80
      ? 'You have a strong understanding of core concepts.'
      : percentage >= 60
        ? 'You have a solid foundation — reviewing missed questions will boost accuracy.'
        : 'Revise the lesson explanations below before attempting this test again.',
    weakTopics.length > 0
      ? `Focus more on ${weakTopics.slice(0, 2).join(' and ')}.`
      : 'Great consistency across all topics covered in this test.',
  ];

  return {
    testId: test.id,
    attemptNumber,
    submittedAt,
    totalQuestions,
    totalMarks,
    scoredMarks,
    percentage,
    correctCount,
    incorrectCount,
    skippedCount,
    timeTakenSeconds,
    performanceLabel,
    topicPerformance,
    weakTopics,
    insights,
    questionResults,
  };
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatSubmissionTimestamp(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
