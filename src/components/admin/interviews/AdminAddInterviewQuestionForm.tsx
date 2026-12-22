'use client';

import {useId, useMemo, useRef, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  ChevronLeft,
  Clock,
  Database,
  GraduationCap,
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
  ADMIN_INTERVIEW_ESTIMATED_TIME_OPTIONS,
  ADMIN_INTERVIEW_FORM_DIFFICULTY_OPTIONS,
  ADMIN_INTERVIEW_FORM_STATUS_OPTIONS,
  INTERVIEW_ANSWER_MAX_LENGTH,
  INTERVIEW_ANSWER_MIN_LENGTH,
  INTERVIEW_QUESTION_TEXT_MAX_LENGTH,
  INTERVIEW_QUESTION_TEXT_MIN_LENGTH,
  INTERVIEW_TAGS_MAX_COUNT,
  getMeaningfulInterviewAnswerLength,
  isValidEstimatedAnswerTime,
} from '@/data/adminInterviewQuestions';
import {
  ADMIN_LESSON_FORM_CATEGORY_OPTIONS,
  getAddLessonFormHierarchyOptions,
  isValidLessonHierarchyCombination,
} from '@/data/adminLessons';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  AddInterviewQuestionFormData,
  AddInterviewQuestionFormErrors,
  EstimatedAnswerTime,
  InterviewQuestionDifficulty,
} from '@/types/adminInterviewQuestions';
import {AdminInterviewTagInput} from './AdminInterviewTagInput';

const DEMO_SAVE_SUCCESS_MESSAGE =
  'Interview question validated successfully (UI demo — not saved permanently).';

interface AdminAddInterviewQuestionFormProps {
  formData: AddInterviewQuestionFormData;
  onFormDataChange: (
    updater: (
      prev: AddInterviewQuestionFormData,
    ) => AddInterviewQuestionFormData,
  ) => void;
}

export function AdminAddInterviewQuestionForm({
  formData,
  onFormDataChange,
}: AdminAddInterviewQuestionFormProps) {
  const {notify} = useAdminWorkspace();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<AddInterviewQuestionFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryId = useId();
  const subcategoryId = useId();
  const learningPathId = useId();
  const subjectId = useId();
  const sectionId = useId();
  const topicId = useId();
  const difficultyId = useId();
  const statusId = useId();
  const questionTextId = useId();
  const questionTextErrorId = `${questionTextId}-error`;
  const tagsInputId = useId();
  const estimatedTimeId = useId();
  const includePrepId = useId();
  const featuredId = useId();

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

  const requiresCompleteAnswer =
    formData.status === 'published' || formData.status === 'in_review';

  function clearErrorKeys(keys: Array<keyof AddInterviewQuestionFormErrors>) {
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

  // Cascading Hierarchy Handlers — strictly preserve Question Text, Answer, Tags & Additional Info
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

  function validateForm(
    data: AddInterviewQuestionFormData,
  ): AddInterviewQuestionFormErrors {
    const nextErrors: AddInterviewQuestionFormErrors = {};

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
    const meaningfulAnswerLength = getMeaningfulInterviewAnswerLength(
      data.answer,
    );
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

  function focusFirstInvalidField(
    validationErrors: AddInterviewQuestionFormErrors,
  ) {
    const fieldOrder: Array<{
      key: keyof AddInterviewQuestionFormErrors;
      elementId?: string;
      selector?: string;
    }> = [
      {key: 'categoryId', elementId: categoryId},
      {key: 'subcategoryId', elementId: subcategoryId},
      {key: 'learningPathId', elementId: learningPathId},
      {key: 'subjectId', elementId: subjectId},
      {key: 'sectionId', elementId: sectionId},
      {key: 'topicId', elementId: topicId},
      {key: 'difficulty', elementId: difficultyId},
      {key: 'status', elementId: statusId},
      {key: 'questionText', elementId: questionTextId},
      {key: 'answer', selector: 'textarea[name="answer"]'},
      {key: 'tags', elementId: tagsInputId},
      {key: 'estimatedAnswerTime', elementId: estimatedTimeId},
    ];

    requestAnimationFrame(() => {
      for (const entry of fieldOrder) {
        if (!validationErrors[entry.key]) continue;
        const target = entry.elementId
          ? document.getElementById(entry.elementId)
          : entry.selector
            ? formRef.current?.querySelector<HTMLElement>(entry.selector)
            : null;
        if (target && !target.hasAttribute('disabled')) {
          target.focus();
          return;
        }
      }
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSuccessMessage(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      focusFirstInvalidField(validationErrors);
      return;
    }

    setErrors({});
    setSuccessMessage(DEMO_SAVE_SUCCESS_MESSAGE);
    notify(DEMO_SAVE_SUCCESS_MESSAGE);
    setIsSubmitting(false);
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Add Interview Question form"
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

        {/* Row 1: Difficulty Level & Status */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
              >
                <BarChart3 className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <SelectDropdown
                id={difficultyId}
                value={formData.difficulty}
                options={ADMIN_INTERVIEW_FORM_DIFFICULTY_OPTIONS}
                onChange={(val) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    difficulty: val as InterviewQuestionDifficulty,
                  }));
                  clearErrorKeys(['difficulty']);
                }}
                ariaLabel="Difficulty Level"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  errors.difficulty ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.difficulty && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.difficulty}</span>
              </p>
            )}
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
                options={ADMIN_INTERVIEW_FORM_STATUS_OPTIONS}
                onChange={(val) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    status: val as ContentStatus,
                  }));
                  clearErrorKeys(['status', 'answer']);
                }}
                ariaLabel="Question Status"
                align="right"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  errors.status ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {errors.status && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.status}</span>
              </p>
            )}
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
            maxLength={INTERVIEW_QUESTION_TEXT_MAX_LENGTH}
            aria-invalid={errors.questionText ? 'true' : undefined}
            aria-describedby={
              errors.questionText ? questionTextErrorId : undefined
            }
            placeholder="Enter the interview question here..."
            value={formData.questionText}
            onChange={(event) => {
              const clamped = event.target.value.slice(
                0,
                INTERVIEW_QUESTION_TEXT_MAX_LENGTH,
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
              {formData.questionText.length} /{' '}
              {INTERVIEW_QUESTION_TEXT_MAX_LENGTH}
            </span>
          </div>
        </div>
      </DashboardCard>

      {/* Section 3: Answer / Explanation */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            3
          </span>
          <div className="min-w-0">
            <h3 className="inline-flex items-center gap-1 type-h4 text-ink">
              <span>Answer / Explanation</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </h3>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Provide a clear and detailed answer for interview preparation.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <AdminLessonRichTextEditor
            label="Detailed Answer"
            required={requiresCompleteAnswer}
            optionalTag={
              requiresCompleteAnswer ? undefined : '(Optional in Draft)'
            }
            name="answer"
            value={formData.answer}
            error={errors.answer}
            onChange={(nextValue) => {
              const clamped = nextValue.slice(0, INTERVIEW_ANSWER_MAX_LENGTH);
              onFormDataChange((prev) => ({...prev, answer: clamped}));
              clearErrorKeys(['answer']);
            }}
            placeholder="Write a clear and detailed answer. You can include concepts, examples, code (if needed), and key points..."
          />

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <p className="type-caption text-ink-muted">
              {requiresCompleteAnswer
                ? `Minimum ${INTERVIEW_ANSWER_MIN_LENGTH} meaningful characters required for Published or In Review status.`
                : 'Incomplete answers are allowed in Draft; at least 30 meaningful characters are required before Review or Publish.'}
            </p>
            <span className="shrink-0 font-mono type-caption tabular-nums text-ink-muted">
              {formData.answer.length.toLocaleString('en-US')} /{' '}
              {INTERVIEW_ANSWER_MAX_LENGTH.toLocaleString('en-US')}
            </span>
          </div>
        </div>
      </DashboardCard>

      {/* Section 4: Additional Information (Optional) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            4
          </span>
          <h3 className="type-h4 text-ink">
            Additional Information{' '}
            <span className="type-small font-normal text-ink-muted">
              (Optional)
            </span>
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Left: Key Concepts / Tags */}
          <AdminInterviewTagInput
            id={tagsInputId}
            tags={formData.tags}
            error={errors.tags}
            onChange={(nextTags) => {
              onFormDataChange((prev) => ({...prev, tags: nextTags}));
              clearErrorKeys(['tags']);
            }}
          />

          {/* Right: Estimated Answer Time + Preparation & Featured Flags */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label
                htmlFor={estimatedTimeId}
                className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
              >
                <span>Estimated Answer Time</span>
              </label>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
                >
                  <Clock className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <SelectDropdown
                  id={estimatedTimeId}
                  value={formData.estimatedAnswerTime}
                  options={ADMIN_INTERVIEW_ESTIMATED_TIME_OPTIONS}
                  onChange={(val) => {
                    onFormDataChange((prev) => ({
                      ...prev,
                      estimatedAnswerTime: val as EstimatedAnswerTime,
                    }));
                    clearErrorKeys(['estimatedAnswerTime']);
                  }}
                  ariaLabel="Estimated Answer Time"
                  align="right"
                  className="w-full"
                  triggerClassName={[
                    'bg-surface pl-9',
                    errors.estimatedAnswerTime ? 'border-error' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              </div>
              {errors.estimatedAnswerTime && (
                <p
                  role="alert"
                  className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
                >
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.estimatedAnswerTime}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2.5 pt-0.5">
              <label
                htmlFor={includePrepId}
                className="inline-flex items-center gap-2.5 type-small font-medium text-ink cursor-pointer select-none"
              >
                <input
                  id={includePrepId}
                  type="checkbox"
                  checked={formData.includeInInterviewPreparation}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    onFormDataChange((prev) => ({
                      ...prev,
                      includeInInterviewPreparation: checked,
                    }));
                    if (successMessage) setSuccessMessage(null);
                  }}
                  className="h-4 w-4 shrink-0 rounded-sm border-border accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                />
                <span>Include in Interview Preparation</span>
              </label>

              <label
                htmlFor={featuredId}
                className="inline-flex items-center gap-2.5 type-small font-medium text-ink cursor-pointer select-none"
              >
                <input
                  id={featuredId}
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    onFormDataChange((prev) => ({
                      ...prev,
                      isFeatured: checked,
                    }));
                    if (successMessage) setSuccessMessage(null);
                  }}
                  className="h-4 w-4 shrink-0 rounded-sm border-border accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                />
                <span>Mark as Featured</span>
              </label>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Section 5: Form Actions */}
      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <ButtonLink
          href="/admin/interviews"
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
          Back to Interview Questions
        </ButtonLink>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href="/admin/interviews"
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
            disabled={isSubmitting}
            leftIcon={
              <Save
                className="h-icon-sm w-icon-sm"
                strokeWidth={2}
                aria-hidden="true"
              />
            }
            className="w-full sm:w-auto"
          >
            Save Interview Question
          </Button>
        </div>
      </div>
    </form>
  );
}
