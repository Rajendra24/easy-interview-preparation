import {isValidLessonHierarchyCombination} from '@/data/adminLessons';
import {
  MCQ_MAX_OPTIONS,
  MCQ_MIN_OPTIONS,
  MULTI_SELECT_MAX_OPTIONS,
  MULTI_SELECT_MIN_OPTIONS,
  QUESTION_EXPLANATION_MAX_LENGTH,
  QUESTION_TEXT_MAX_LENGTH,
  QUESTION_TEXT_MIN_LENGTH,
} from '@/data/adminPracticeQuestions';
import type {
  CodingTestCase,
  EditPracticeQuestionFormData,
  EditPracticeQuestionFormErrors,
  QuestionOption,
} from '@/types/adminPracticeQuestions';

function areOptionListsEqual(a: QuestionOption[], b: QuestionOption[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (
      a[i].id !== b[i].id ||
      a[i].text !== b[i].text ||
      a[i].isCorrect !== b[i].isCorrect
    ) {
      return false;
    }
  }
  return true;
}

function areTestCaseListsEqual(
  a: CodingTestCase[],
  b: CodingTestCase[],
): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (
      a[i].id !== b[i].id ||
      a[i].input !== b[i].input ||
      a[i].expectedOutput !== b[i].expectedOutput
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Deeply compares current form values against the saved baseline without
 * triggering false dirty states from object or array references.
 */
export function hasPracticeQuestionFormChanged(
  current: EditPracticeQuestionFormData,
  baseline: EditPracticeQuestionFormData,
): boolean {
  if (
    current.categoryId !== baseline.categoryId ||
    current.subcategoryId !== baseline.subcategoryId ||
    current.learningPathId !== baseline.learningPathId ||
    current.subjectId !== baseline.subjectId ||
    current.sectionId !== baseline.sectionId ||
    current.topicId !== baseline.topicId ||
    current.questionType !== baseline.questionType ||
    current.difficulty !== baseline.difficulty ||
    current.status !== baseline.status ||
    current.questionText !== baseline.questionText ||
    current.explanation !== baseline.explanation
  ) {
    return true;
  }

  switch (current.questionType) {
    case 'mcq':
      return !areOptionListsEqual(current.mcqOptions, baseline.mcqOptions);
    case 'multiple_select':
      return !areOptionListsEqual(
        current.multiSelectOptions,
        baseline.multiSelectOptions,
      );
    case 'true_false':
      return current.trueFalseAnswer !== baseline.trueFalseAnswer;
    case 'coding':
      return (
        current.codingLanguage !== baseline.codingLanguage ||
        current.starterCode !== baseline.starterCode ||
        current.referenceSolution !== baseline.referenceSolution ||
        !areTestCaseListsEqual(current.testCases, baseline.testCases)
      );
    case 'output_based':
      return (
        current.outputLanguage !== baseline.outputLanguage ||
        current.codeSnippet !== baseline.codeSnippet ||
        current.expectedOutput !== baseline.expectedOutput
      );
  }
}

export function clonePracticeQuestionFormData(
  data: EditPracticeQuestionFormData,
): EditPracticeQuestionFormData {
  return {
    ...data,
    mcqOptions: data.mcqOptions.map((opt) => ({...opt})),
    multiSelectOptions: data.multiSelectOptions.map((opt) => ({...opt})),
    testCases: data.testCases.map((tc) => ({...tc})),
  };
}

/**
 * Validates the Edit Practice Question form using the exact same rules as
 * Add Practice Question (validates only the active Question Type).
 */
export function validateEditPracticeQuestionForm(
  data: EditPracticeQuestionFormData,
): EditPracticeQuestionFormErrors {
  const nextErrors: EditPracticeQuestionFormErrors = {};

  // 1. Hierarchy Validation (all 6 required + strict parent-child mapping)
  if (!data.categoryId) {
    nextErrors.categoryId = 'Please select a category.';
  }
  if (!data.subcategoryId) {
    nextErrors.subcategoryId = 'Please select a subcategory.';
  }
  if (!data.learningPathId) {
    nextErrors.learningPathId = 'Please select a learning path.';
  }
  if (!data.subjectId) {
    nextErrors.subjectId = 'Please select a subject.';
  }
  if (!data.sectionId) {
    nextErrors.sectionId = 'Please select a section.';
  }
  if (!data.topicId) {
    nextErrors.topicId = 'Please select a topic.';
  } else if (
    data.categoryId &&
    data.subcategoryId &&
    data.learningPathId &&
    data.subjectId &&
    data.sectionId &&
    !isValidLessonHierarchyCombination({
      categoryId: data.categoryId,
      subcategoryId: data.subcategoryId,
      learningPathId: data.learningPathId,
      subjectId: data.subjectId,
      sectionId: data.sectionId,
      topicId: data.topicId,
    })
  ) {
    nextErrors.topicId =
      'Selected hierarchy combination is invalid. Please reselect.';
  }

  // 2. Question Details Validation
  if (!data.questionType) {
    nextErrors.questionType = 'Please select a question type.';
  }
  if (!data.difficulty) {
    nextErrors.difficulty = 'Please select a difficulty level.';
  }
  if (!data.status) {
    nextErrors.status = 'Please select a status.';
  }

  const trimmedQuestion = data.questionText.trim();
  if (!trimmedQuestion) {
    nextErrors.questionText = 'Please enter the question text.';
  } else if (trimmedQuestion.length < QUESTION_TEXT_MIN_LENGTH) {
    nextErrors.questionText = `Question text must be at least ${QUESTION_TEXT_MIN_LENGTH} meaningful characters.`;
  } else if (trimmedQuestion.length > QUESTION_TEXT_MAX_LENGTH) {
    nextErrors.questionText = `Question text must be ${QUESTION_TEXT_MAX_LENGTH} characters or fewer.`;
  }

  // 3. Active Question Type Validation (matches Add Practice Question Draft policy)
  const requiresCompleteAnswerKey =
    data.status === 'published' || data.status === 'in_review';

  switch (data.questionType) {
    case 'mcq': {
      if (
        data.mcqOptions.length < MCQ_MIN_OPTIONS ||
        data.mcqOptions.length > MCQ_MAX_OPTIONS
      ) {
        nextErrors.mcqOptions = `Provide between ${MCQ_MIN_OPTIONS} and ${MCQ_MAX_OPTIONS} answer options.`;
      } else if (data.mcqOptions.some((opt) => !opt.text.trim())) {
        nextErrors.mcqOptions = 'All MCQ answer options must contain text.';
      }

      const correctCount = data.mcqOptions.filter(
        (opt) => opt.isCorrect,
      ).length;
      if (correctCount !== 1) {
        nextErrors.mcqCorrect = 'Select exactly one correct answer option.';
      }
      break;
    }

    case 'multiple_select': {
      if (
        data.multiSelectOptions.length < MULTI_SELECT_MIN_OPTIONS ||
        data.multiSelectOptions.length > MULTI_SELECT_MAX_OPTIONS
      ) {
        nextErrors.multiSelectOptions = `Provide between ${MULTI_SELECT_MIN_OPTIONS} and ${MULTI_SELECT_MAX_OPTIONS} answer options.`;
      } else if (data.multiSelectOptions.some((opt) => !opt.text.trim())) {
        nextErrors.multiSelectOptions =
          'All Multiple Select options must contain text.';
      }

      const correctCount = data.multiSelectOptions.filter(
        (opt) => opt.isCorrect,
      ).length;
      if (correctCount < 2) {
        nextErrors.multiSelectCorrect =
          'Select at least two correct answers.';
      } else if (correctCount >= data.multiSelectOptions.length) {
        nextErrors.multiSelectCorrect =
          'At least one option must remain incorrect.';
      }
      break;
    }

    case 'true_false': {
      if (data.trueFalseAnswer !== 'true' && data.trueFalseAnswer !== 'false') {
        nextErrors.trueFalseAnswer =
          'Select either True or False as the correct answer.';
      }
      break;
    }

    case 'coding': {
      if (!data.codingLanguage) {
        nextErrors.codingLanguage = 'Please select a programming language.';
      }
      if (requiresCompleteAnswerKey && !data.referenceSolution.trim()) {
        nextErrors.referenceSolution =
          'Please provide a reference solution before publishing or sending for review.';
      }
      if (
        data.testCases.some(
          (tc) => !tc.input.trim() || !tc.expectedOutput.trim(),
        )
      ) {
        nextErrors.testCases =
          'Each added test case must include both an Input and Expected Output (or remove empty test cases).';
      }
      break;
    }

    case 'output_based': {
      if (!data.outputLanguage) {
        nextErrors.outputLanguage = 'Please select a programming language.';
      }
      if (!data.codeSnippet.trim()) {
        nextErrors.codeSnippet =
          'Please enter the code snippet for this Output Based question.';
      }
      if (requiresCompleteAnswerKey && !data.expectedOutput.trim()) {
        nextErrors.expectedOutput =
          'Please enter the expected output before publishing or sending for review.';
      }
      break;
    }
  }

  // 4. Explanation (Optional, max 1,000 chars)
  if (data.explanation.trim().length > QUESTION_EXPLANATION_MAX_LENGTH) {
    nextErrors.explanation = `Explanation must be ${QUESTION_EXPLANATION_MAX_LENGTH.toLocaleString('en-US')} characters or fewer.`;
  }

  return nextErrors;
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatDemoUpdatedTimestamp(date = new Date()): string {
  const month = SHORT_MONTHS[date.getMonth()];
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = String(hours24 % 12 === 0 ? 12 : hours24 % 12).padStart(
    2,
    '0',
  );
  return `${month} ${day}, ${year}, ${hours12}:${minutes} ${ampm}`;
}
