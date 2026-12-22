'use client';

import {useId, useMemo, useRef, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  ChevronLeft,
  Database,
  GraduationCap,
  HelpCircle,
  Layers,
  Monitor,
  Save,
  Tag,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AdminLessonRichTextEditor} from '@/components/admin/lessons/AdminLessonRichTextEditor';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_LESSON_FORM_CATEGORY_OPTIONS,
  getAddLessonFormHierarchyOptions,
  isValidLessonHierarchyCombination,
} from '@/data/adminLessons';
import {
  ADMIN_QUESTION_FORM_DIFFICULTY_OPTIONS,
  ADMIN_QUESTION_FORM_STATUS_OPTIONS,
  ADMIN_QUESTION_FORM_TYPE_OPTIONS,
  MCQ_MAX_OPTIONS,
  MCQ_MIN_OPTIONS,
  MULTI_SELECT_MAX_OPTIONS,
  MULTI_SELECT_MIN_OPTIONS,
  QUESTION_EXPLANATION_MAX_LENGTH,
  QUESTION_TEXT_MAX_LENGTH,
  QUESTION_TEXT_MIN_LENGTH,
} from '@/data/adminPracticeQuestions';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  AddPracticeQuestionFormData,
  AddPracticeQuestionFormErrors,
  PracticeQuestionDifficulty,
  PracticeQuestionType,
} from '@/types/adminPracticeQuestions';
import {AdminAddPracticeQuestionAnswerConfig} from './AdminAddPracticeQuestionAnswerConfig';

const DEMO_SAVE_SUCCESS_MESSAGE =
  'Question validated successfully (UI demo — not saved permanently).';

interface AdminAddPracticeQuestionFormProps {
  formData: AddPracticeQuestionFormData;
  onFormDataChange: (
    updater: (prev: AddPracticeQuestionFormData) => AddPracticeQuestionFormData,
  ) => void;
}

export function AdminAddPracticeQuestionForm({
  formData,
  onFormDataChange,
}: AdminAddPracticeQuestionFormProps) {
  const {notify} = useAdminWorkspace();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<AddPracticeQuestionFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const categoryId = useId();
  const subcategoryId = useId();
  const learningPathId = useId();
  const subjectId = useId();
  const sectionId = useId();
  const topicId = useId();
  const questionTypeId = useId();
  const difficultyId = useId();
  const statusId = useId();
  const questionTextId = useId();
  const questionTextErrorId = `${questionTextId}-error`;

  const hierarchyOptions = useMemo(
    () =>
      getAddLessonFormHierarchyOptions({
        categoryId: formData.categoryId,
        subcategoryId: formData.subcategoryId,
        learningPathId: formData.learningPathId,
        subjectId: formData.subjectId,
        sectionId: formData.sectionId,
      }),
    [
      formData.categoryId,
      formData.subcategoryId,
      formData.learningPathId,
      formData.subjectId,
      formData.sectionId,
    ],
  );

  function clearErrorKeys(keys: Array<keyof AddPracticeQuestionFormErrors>) {
    setErrors((prev) => {
      let changed = false;
      const next = {...prev};
      for (const key of keys) {
        if (next[key] !== undefined) {
          next[key] = undefined;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    if (successMessage) setSuccessMessage(null);
  }

  // Cascading Hierarchy Handlers (preserve Question Details, Answer Options, and Explanation)
  function handleCategoryChange(nextCategoryId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      categoryId: nextCategoryId,
      subcategoryId: '',
      learningPathId: '',
      subjectId: '',
      sectionId: '',
      topicId: '',
    }));
    clearErrorKeys([
      'categoryId',
      'subcategoryId',
      'learningPathId',
      'subjectId',
      'sectionId',
      'topicId',
    ]);
  }

  function handleSubcategoryChange(nextSubcategoryId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      subcategoryId: nextSubcategoryId,
      learningPathId: '',
      subjectId: '',
      sectionId: '',
      topicId: '',
    }));
    clearErrorKeys([
      'subcategoryId',
      'learningPathId',
      'subjectId',
      'sectionId',
      'topicId',
    ]);
  }

  function handleLearningPathChange(nextLearningPathId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      learningPathId: nextLearningPathId,
      subjectId: '',
      sectionId: '',
      topicId: '',
    }));
    clearErrorKeys(['learningPathId', 'subjectId', 'sectionId', 'topicId']);
  }

  function handleSubjectChange(nextSubjectId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      subjectId: nextSubjectId,
      sectionId: '',
      topicId: '',
    }));
    clearErrorKeys(['subjectId', 'sectionId', 'topicId']);
  }

  function handleSectionChange(nextSectionId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      sectionId: nextSectionId,
      topicId: '',
    }));
    clearErrorKeys(['sectionId', 'topicId']);
  }

  function handleTopicChange(nextTopicId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      topicId: nextTopicId,
    }));
    clearErrorKeys(['topicId']);
  }

  function handleQuestionTypeChange(nextType: PracticeQuestionType) {
    onFormDataChange((prev) => ({
      ...prev,
      questionType: nextType,
    }));
    clearErrorKeys([
      'questionType',
      'mcqOptions',
      'mcqCorrect',
      'multiSelectOptions',
      'multiSelectCorrect',
      'trueFalseAnswer',
      'codingLanguage',
      'referenceSolution',
      'testCases',
      'outputLanguage',
      'codeSnippet',
      'expectedOutput',
    ]);
  }

  function validateForm(
    data: AddPracticeQuestionFormData,
  ): AddPracticeQuestionFormErrors {
    const nextErrors: AddPracticeQuestionFormErrors = {};

    // 1. Hierarchy Validation (all 6 required + strict parent-child validation)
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

    // 3. Active Question Type Validation (never validates inactive type drafts)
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

    // 4. Explanation (optional, max 1,000 chars)
    if (data.explanation.trim().length > QUESTION_EXPLANATION_MAX_LENGTH) {
      nextErrors.explanation = `Explanation must be ${QUESTION_EXPLANATION_MAX_LENGTH.toLocaleString('en-US')} characters or fewer.`;
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      requestAnimationFrame(() => {
        const firstInvalid = formRef.current?.querySelector<HTMLElement>(
          '[aria-invalid="true"]',
        );
        firstInvalid?.focus();
      });
      return;
    }

    setErrors({});
    setSuccessMessage(DEMO_SAVE_SUCCESS_MESSAGE);
    notify(DEMO_SAVE_SUCCESS_MESSAGE);
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Add Practice Question form"
      className="flex flex-col gap-5 lg:col-span-8"
    >
      {successMessage && (
        <AlertBanner tone="success" message={successMessage} />
      )}

      {/* Section 1: Select Content Hierarchy */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            1
          </span>
          <div className="min-w-0">
            <h3 className="inline-flex items-center gap-1 type-h4 text-ink">
              <span>Select Content Hierarchy</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </h3>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Choose the category, learning path, subject, section and topic for
              this question.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Category */}
          <div className="flex flex-col">
            <label
              htmlFor={categoryId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Category</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
              >
                <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={categoryId}
                value={formData.categoryId}
                options={ADMIN_LESSON_FORM_CATEGORY_OPTIONS}
                onChange={handleCategoryChange}
                placeholder="Select Category"
                ariaLabel="Category"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.categoryId ? 'font-normal text-ink-muted' : '',
                  errors.categoryId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.categoryId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.categoryId}</span>
              </p>
            )}
          </div>

          {/* Subcategory */}
          <div className="flex flex-col">
            <label
              htmlFor={subcategoryId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Subcategory</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                  !formData.categoryId ? 'text-ink-muted' : 'text-ink-secondary',
                ].join(' ')}
              >
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={subcategoryId}
                value={formData.subcategoryId}
                options={hierarchyOptions.subcategories}
                onChange={handleSubcategoryChange}
                disabled={
                  !formData.categoryId ||
                  hierarchyOptions.subcategories.length === 0
                }
                placeholder={
                  formData.categoryId &&
                  hierarchyOptions.subcategories.length === 0
                    ? 'No subcategories available'
                    : 'Select Subcategory'
                }
                ariaLabel="Subcategory"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.subcategoryId ? 'font-normal text-ink-muted' : '',
                  errors.subcategoryId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.subcategoryId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.subcategoryId}</span>
              </p>
            )}
          </div>

          {/* Learning Path */}
          <div className="flex flex-col">
            <label
              htmlFor={learningPathId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Learning Path</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                  !formData.subcategoryId
                    ? 'text-ink-muted'
                    : 'text-ink-secondary',
                ].join(' ')}
              >
                <Monitor className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={learningPathId}
                value={formData.learningPathId}
                options={hierarchyOptions.learningPaths}
                onChange={handleLearningPathChange}
                disabled={
                  !formData.subcategoryId ||
                  hierarchyOptions.learningPaths.length === 0
                }
                placeholder={
                  formData.subcategoryId &&
                  hierarchyOptions.learningPaths.length === 0
                    ? 'No learning paths available'
                    : 'Select Learning Path'
                }
                ariaLabel="Learning Path"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.learningPathId ? 'font-normal text-ink-muted' : '',
                  errors.learningPathId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.learningPathId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.learningPathId}</span>
              </p>
            )}
          </div>

          {/* Subject */}
          <div className="flex flex-col">
            <label
              htmlFor={subjectId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Subject</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                  !formData.learningPathId
                    ? 'text-ink-muted'
                    : 'text-ink-secondary',
                ].join(' ')}
              >
                <Database className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={subjectId}
                value={formData.subjectId}
                options={hierarchyOptions.subjects}
                onChange={handleSubjectChange}
                disabled={
                  !formData.learningPathId ||
                  hierarchyOptions.subjects.length === 0
                }
                placeholder={
                  formData.learningPathId &&
                  hierarchyOptions.subjects.length === 0
                    ? 'No mapped subjects'
                    : 'Select Subject'
                }
                ariaLabel="Subject"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.subjectId ? 'font-normal text-ink-muted' : '',
                  errors.subjectId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.subjectId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.subjectId}</span>
              </p>
            )}
          </div>

          {/* Section */}
          <div className="flex flex-col">
            <label
              htmlFor={sectionId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Section</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                  !formData.subjectId ? 'text-ink-muted' : 'text-ink-secondary',
                ].join(' ')}
              >
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={sectionId}
                value={formData.sectionId}
                options={hierarchyOptions.sections}
                onChange={handleSectionChange}
                disabled={
                  !formData.subjectId || hierarchyOptions.sections.length === 0
                }
                placeholder={
                  formData.subjectId && hierarchyOptions.sections.length === 0
                    ? 'No sections available'
                    : 'Select Section'
                }
                ariaLabel="Section"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.sectionId ? 'font-normal text-ink-muted' : '',
                  errors.sectionId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.sectionId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.sectionId}</span>
              </p>
            )}
          </div>

          {/* Topic */}
          <div className="flex flex-col">
            <label
              htmlFor={topicId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Topic</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                  !formData.sectionId ? 'text-ink-muted' : 'text-ink-secondary',
                ].join(' ')}
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <SelectDropdown
                id={topicId}
                value={formData.topicId}
                options={hierarchyOptions.topics}
                onChange={handleTopicChange}
                disabled={
                  !formData.sectionId || hierarchyOptions.topics.length === 0
                }
                placeholder={
                  formData.sectionId && hierarchyOptions.topics.length === 0
                    ? 'No topics available'
                    : 'Select Topic'
                }
                ariaLabel="Topic"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  !formData.topicId ? 'font-normal text-ink-muted' : '',
                  errors.topicId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.topicId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.topicId}</span>
              </p>
            )}
          </div>
        </div>
      </DashboardCard>

      {/* Section 2: Question Details */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            2
          </span>
          <h3 className="type-h4 text-ink">Question Details</h3>
        </div>

        {/* Row 1: Question Type, Difficulty Level, Status */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Question Type */}
          <div className="flex flex-col">
            <label
              htmlFor={questionTypeId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Question Type</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
              >
                <HelpCircle className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <SelectDropdown
                id={questionTypeId}
                value={formData.questionType}
                options={ADMIN_QUESTION_FORM_TYPE_OPTIONS}
                onChange={(val) =>
                  handleQuestionTypeChange(val as PracticeQuestionType)
                }
                ariaLabel="Question Type"
                align="left"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>

          {/* Difficulty Level */}
          <div className="flex flex-col">
            <label
              htmlFor={difficultyId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Difficulty Level</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand-secondary-text"
              >
                <BarChart3 className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <SelectDropdown
                id={difficultyId}
                value={formData.difficulty}
                options={ADMIN_QUESTION_FORM_DIFFICULTY_OPTIONS}
                onChange={(val) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    difficulty: val as PracticeQuestionDifficulty,
                  }));
                  clearErrorKeys(['difficulty']);
                }}
                ariaLabel="Difficulty Level"
                align="left"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label
              htmlFor={statusId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Status</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
              >
                <Tag className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <SelectDropdown
                id={statusId}
                value={formData.status}
                options={ADMIN_QUESTION_FORM_STATUS_OPTIONS}
                onChange={(val) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    status: val as ContentStatus,
                  }));
                  clearErrorKeys([
                    'status',
                    'referenceSolution',
                    'expectedOutput',
                  ]);
                }}
                ariaLabel="Question Status"
                align="right"
                className="w-full"
                triggerClassName="bg-surface pl-9"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Full-Width Question Text */}
        <div className="mt-5 flex flex-col">
          <label
            htmlFor={questionTextId}
            className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
          >
            <span>Question Text</span>
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>

          <textarea
            id={questionTextId}
            name="questionText"
            rows={4}
            maxLength={QUESTION_TEXT_MAX_LENGTH}
            aria-invalid={errors.questionText ? 'true' : undefined}
            aria-describedby={
              errors.questionText ? questionTextErrorId : undefined
            }
            placeholder="Enter the question here..."
            value={formData.questionText}
            onChange={(event) => {
              const clamped = event.target.value.slice(
                0,
                QUESTION_TEXT_MAX_LENGTH,
              );
              onFormDataChange((prev) => ({...prev, questionText: clamped}));
              clearErrorKeys(['questionText']);
            }}
            className={[
              'w-full resize-y rounded-control border bg-surface px-3.5 py-3 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              errors.questionText
                ? 'border-error focus-visible:ring-error'
                : 'border-border hover:border-brand/50',
            ].join(' ')}
          />

          <div className="mt-hint-gap flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              {errors.questionText && (
                <p
                  id={questionTextErrorId}
                  role="alert"
                  className="inline-flex items-center gap-1 type-caption text-error-text"
                >
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.questionText}</span>
                </p>
              )}
            </div>
            <span className="shrink-0 font-mono type-caption tabular-nums text-ink-muted">
              {formData.questionText.length} / {QUESTION_TEXT_MAX_LENGTH}
            </span>
          </div>
        </div>
      </DashboardCard>

      {/* Section 3: Dynamic Answer Configuration */}
      <AdminAddPracticeQuestionAnswerConfig
        formData={formData}
        errors={errors}
        onUpdateForm={onFormDataChange}
        onClearErrorKeys={clearErrorKeys}
      />

      {/* Section 4: Explanation (Optional) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            4
          </span>
          <h3 className="type-h4 text-ink">
            Explanation{' '}
            <span className="type-small font-normal text-ink-muted">
              (Optional)
            </span>
          </h3>
        </div>

        <div className="mt-4">
          <AdminLessonRichTextEditor
            label="Explanation"
            optionalTag="(Optional)"
            name="explanation"
            value={formData.explanation}
            error={errors.explanation}
            onChange={(nextValue) => {
              const clamped = nextValue.slice(
                0,
                QUESTION_EXPLANATION_MAX_LENGTH,
              );
              onFormDataChange((prev) => ({...prev, explanation: clamped}));
              clearErrorKeys(['explanation']);
            }}
            placeholder="Explain why the answer is correct (e.g., concept, example or reference)..."
          />

          <div className="mt-1.5 flex justify-end">
            <span className="font-mono type-caption tabular-nums text-ink-muted">
              {formData.explanation.length.toLocaleString('en-US')} /{' '}
              {QUESTION_EXPLANATION_MAX_LENGTH.toLocaleString('en-US')}
            </span>
          </div>
        </div>
      </DashboardCard>

      {/* Section 5: Form Actions */}
      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <ButtonLink
          href="/admin/questions"
          variant="secondary"
          size="md"
          leftIcon={
            <ChevronLeft
              className="h-icon-sm w-icon-sm"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
          className="w-full sm:w-auto"
        >
          Back to Questions
        </ButtonLink>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href="/admin/questions"
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            Cancel
          </ButtonLink>

          <Button
            type="submit"
            variant="primary"
            size="md"
            leftIcon={
              <Save
                className="h-icon-sm w-icon-sm"
                strokeWidth={2}
                aria-hidden="true"
              />
            }
            className="w-full sm:w-auto"
          >
            Save Question
          </Button>
        </div>
      </div>
    </form>
  );
}
