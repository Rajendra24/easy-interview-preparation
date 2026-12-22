'use client';

import {useId, useMemo, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  ChevronLeft,
  FileText,
  GitFork,
  GraduationCap,
  Save,
  Tag,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {FormField} from '@/components/ui/FormField';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_CATEGORY_STATUS_OPTIONS,
  DESCRIPTION_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
} from '@/data/adminCategoryForm';
import {
  ADMIN_LEARNING_PATHS_MOCK_DATA,
  ADMIN_LEARNING_PATH_FORM_CATEGORY_OPTIONS,
  getFormSubcategoryOptionsForCategory,
} from '@/data/adminLearningPaths';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  LearningPathFormData,
  LearningPathFormErrors,
  ResolvedLearningPath,
} from '@/types/adminLearningPaths';
import {AdminLearningPathIconPicker} from './AdminLearningPathIconPicker';

function buildInitialValues(record: ResolvedLearningPath): LearningPathFormData {
  return {
    categoryId: record.categoryId,
    subcategoryId: record.subcategoryId,
    name: record.name,
    description: record.description,
    icon: record.icon,
    status: record.status,
  };
}

interface AdminEditLearningPathFormProps {
  record: ResolvedLearningPath;
}

export function AdminEditLearningPathForm({
  record,
}: AdminEditLearningPathFormProps) {
  const {notify} = useAdminWorkspace();
  const initialValues = useMemo(() => buildInitialValues(record), [record]);

  const [formData, setFormData] = useState<LearningPathFormData>(initialValues);
  const [errors, setErrors] = useState<LearningPathFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const categorySelectId = useId();
  const subcategorySelectId = useId();
  const descriptionId = useId();
  const descriptionErrorId = `${descriptionId}-error`;

  const availableSubcategories = useMemo(
    () => getFormSubcategoryOptionsForCategory(formData.categoryId),
    [formData.categoryId],
  );

  const hasCategorySelected = Boolean(formData.categoryId);
  const hasNoSubcategoriesForCategory =
    hasCategorySelected && availableSubcategories.length === 0;

  const hasUnsavedChanges = useMemo(() => {
    return (
      formData.categoryId !== initialValues.categoryId ||
      formData.subcategoryId !== initialValues.subcategoryId ||
      formData.name !== initialValues.name ||
      formData.description !== initialValues.description ||
      formData.icon !== initialValues.icon ||
      formData.status !== initialValues.status
    );
  }, [formData, initialValues]);

  function handleCategoryChange(nextCategoryId: string) {
    const validForNext = getFormSubcategoryOptionsForCategory(nextCategoryId);
    const keepSubcategory = validForNext.some(
      (opt) => opt.value === formData.subcategoryId,
    );

    setFormData((prev) => ({
      ...prev,
      categoryId: nextCategoryId,
      subcategoryId: keepSubcategory ? prev.subcategoryId : '',
    }));
    setErrors((prev) => ({
      ...prev,
      categoryId: undefined,
      subcategoryId: undefined,
      name: undefined,
    }));
    setSuccessMessage(null);
  }

  function handleSubcategoryChange(nextSubcategoryId: string) {
    setFormData((prev) => ({
      ...prev,
      subcategoryId: nextSubcategoryId,
    }));
    setErrors((prev) => ({
      ...prev,
      subcategoryId: undefined,
      name: undefined,
    }));
    setSuccessMessage(null);
  }

  function validateForm(data: LearningPathFormData): LearningPathFormErrors {
    const nextErrors: LearningPathFormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedDescription = data.description.trim();

    const validCategory = ADMIN_LEARNING_PATH_FORM_CATEGORY_OPTIONS.some(
      (opt) => opt.value === data.categoryId,
    );
    if (!data.categoryId || !validCategory) {
      nextErrors.categoryId = 'Please select a category.';
    }

    const validSubcategoriesForSelected = getFormSubcategoryOptionsForCategory(
      data.categoryId,
    );
    const validSubcategory = validSubcategoriesForSelected.some(
      (opt) => opt.value === data.subcategoryId,
    );
    if (!data.subcategoryId || !validSubcategory) {
      nextErrors.subcategoryId =
        data.categoryId && validSubcategoriesForSelected.length === 0
          ? 'No subcategories available for this category.'
          : 'Please select a subcategory.';
    }

    if (!trimmedName) {
      nextErrors.name = 'Please enter a learning path name.';
    } else if (trimmedName.length < NAME_MIN_LENGTH) {
      nextErrors.name = `Learning path name must be at least ${NAME_MIN_LENGTH} characters.`;
    } else if (trimmedName.length > NAME_MAX_LENGTH) {
      nextErrors.name = `Learning path name must be ${NAME_MAX_LENGTH} characters or fewer.`;
    } else if (data.subcategoryId && validSubcategory) {
      const normalized = trimmedName.toLowerCase();
      const isDuplicateInSubcategory = ADMIN_LEARNING_PATHS_MOCK_DATA.some(
        (item) =>
          item.id !== record.id &&
          item.subcategoryId === data.subcategoryId &&
          item.name.trim().toLowerCase() === normalized,
      );
      if (isDuplicateInSubcategory) {
        nextErrors.name =
          'A learning path with this name already exists in the selected subcategory.';
      }
    }

    if (!trimmedDescription) {
      nextErrors.description =
        'Please enter a short description for this learning path.';
    } else if (data.description.length > DESCRIPTION_MAX_LENGTH) {
      nextErrors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`;
    }

    if (!data.icon) {
      nextErrors.icon = 'Please select an icon.';
    }

    if (!data.status) {
      nextErrors.status = 'Please select a status.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);

    const normalizedPayload: LearningPathFormData = {
      ...formData,
      name: formData.name.trim(),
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
    }));

    const message =
      'Learning Path changes validated successfully (UI demo — not saved permanently).';
    setSuccessMessage(message);
    notify(message);
  }

  return (
    <section
      aria-label="Edit Learning Path form"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:col-span-8 lg:p-card-desktop"
    >
      {successMessage && (
        <div className="mb-6">
          <AlertBanner tone="success" message={successMessage} />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {/* 1 & 2. Category + Dependent Subcategory Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col">
            <label
              htmlFor={categorySelectId}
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
                className="pointer-events-none absolute left-3.5 z-10 inline-flex shrink-0 text-ink-secondary"
              >
                <GraduationCap
                  className="h-icon-sm w-icon-sm"
                  strokeWidth={1.75}
                />
              </span>

              <SelectDropdown
                id={categorySelectId}
                value={formData.categoryId}
                options={ADMIN_LEARNING_PATH_FORM_CATEGORY_OPTIONS}
                onChange={handleCategoryChange}
                placeholder="Select category"
                ariaLabel="Category"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-10',
                  !formData.categoryId ? 'text-ink-muted font-normal' : '',
                  errors.categoryId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>

            {errors.categoryId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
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

          <div className="flex flex-col">
            <label
              htmlFor={subcategorySelectId}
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
                  'pointer-events-none absolute left-3.5 z-10 inline-flex shrink-0',
                  !hasCategorySelected || hasNoSubcategoriesForCategory
                    ? 'text-ink-muted'
                    : 'text-ink-secondary',
                ].join(' ')}
              >
                <GitFork className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
              </span>

              <SelectDropdown
                id={subcategorySelectId}
                value={formData.subcategoryId}
                options={availableSubcategories}
                onChange={handleSubcategoryChange}
                disabled={!hasCategorySelected || hasNoSubcategoriesForCategory}
                placeholder={
                  hasNoSubcategoriesForCategory
                    ? 'No subcategories available for this category.'
                    : 'Select subcategory'
                }
                ariaLabel="Subcategory"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-10',
                  !formData.subcategoryId ? 'text-ink-muted font-normal' : '',
                  errors.subcategoryId ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>

            {errors.subcategoryId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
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
        </div>

        {/* 3. Learning Path Name */}
        <FormField
          label="Learning Path Name"
          showRequiredMark
          leftIcon={<Tag className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
          type="text"
          name="name"
          maxLength={NAME_MAX_LENGTH}
          placeholder="Enter learning path name (e.g. CBSE Class 10)"
          value={formData.name}
          error={errors.name}
          onChange={(event) => {
            setFormData((prev) => ({...prev, name: event.target.value}));
            if (errors.name) {
              setErrors((prev) => ({...prev, name: undefined}));
            }
            if (successMessage) setSuccessMessage(null);
          }}
        />

        {/* 4. Description Textarea with live X / 200 counter */}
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
              placeholder="Enter a short description for this learning path"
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

        {/* 5. Icon Selection (Reused) */}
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

        {/* 6. Status Selection */}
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
                  className="inline-flex min-h-control items-center gap-2 cursor-pointer select-none"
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
        <div className="mt-2 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink
            href="/admin/learning-paths"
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
            Back to Learning Paths
          </ButtonLink>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href="/admin/learning-paths"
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
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              }
              className="w-full sm:w-auto"
            >
              Update Learning Path
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
