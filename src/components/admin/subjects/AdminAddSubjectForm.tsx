'use client';

import {useId, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  FileText,
  GraduationCap,
  Link2,
  Save,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AdminLearningPathIconPicker} from '@/components/admin/learning-paths/AdminLearningPathIconPicker';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {FormField} from '@/components/ui/FormField';
import {
  ADMIN_CATEGORY_STATUS_OPTIONS,
  DESCRIPTION_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
} from '@/data/adminCategoryForm';
import {
  ADMIN_SUBJECT_ASSIGNABLE_LEARNING_PATHS,
  ADMIN_SUBJECTS_MOCK_DATA,
  SUBJECT_SLUG_REGEX,
  slugifySubjectName,
} from '@/data/adminSubjects';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  AddSubjectFormData,
  AddSubjectFormErrors,
} from '@/types/adminSubjects';
import {AdminLearningPathMultiSelect} from './AdminLearningPathMultiSelect';

const INITIAL_FORM_DATA: AddSubjectFormData = {
  name: '',
  slug: '',
  description: '',
  icon: 'layers',
  status: 'draft',
  learningPathIds: [],
};

const VALID_LEARNING_PATH_IDS = new Set(
  ADMIN_SUBJECT_ASSIGNABLE_LEARNING_PATHS.map((path) => path.id),
);

const DEMO_SUCCESS_MESSAGE =
  'Subject validated successfully (UI demo — not saved permanently).';

export function AdminAddSubjectForm() {
  const {notify} = useAdminWorkspace();
  const [formData, setFormData] =
    useState<AddSubjectFormData>(INITIAL_FORM_DATA);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [errors, setErrors] = useState<AddSubjectFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const descriptionId = useId();
  const descriptionErrorId = `${descriptionId}-error`;

  function handleNameChange(nextName: string) {
    setFormData((prev) => ({
      ...prev,
      name: nextName,
      slug: slugManuallyEdited ? prev.slug : slugifySubjectName(nextName),
    }));

    setErrors((prev) => ({
      ...prev,
      name: undefined,
      slug: !slugManuallyEdited ? undefined : prev.slug,
    }));

    if (successMessage) setSuccessMessage(null);
  }

  function handleSlugChange(nextSlug: string) {
    setSlugManuallyEdited(true);
    setFormData((prev) => ({
      ...prev,
      slug: nextSlug,
    }));

    if (errors.slug) {
      setErrors((prev) => ({...prev, slug: undefined}));
    }
    if (successMessage) setSuccessMessage(null);
  }

  function validateForm(data: AddSubjectFormData): AddSubjectFormErrors {
    const nextErrors: AddSubjectFormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedSlug = data.slug.trim();
    const trimmedDescription = data.description.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter a subject name.';
    } else if (trimmedName.length < NAME_MIN_LENGTH) {
      nextErrors.name = `Subject name must be at least ${NAME_MIN_LENGTH} characters.`;
    } else if (trimmedName.length > NAME_MAX_LENGTH) {
      nextErrors.name = `Subject name must be ${NAME_MAX_LENGTH} characters or fewer.`;
    } else {
      const normalizedName = trimmedName.toLowerCase();
      const isDuplicateName = ADMIN_SUBJECTS_MOCK_DATA.some(
        (subject) => subject.name.trim().toLowerCase() === normalizedName,
      );
      if (isDuplicateName) {
        nextErrors.name = 'A subject with this name already exists.';
      }
    }

    if (!trimmedSlug) {
      nextErrors.slug = 'Please enter a URL slug.';
    } else if (!SUBJECT_SLUG_REGEX.test(trimmedSlug)) {
      nextErrors.slug =
        'Use lowercase letters, numbers and hyphens only (e.g. data-structures).';
    } else {
      const normalizedSlug = trimmedSlug.toLowerCase();
      const isDuplicateSlug = ADMIN_SUBJECTS_MOCK_DATA.some(
        (subject) => subject.slug.trim().toLowerCase() === normalizedSlug,
      );
      if (isDuplicateSlug) {
        nextErrors.slug = 'This subject slug already exists.';
      }
    }

    if (!trimmedDescription) {
      nextErrors.description =
        'Please enter a short description for this subject.';
    } else if (data.description.length > DESCRIPTION_MAX_LENGTH) {
      nextErrors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`;
    }

    if (!data.icon) {
      nextErrors.icon = 'Please select an icon.';
    }

    const validUniqueLearningPathIds = Array.from(
      new Set(
        data.learningPathIds.filter((id) => VALID_LEARNING_PATH_IDS.has(id)),
      ),
    );
    if (validUniqueLearningPathIds.length === 0) {
      nextErrors.learningPathIds = 'Please select at least one learning path.';
    }

    if (!data.status) {
      nextErrors.status = 'Please select a status.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);

    const normalizedUniqueLearningPathIds = Array.from(
      new Set(
        formData.learningPathIds.filter((id) =>
          VALID_LEARNING_PATH_IDS.has(id),
        ),
      ),
    );

    const normalizedPayload: AddSubjectFormData = {
      ...formData,
      name: formData.name.trim(),
      slug: formData.slug.trim(),
      learningPathIds: normalizedUniqueLearningPathIds,
    };

    const validationErrors = validateForm(normalizedPayload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setFormData((prev) => ({
      ...prev,
      name: normalizedPayload.name,
      slug: normalizedPayload.slug,
      learningPathIds: normalizedPayload.learningPathIds,
    }));

    setSuccessMessage(DEMO_SUCCESS_MESSAGE);
    notify(DEMO_SUCCESS_MESSAGE);
  }

  return (
    <section
      aria-label="Add Subject form"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:col-span-8 lg:p-card-desktop"
    >
      {successMessage && (
        <div className="mb-6">
          <AlertBanner tone="success" message={successMessage} />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {/* 1. Subject Name */}
        <FormField
          label="Subject Name"
          showRequiredMark
          leftIcon={
            <GraduationCap className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
          }
          type="text"
          name="name"
          maxLength={NAME_MAX_LENGTH}
          placeholder="Enter subject name (e.g. Mathematics, JavaScript)"
          value={formData.name}
          error={errors.name}
          onChange={(event) => handleNameChange(event.target.value)}
        />

        {/* 2. Slug */}
        <FormField
          label="Slug"
          showRequiredMark
          leftIcon={
            <Link2 className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
          }
          type="text"
          name="slug"
          maxLength={NAME_MAX_LENGTH}
          placeholder="Enter URL slug (e.g. mathematics, javascript)"
          hint="Use lowercase letters, numbers and hyphens only."
          value={formData.slug}
          error={errors.slug}
          onChange={(event) => handleSlugChange(event.target.value)}
        />

        {/* 3. Description Textarea with live X / 200 counter */}
        <div className="flex flex-col">
          <label
            htmlFor={descriptionId}
            className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
          >
            <span>Description</span>
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>

          <div className="relative flex">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 left-3.5 inline-flex shrink-0 text-ink-secondary"
            >
              <FileText className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>

            <textarea
              id={descriptionId}
              name="description"
              rows={4}
              maxLength={DESCRIPTION_MAX_LENGTH}
              aria-invalid={errors.description ? 'true' : undefined}
              aria-describedby={
                errors.description ? descriptionErrorId : undefined
              }
              placeholder="Enter a short description for this subject"
              value={formData.description}
              onChange={(event) => {
                const clamped = event.target.value.slice(
                  0,
                  DESCRIPTION_MAX_LENGTH,
                );
                setFormData((prev) => ({...prev, description: clamped}));
                if (errors.description) {
                  setErrors((prev) => ({...prev, description: undefined}));
                }
                if (successMessage) setSuccessMessage(null);
              }}
              className={[
                'w-full resize-y rounded-control border bg-surface py-3 pr-4 pl-11 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out',
                'focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                errors.description
                  ? 'border-error focus-visible:ring-error'
                  : 'border-border hover:border-brand/50',
              ].join(' ')}
            />
          </div>

          <div className="mt-hint-gap flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              {errors.description && (
                <p
                  id={descriptionErrorId}
                  role="alert"
                  className="inline-flex items-center gap-1.5 type-caption text-error-text"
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
              {formData.description.length} / {DESCRIPTION_MAX_LENGTH}
            </span>
          </div>
        </div>

        {/* 4. Icon Selection (Reused Icon Picker) */}
        <AdminLearningPathIconPicker
          value={formData.icon}
          error={errors.icon}
          onChange={(iconId) => {
            setFormData((prev) => ({...prev, icon: iconId}));
            if (errors.icon) {
              setErrors((prev) => ({...prev, icon: undefined}));
            }
            if (successMessage) setSuccessMessage(null);
          }}
        />

        {/* 5. Assign to Learning Paths Multi-Select */}
        <AdminLearningPathMultiSelect
          selectedIds={formData.learningPathIds}
          error={errors.learningPathIds}
          onChange={(nextIds) => {
            setFormData((prev) => ({...prev, learningPathIds: nextIds}));
            if (errors.learningPathIds && nextIds.length > 0) {
              setErrors((prev) => ({...prev, learningPathIds: undefined}));
            }
            if (successMessage) setSuccessMessage(null);
          }}
        />

        {/* 6. Status Selection (Default: Draft) */}
        <fieldset className="flex flex-col">
          <legend className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink">
            <span>Status</span>
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </legend>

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
                      setFormData((prev) => ({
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

        {/* 7. Form Footer Actions */}
        <div className="mt-2 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end">
          <ButtonLink
            href="/admin/subjects"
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
                strokeWidth={1.85}
                aria-hidden="true"
              />
            }
            className="w-full sm:w-auto"
          >
            Save Subject
          </Button>
        </div>
      </form>
    </section>
  );
}
