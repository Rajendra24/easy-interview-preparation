'use client';

import {useId, useMemo, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  Clock,
  Database,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  Link2,
  Monitor,
  PlayCircle,
  Save,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {FormField} from '@/components/ui/FormField';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ADMIN_CATEGORY_STATUS_OPTIONS} from '@/data/adminCategoryForm';
import {
  ADMIN_LESSONS_MOCK_DATA,
  ADMIN_LESSON_FORM_CATEGORY_OPTIONS,
  LESSON_DESCRIPTION_MAX_LENGTH,
  LESSON_DURATION_MAX,
  LESSON_DURATION_MIN,
  LESSON_SLUG_REGEX,
  LESSON_TITLE_MAX_LENGTH,
  LESSON_TITLE_MIN_LENGTH,
  getAddLessonFormHierarchyOptions,
  isValidHttpUrl,
  isValidLessonHierarchyCombination,
} from '@/data/adminLessons';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  EditLessonFormData,
  EditLessonFormErrors,
  LessonContentType,
  ResolvedLessonDetail,
} from '@/types/adminLessons';
import {AdminLessonRichTextEditor} from './AdminLessonRichTextEditor';

const CONTENT_TYPE_TABS: Array<{
  value: LessonContentType;
  label: string;
  Icon: typeof PlayCircle;
}> = [
  {value: 'video', label: 'Video Lesson', Icon: PlayCircle},
  {value: 'article', label: 'Article / Notes', Icon: FileText},
  {value: 'pdf', label: 'Presentation (PDF)', Icon: FileSpreadsheet},
  {value: 'external_link', label: 'External Link', Icon: Link2},
];

const DEMO_UPDATE_SUCCESS_MESSAGE =
  'Lesson changes validated successfully (UI demo — not saved permanently).';

interface AdminEditLessonFormProps {
  record: ResolvedLessonDetail;
  formData: EditLessonFormData;
  initialValues: EditLessonFormData;
  onFormDataChange: (
    updater: (prev: EditLessonFormData) => EditLessonFormData,
  ) => void;
}

export function AdminEditLessonForm({
  record,
  formData,
  initialValues,
  onFormDataChange,
}: AdminEditLessonFormProps) {
  const {notify} = useAdminWorkspace();
  const [errors, setErrors] = useState<EditLessonFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const categoryId = useId();
  const subcategoryId = useId();
  const learningPathId = useId();
  const subjectId = useId();
  const sectionId = useId();
  const topicId = useId();
  const descriptionId = useId();
  const descriptionErrorId = `${descriptionId}-error`;
  const durationId = useId();
  const durationErrorId = `${durationId}-error`;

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

  const hasUnsavedChanges = useMemo(() => {
    return (
      formData.categoryId !== initialValues.categoryId ||
      formData.subcategoryId !== initialValues.subcategoryId ||
      formData.learningPathId !== initialValues.learningPathId ||
      formData.subjectId !== initialValues.subjectId ||
      formData.sectionId !== initialValues.sectionId ||
      formData.topicId !== initialValues.topicId ||
      formData.title !== initialValues.title ||
      formData.slug !== initialValues.slug ||
      formData.description !== initialValues.description ||
      formData.durationMinutes !== initialValues.durationMinutes ||
      formData.contentType !== initialValues.contentType ||
      formData.videoUrl !== initialValues.videoUrl ||
      formData.articleContent !== initialValues.articleContent ||
      formData.pdfUrl !== initialValues.pdfUrl ||
      formData.externalUrl !== initialValues.externalUrl ||
      formData.notes !== initialValues.notes ||
      formData.status !== initialValues.status
    );
  }, [formData, initialValues]);

  // Cascading Hierarchy Handlers (preserve Lesson Details and Lesson Content fields)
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
    setErrors((prev) => ({
      ...prev,
      categoryId: undefined,
      subcategoryId: undefined,
      learningPathId: undefined,
      subjectId: undefined,
      sectionId: undefined,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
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
    setErrors((prev) => ({
      ...prev,
      subcategoryId: undefined,
      learningPathId: undefined,
      subjectId: undefined,
      sectionId: undefined,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  function handleLearningPathChange(nextLearningPathId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      learningPathId: nextLearningPathId,
      subjectId: '',
      sectionId: '',
      topicId: '',
    }));
    setErrors((prev) => ({
      ...prev,
      learningPathId: undefined,
      subjectId: undefined,
      sectionId: undefined,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  function handleSubjectChange(nextSubjectId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      subjectId: nextSubjectId,
      sectionId: '',
      topicId: '',
    }));
    setErrors((prev) => ({
      ...prev,
      subjectId: undefined,
      sectionId: undefined,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  function handleSectionChange(nextSectionId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      sectionId: nextSectionId,
      topicId: '',
    }));
    setErrors((prev) => ({
      ...prev,
      sectionId: undefined,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  function handleTopicChange(nextTopicId: string) {
    onFormDataChange((prev) => ({
      ...prev,
      topicId: nextTopicId,
    }));
    setErrors((prev) => ({
      ...prev,
      topicId: undefined,
      title: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  // Lesson Details Handlers (Slug is explicitly preserved when editing Lesson Title)
  function handleTitleChange(nextTitle: string) {
    onFormDataChange((prev) => ({
      ...prev,
      title: nextTitle,
    }));
    if (errors.title) setErrors((prev) => ({...prev, title: undefined}));
    if (successMessage) setSuccessMessage(null);
  }

  function handleSlugChange(nextSlug: string) {
    onFormDataChange((prev) => ({...prev, slug: nextSlug}));
    if (errors.slug) setErrors((prev) => ({...prev, slug: undefined}));
    if (successMessage) setSuccessMessage(null);
  }

  function handleContentTypeChange(nextType: LessonContentType) {
    onFormDataChange((prev) => ({...prev, contentType: nextType}));
    setErrors((prev) => ({
      ...prev,
      contentType: undefined,
      videoUrl: undefined,
      articleContent: undefined,
      pdfUrl: undefined,
      externalUrl: undefined,
    }));
    if (successMessage) setSuccessMessage(null);
  }

  function validateForm(data: EditLessonFormData): EditLessonFormErrors {
    const nextErrors: EditLessonFormErrors = {};

    // 1. Hierarchy checks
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

    // 2. Lesson Title (required, 3-150 chars, context-scoped duplicate check excluding current record)
    const trimmedTitle = data.title.trim();
    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a lesson title.';
    } else if (trimmedTitle.length < LESSON_TITLE_MIN_LENGTH) {
      nextErrors.title = `Lesson title must be at least ${LESSON_TITLE_MIN_LENGTH} characters.`;
    } else if (trimmedTitle.length > LESSON_TITLE_MAX_LENGTH) {
      nextErrors.title = `Lesson title must be ${LESSON_TITLE_MAX_LENGTH} characters or fewer.`;
    } else if (data.learningPathId && data.subjectId && data.topicId) {
      const normalizedTitle = trimmedTitle.toLowerCase();
      const duplicateInContext = ADMIN_LESSONS_MOCK_DATA.some(
        (lesson) =>
          lesson.id !== record.id &&
          lesson.learningPathId === data.learningPathId &&
          lesson.subjectId === data.subjectId &&
          lesson.topicId === data.topicId &&
          lesson.title.trim().toLowerCase() === normalizedTitle,
      );
      if (duplicateInContext) {
        nextErrors.title =
          'A lesson with this title already exists in the selected topic.';
      }
    }

    // 3. Slug (required, strict lowercase/hyphen format, globally unique excluding current record)
    const trimmedSlug = data.slug.trim();
    if (!trimmedSlug) {
      nextErrors.slug = 'Please enter a URL slug.';
    } else if (!LESSON_SLUG_REGEX.test(trimmedSlug)) {
      nextErrors.slug =
        'Use lowercase letters, numbers and hyphens only (e.g. arrays-introduction).';
    } else {
      const normalizedSlug = trimmedSlug.toLowerCase();
      const duplicateSlug = ADMIN_LESSONS_MOCK_DATA.some(
        (lesson) =>
          lesson.id !== record.id &&
          lesson.slug.trim().toLowerCase() === normalizedSlug,
      );
      if (duplicateSlug) {
        nextErrors.slug = 'This lesson slug already exists.';
      }
    }

    // 4. Short Description (optional, max 200 chars)
    if (data.description.length > LESSON_DESCRIPTION_MAX_LENGTH) {
      nextErrors.description = `Short description must be ${LESSON_DESCRIPTION_MAX_LENGTH} characters or fewer.`;
    }

    // 5. Duration (required, whole integer 1-600 minutes)
    const trimmedDuration = data.durationMinutes.trim();
    const isWholeNumber = /^\d+$/.test(trimmedDuration);
    const parsedDuration = isWholeNumber ? Number(trimmedDuration) : NaN;
    if (
      !trimmedDuration ||
      !isWholeNumber ||
      parsedDuration < LESSON_DURATION_MIN ||
      parsedDuration > LESSON_DURATION_MAX
    ) {
      nextErrors.durationMinutes =
        'Please enter a valid lesson duration between 1 and 600 minutes.';
    }

    // 6. Active Content Type validation only (never validate hidden fields from other content types)
    switch (data.contentType) {
      case 'video': {
        if (!data.videoUrl.trim()) {
          nextErrors.videoUrl = 'Please enter a video URL or embed link.';
        } else if (!isValidHttpUrl(data.videoUrl)) {
          nextErrors.videoUrl =
            'Please enter a valid HTTP or HTTPS video URL (e.g. YouTube or Vimeo).';
        }
        break;
      }
      case 'article': {
        if (!data.articleContent.trim()) {
          nextErrors.articleContent =
            'Please enter article content for this lesson.';
        }
        break;
      }
      case 'pdf': {
        if (!data.pdfUrl.trim()) {
          nextErrors.pdfUrl = 'Please enter a PDF document URL.';
        } else if (!isValidHttpUrl(data.pdfUrl)) {
          nextErrors.pdfUrl = 'Please enter a valid HTTP or HTTPS document URL.';
        }
        break;
      }
      case 'external_link': {
        if (!data.externalUrl.trim()) {
          nextErrors.externalUrl =
            'Please enter an external learning resource URL.';
        } else if (!isValidHttpUrl(data.externalUrl)) {
          nextErrors.externalUrl =
            'Please enter a valid HTTP or HTTPS resource URL.';
        }
        break;
      }
    }

    // 7. Status
    if (!data.status) {
      nextErrors.status = 'Please select a publication status.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasUnsavedChanges) return;

    setSuccessMessage(null);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const normalizedTitle = formData.title.trim();
    const normalizedSlug = formData.slug.trim();

    setErrors({});
    onFormDataChange((prev) => ({
      ...prev,
      title: normalizedTitle,
      slug: normalizedSlug,
    }));

    setSuccessMessage(DEMO_UPDATE_SUCCESS_MESSAGE);
    notify(DEMO_UPDATE_SUCCESS_MESSAGE);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Edit Lesson form"
      className="flex flex-col gap-5 lg:col-span-8"
    >
      {successMessage && (
        <AlertBanner tone="success" message={successMessage} />
      )}

      {/* Section 1: Content Hierarchy (Selected) */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            1
          </span>
          <div className="min-w-0">
            <h3 className="type-h4 text-ink">Content Hierarchy (Selected)</h3>
            <p className="mt-0.5 type-caption text-ink-secondary">
              You can update the hierarchy if needed.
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

      {/* Section 2: Lesson Details */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            2
          </span>
          <h3 className="type-h4 text-ink">Lesson Details</h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Lesson Title */}
          <FormField
            label="Lesson Title"
            showRequiredMark
            leftIcon={
              <PlayCircle className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            }
            type="text"
            name="title"
            maxLength={LESSON_TITLE_MAX_LENGTH}
            placeholder="Enter lesson title (e.g. Introduction to Arrays)"
            value={formData.title}
            error={errors.title}
            onChange={(event) => handleTitleChange(event.target.value)}
          />

          {/* Slug (Preserved when editing title) */}
          <FormField
            label="Slug"
            showRequiredMark
            leftIcon={
              <Link2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            }
            type="text"
            name="slug"
            maxLength={LESSON_TITLE_MAX_LENGTH}
            placeholder="Enter URL slug (e.g. arrays-introduction)"
            hint="Use lowercase letters, numbers and hyphens only."
            value={formData.slug}
            error={errors.slug}
            onChange={(event) => handleSlugChange(event.target.value)}
          />

          {/* Short Description (Optional) */}
          <div className="flex flex-col">
            <label
              htmlFor={descriptionId}
              className="mb-label-gap type-small font-semibold text-ink"
            >
              Short Description
            </label>

            <div className="relative flex">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3.5 inline-flex shrink-0 text-ink-secondary"
              >
                <FileText className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
              </span>

              <textarea
                id={descriptionId}
                name="description"
                rows={3}
                maxLength={LESSON_DESCRIPTION_MAX_LENGTH}
                aria-invalid={errors.description ? 'true' : undefined}
                aria-describedby={
                  errors.description ? descriptionErrorId : undefined
                }
                placeholder="Write a brief summary of what learners will cover..."
                value={formData.description}
                onChange={(event) => {
                  const clamped = event.target.value.slice(
                    0,
                    LESSON_DESCRIPTION_MAX_LENGTH,
                  );
                  onFormDataChange((prev) => ({
                    ...prev,
                    description: clamped,
                  }));
                  if (errors.description) {
                    setErrors((prev) => ({...prev, description: undefined}));
                  }
                  if (successMessage) setSuccessMessage(null);
                }}
                className={[
                  'w-full resize-y rounded-control border bg-surface py-2.5 pr-4 pl-11 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out',
                  'focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  errors.description
                    ? 'border-error focus-visible:ring-error'
                    : 'border-border hover:border-brand/50',
                ].join(' ')}
              />
            </div>

            <div className="mt-hint-gap flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {errors.description && (
                  <p
                    id={descriptionErrorId}
                    role="alert"
                    className="inline-flex items-center gap-1 type-caption text-error-text"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>
              <span className="shrink-0 font-mono type-caption tabular-nums text-ink-muted">
                {formData.description.length} / {LESSON_DESCRIPTION_MAX_LENGTH}
              </span>
            </div>
          </div>

          {/* Duration (Minutes) */}
          <div className="flex flex-col">
            <label
              htmlFor={durationId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Duration</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>

            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 inline-flex shrink-0 text-ink-secondary"
              >
                <Clock className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
              </span>

              <input
                id={durationId}
                name="durationMinutes"
                type="number"
                inputMode="numeric"
                min={LESSON_DURATION_MIN}
                max={LESSON_DURATION_MAX}
                step={1}
                placeholder="12"
                aria-invalid={errors.durationMinutes ? 'true' : undefined}
                aria-describedby={
                  errors.durationMinutes ? durationErrorId : undefined
                }
                value={formData.durationMinutes}
                onChange={(event) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    durationMinutes: event.target.value,
                  }));
                  if (errors.durationMinutes) {
                    setErrors((prev) => ({
                      ...prev,
                      durationMinutes: undefined,
                    }));
                  }
                  if (successMessage) setSuccessMessage(null);
                }}
                className={[
                  'w-full min-h-control rounded-control border bg-surface pr-20 pl-11 font-mono type-small tabular-nums text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out',
                  'focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  errors.durationMinutes
                    ? 'border-error focus-visible:ring-error'
                    : 'border-border hover:border-brand/50',
                ].join(' ')}
              />

              <span className="pointer-events-none absolute right-3.5 type-caption font-medium text-ink-muted">
                minutes
              </span>
            </div>

            {errors.durationMinutes && (
              <p
                id={durationErrorId}
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.durationMinutes}</span>
              </p>
            )}
          </div>
        </div>
      </DashboardCard>

      {/* Section 3: Lesson Content */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            3
          </span>
          <h3 className="type-h4 text-ink">Lesson Content</h3>
        </div>

        {/* Content Type Segmented Tabs */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <span className="shrink-0 type-small font-semibold text-ink">
            Content Type
          </span>

          <div
            role="radiogroup"
            aria-label="Lesson content type"
            className="flex flex-wrap items-center gap-2"
          >
            {CONTENT_TYPE_TABS.map(({value, label, Icon}) => {
              const isSelected = formData.contentType === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleContentTypeChange(value)}
                  className={[
                    'inline-flex min-h-control items-center gap-2 rounded-control border px-3.5 py-2 type-caption font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                    isSelected
                      ? 'border-brand bg-brand text-brand-foreground shadow-header'
                      : 'border-border bg-surface text-ink-secondary hover:border-brand/50 hover:bg-subtle hover:text-ink',
                  ].join(' ')}
                >
                  <Icon
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content-Type-Specific Fields */}
        <div className="mt-5 flex flex-col gap-5">
          {formData.contentType === 'video' && (
            <>
              <FormField
                label="Video URL / Embed Link"
                showRequiredMark
                leftIcon={
                  <Link2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
                }
                type="url"
                name="videoUrl"
                placeholder="Enter YouTube, Vimeo or other video URL"
                value={formData.videoUrl}
                error={errors.videoUrl}
                onChange={(event) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    videoUrl: event.target.value,
                  }));
                  if (errors.videoUrl) {
                    setErrors((prev) => ({...prev, videoUrl: undefined}));
                  }
                  if (successMessage) setSuccessMessage(null);
                }}
              />

              <AdminLessonRichTextEditor
                label="Notes / Transcript"
                optionalTag="(Optional)"
                name="notes"
                value={formData.notes}
                onChange={(nextNotes) => {
                  onFormDataChange((prev) => ({...prev, notes: nextNotes}));
                  if (successMessage) setSuccessMessage(null);
                }}
                placeholder="Add key notes, summary or transcript for this lesson..."
              />
            </>
          )}

          {formData.contentType === 'article' && (
            <AdminLessonRichTextEditor
              label="Article Content"
              required
              name="articleContent"
              value={formData.articleContent}
              error={errors.articleContent}
              onChange={(nextArticle) => {
                onFormDataChange((prev) => ({
                  ...prev,
                  articleContent: nextArticle,
                }));
                if (errors.articleContent) {
                  setErrors((prev) => ({...prev, articleContent: undefined}));
                }
                if (successMessage) setSuccessMessage(null);
              }}
              placeholder="Write structured explanations, headings, bullet points, and code examples for this article..."
            />
          )}

          {formData.contentType === 'pdf' && (
            <>
              <FormField
                label="PDF URL"
                showRequiredMark
                leftIcon={
                  <Link2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
                }
                type="url"
                name="pdfUrl"
                placeholder="Enter PDF document URL"
                hint="Enter an HTTP or HTTPS link to a hosted PDF or slide deck (direct links without a .pdf suffix are also supported)."
                value={formData.pdfUrl}
                error={errors.pdfUrl}
                onChange={(event) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    pdfUrl: event.target.value,
                  }));
                  if (errors.pdfUrl) {
                    setErrors((prev) => ({...prev, pdfUrl: undefined}));
                  }
                  if (successMessage) setSuccessMessage(null);
                }}
              />

              <AdminLessonRichTextEditor
                label="Presentation Notes"
                optionalTag="(Optional)"
                name="notes"
                value={formData.notes}
                onChange={(nextNotes) => {
                  onFormDataChange((prev) => ({...prev, notes: nextNotes}));
                  if (successMessage) setSuccessMessage(null);
                }}
                placeholder="Add optional slide overview or study notes..."
              />
            </>
          )}

          {formData.contentType === 'external_link' && (
            <>
              <FormField
                label="External Resource URL"
                showRequiredMark
                leftIcon={
                  <Link2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
                }
                type="url"
                name="externalUrl"
                placeholder="Enter external learning resource URL"
                hint="Link to official documentation, interactive guides, or reference material."
                value={formData.externalUrl}
                error={errors.externalUrl}
                onChange={(event) => {
                  onFormDataChange((prev) => ({
                    ...prev,
                    externalUrl: event.target.value,
                  }));
                  if (errors.externalUrl) {
                    setErrors((prev) => ({...prev, externalUrl: undefined}));
                  }
                  if (successMessage) setSuccessMessage(null);
                }}
              />

              <AdminLessonRichTextEditor
                label="Resource Description / Notes"
                optionalTag="(Optional)"
                name="notes"
                value={formData.notes}
                onChange={(nextNotes) => {
                  onFormDataChange((prev) => ({...prev, notes: nextNotes}));
                  if (successMessage) setSuccessMessage(null);
                }}
                placeholder="Add optional guidance on what learners should focus on in this external resource..."
              />
            </>
          )}
        </div>
      </DashboardCard>

      {/* Section 4: Status & Form Actions */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
          >
            4
          </span>
          <h3 className="type-h4 text-ink">Status</h3>
        </div>

        <fieldset className="mt-4 flex flex-col">
          <legend className="sr-only">Lesson Publication Status</legend>

          <div className="flex flex-wrap items-center gap-4">
            {ADMIN_CATEGORY_STATUS_OPTIONS.map((option) => {
              const isChecked = formData.status === option.value;
              return (
                <label
                  key={option.value}
                  className="inline-flex min-h-control cursor-pointer items-center gap-2 select-none"
                >
                  <input
                    type="radio"
                    name="status"
                    value={option.value}
                    checked={isChecked}
                    onChange={() => {
                      onFormDataChange((prev) => ({
                        ...prev,
                        status: option.value as ContentStatus,
                      }));
                      if (errors.status) {
                        setErrors((prev) => ({...prev, status: undefined}));
                      }
                      if (successMessage) setSuccessMessage(null);
                    }}
                    className="h-4 w-4 shrink-0 accent-brand cursor-pointer"
                  />
                  <span
                    className={`inline-flex items-center rounded-pill border px-3 py-1 type-caption font-semibold whitespace-nowrap ${option.badgeClass}`}
                  >
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Footer Actions */}
        <div className="mt-5 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink
            href="/admin/lessons"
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
            Back to Lessons
          </ButtonLink>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href="/admin/lessons"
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
              disabled={!hasUnsavedChanges}
              leftIcon={
                <Save
                  className="h-icon-sm w-icon-sm"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              }
              className="w-full sm:w-auto"
            >
              Update Lesson
            </Button>
          </div>
        </div>
      </DashboardCard>
    </form>
  );
}
