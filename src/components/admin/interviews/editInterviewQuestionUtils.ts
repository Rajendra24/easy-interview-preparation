import {
  INTERVIEW_ANSWER_MAX_LENGTH,
  INTERVIEW_ANSWER_MIN_LENGTH,
  INTERVIEW_QUESTION_TEXT_MAX_LENGTH,
  INTERVIEW_QUESTION_TEXT_MIN_LENGTH,
  INTERVIEW_TAGS_MAX_COUNT,
  getMeaningfulInterviewAnswerLength,
  isValidEstimatedAnswerTime,
} from '@/data/adminInterviewQuestions';
import {isValidLessonHierarchyCombination} from '@/data/adminLessons';
import type {
  AddInterviewQuestionFormData,
  AddInterviewQuestionFormErrors,
} from '@/types/adminInterviewQuestions';

export function cloneInterviewQuestionFormData(
  data: AddInterviewQuestionFormData,
): AddInterviewQuestionFormData {
  return {
    ...data,
    tags: [...data.tags],
  };
}

function areTagListsEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * Deeply compares current Edit Interview Question form state against the
 * loaded/saved baseline to detect unsaved edits reliably.
 */
export function hasInterviewQuestionFormChanged(
  current: AddInterviewQuestionFormData,
  baseline: AddInterviewQuestionFormData,
): boolean {
  return (
    current.categoryId !== baseline.categoryId ||
    current.subcategoryId !== baseline.subcategoryId ||
    current.learningPathId !== baseline.learningPathId ||
    current.subjectId !== baseline.subjectId ||
    current.sectionId !== baseline.sectionId ||
    current.topicId !== baseline.topicId ||
    current.difficulty !== baseline.difficulty ||
    current.status !== baseline.status ||
    current.questionText !== baseline.questionText ||
    current.answer !== baseline.answer ||
    current.estimatedAnswerTime !== baseline.estimatedAnswerTime ||
    current.includeInInterviewPreparation !==
      baseline.includeInInterviewPreparation ||
    current.isFeatured !== baseline.isFeatured ||
    !areTagListsEqual(current.tags, baseline.tags)
  );
}

/**
 * Shared Interview Question validation matching Add Interview Question rules:
 * - All 6 hierarchy fields required + valid parent-child mappings
 * - Question Text: 10-500 meaningful characters
 * - Answer: required & >= 30 meaningful chars for Published / In Review;
 *   incomplete Answer allowed in Draft; max 5,000 chars always
 * - Tags: optional, max 10, no empty tags, no case-insensitive duplicates
 */
export function validateInterviewQuestionForm(
  data: AddInterviewQuestionFormData,
): AddInterviewQuestionFormErrors {
  const nextErrors: AddInterviewQuestionFormErrors = {};

  // 1. Hierarchy Validation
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
  if (!data.difficulty) {
    nextErrors.difficulty = 'Please select a difficulty level.';
  }
  if (!data.status) {
    nextErrors.status = 'Please select a status.';
  }

  const trimmedQuestion = data.questionText.trim();
  if (!trimmedQuestion) {
    nextErrors.questionText = 'Please enter the interview question.';
  } else if (trimmedQuestion.length < INTERVIEW_QUESTION_TEXT_MIN_LENGTH) {
    nextErrors.questionText = `Question text must contain at least ${INTERVIEW_QUESTION_TEXT_MIN_LENGTH} meaningful characters.`;
  } else if (trimmedQuestion.length > INTERVIEW_QUESTION_TEXT_MAX_LENGTH) {
    nextErrors.questionText = `Question text cannot exceed ${INTERVIEW_QUESTION_TEXT_MAX_LENGTH} characters.`;
  }

  // 3. Answer / Explanation Validation (Draft vs Published / In Review policy)
  const rawAnswerLength = data.answer.length;
  const meaningfulAnswerLength = getMeaningfulInterviewAnswerLength(data.answer);
  const enforceCompleteAnswer =
    data.status === 'published' || data.status === 'in_review';

  if (rawAnswerLength > INTERVIEW_ANSWER_MAX_LENGTH) {
    nextErrors.answer = 'The answer cannot exceed 5,000 characters.';
  } else if (enforceCompleteAnswer) {
    if (meaningfulAnswerLength === 0) {
      nextErrors.answer = 'Please enter an answer or explanation.';
    } else if (meaningfulAnswerLength < INTERVIEW_ANSWER_MIN_LENGTH) {
      nextErrors.answer =
        'The answer must contain at least 30 meaningful characters.';
    }
  }

  // 4. Tags & Estimated Answer Time Validation
  if (data.tags.length > INTERVIEW_TAGS_MAX_COUNT) {
    nextErrors.tags = `You can add up to ${INTERVIEW_TAGS_MAX_COUNT} tags maximum.`;
  } else {
    const seen = new Set<string>();
    for (const tag of data.tags) {
      const cleaned = tag.trim();
      if (!cleaned) {
        nextErrors.tags = 'Tags cannot be empty.';
        break;
      }
      const key = cleaned.toLowerCase();
      if (seen.has(key)) {
        nextErrors.tags = 'Duplicate tags are not allowed.';
        break;
      }
      seen.add(key);
    }
  }

  if (
    data.estimatedAnswerTime &&
    !isValidEstimatedAnswerTime(data.estimatedAnswerTime)
  ) {
    nextErrors.estimatedAnswerTime =
      'Please select a valid estimated answer time.';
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

export function formatInterviewDemoUpdatedTimestamp(date = new Date()): string {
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
