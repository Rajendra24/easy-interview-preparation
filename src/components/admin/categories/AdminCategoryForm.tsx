'use client';

import {useId, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  ChevronLeft,
  FileText,
  Folder,
  GitFork,
  Save,
  Tag,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {FormField} from '@/components/ui/FormField';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ADMIN_CATEGORIES_MOCK_DATA} from '@/data/adminCategories';
import {
  ADMIN_CATEGORY_STATUS_OPTIONS,
  ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT,
  ADMIN_PARENT_CATEGORY_OPTIONS,
  DESCRIPTION_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
} from '@/data/adminCategoryForm';
import type {
  CategoryFormData,
  CategoryFormErrors,
  CategoryFormMode,
  CategoryRecord,
  ContentStatus,
  ContentType,
} from '@/types/adminCategoryForm';
import {AdminCategoryIconPicker} from './AdminCategoryIconPicker';

const CREATE_INITIAL_FORM_DATA: CategoryFormData = {
  contentType: 'category',
  parentCategoryId: null,
  name: '',
  description: '',
  icon: 'graduation-cap',
  status: 'draft',
};

function buildInitialFormData(
  mode: CategoryFormMode,
  initialData?: CategoryRecord,
): CategoryFormData {
  if (mode === 'edit' && initialData) {
    return {
      contentType: initialData.contentType,
      parentCategoryId:
        initialData.contentType === 'subcategory'
          ? initialData.parentCategoryId
          : null,
      name: initialData.name,
      description: initialData.description,
      icon: initialData.icon,
      status: initialData.status,
    };
  }

  return CREATE_INITIAL_FORM_DATA;
}

interface AdminCategoryFormProps {
  mode: CategoryFormMode;
  initialData?: CategoryRecord;
  onValidatedSuccess?: (updatedData: CategoryFormData) => void;
}

export function AdminCategoryForm({
  mode,
  initialData,
  onValidatedSuccess,
}: AdminCategoryFormProps) {
  const {notify} = useAdminWorkspace();
  const [formData, setFormData] = useState<CategoryFormData>(() =>
    buildInitialFormData(mode, initialData),
  );
  const [errors, setErrors] = useState<CategoryFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const parentSelectId = useId();
  const descriptionId = useId();
  const descriptionErrorId = `${descriptionId}-error`;

  const isEditMode = mode === 'edit';
  const isSubcategory = formData.contentType === 'subcategory';
  const currentRecordId = isEditMode ? initialData?.id : undefined;

  const parentCategoryOptions = ADMIN_PARENT_CATEGORY_OPTIONS.filter(
    (option) => option.value !== currentRecordId,
  );

  function handleContentTypeChange(nextType: ContentType) {
    if (isEditMode) return;

    setFormData((prev) => ({
      ...prev,
      contentType: nextType,
      parentCategoryId: nextType === 'category' ? null : prev.parentCategoryId,
    }));
    setErrors((prev) => ({
      ...prev,
      parentCategoryId: undefined,
      name: undefined,
    }));
    setSuccessMessage(null);
  }

  function validateForm(data: CategoryFormData): CategoryFormErrors {
    const nextErrors: CategoryFormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedDescription = data.description.trim();

    if (data.contentType === 'subcategory') {
      const validParent = parentCategoryOptions.some(
        (opt) => opt.value === data.parentCategoryId,
      );
      if (!data.parentCategoryId || !validParent) {
        nextErrors.parentCategoryId = 'Please select a parent category.';
      }
    }

    if (!trimmedName) {
      nextErrors.name =
        data.contentType === 'category'
          ? 'Please enter a category name.'
          : 'Please enter a subcategory name.';
    } else if (trimmedName.length < NAME_MIN_LENGTH) {
      nextErrors.name = `Name must be at least ${NAME_MIN_LENGTH} characters.`;
    } else if (trimmedName.length > NAME_MAX_LENGTH) {
      nextErrors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
    } else {
      const normalized = trimmedName.toLowerCase();

      if (data.contentType === 'category') {
        const isDuplicateCategory = ADMIN_CATEGORIES_MOCK_DATA.some(
          (item) =>
            item.id !== currentRecordId &&
            item.name.trim().toLowerCase() === normalized,
        );
        if (isDuplicateCategory) {
          nextErrors.name = `A category named "${trimmedName}" already exists.`;
        }
      } else if (data.parentCategoryId) {
        const existingSiblings =
          ADMIN_EXISTING_SUBCATEGORIES_BY_PARENT[data.parentCategoryId] ?? [];
        const isDuplicateSubcategory = existingSiblings.some(
          (sibling) =>
            sibling.id !== currentRecordId &&
            sibling.name.trim().toLowerCase() === normalized,
        );
        if (isDuplicateSubcategory) {
          const parentName =
            parentCategoryOptions.find(
              (opt) => opt.value === data.parentCategoryId,
            )?.label ?? 'the selected category';
          nextErrors.name = `Subcategory "${trimmedName}" already exists under ${parentName}.`;
        }
      }
    }

    if (!trimmedDescription) {
      nextErrors.description =
        data.contentType === 'category'
          ? 'Please enter a short description for this category.'
          : 'Please enter a short description for this subcategory.';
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

    const normalizedPayload: CategoryFormData = {
      ...formData,
      parentCategoryId:
        formData.contentType === 'category' ? null : formData.parentCategoryId,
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
      parentCategoryId: normalizedPayload.parentCategoryId,
      name: normalizedPayload.name,
    }));

    const message = isEditMode
      ? normalizedPayload.contentType === 'category'
        ? 'Category updated successfully (UI demo). Changes are previewed in local state only and are not permanently saved.'
        : 'Subcategory updated successfully (UI demo). Changes are previewed in local state only and are not permanently saved.'
      : normalizedPayload.contentType === 'category'
        ? 'Category validated successfully (UI demo).'
        : 'Subcategory validated successfully (UI demo).';

    setSuccessMessage(message);
    notify(message);
    onValidatedSuccess?.(normalizedPayload);
  }

  const submitLabel = isEditMode
    ? isSubcategory
      ? 'Update Subcategory'
      : 'Update Category'
    : isSubcategory
      ? 'Save Subcategory'
      : 'Save Category';

  return (
    <section
      aria-label={
        isEditMode
          ? 'Edit Category or Subcategory form'
          : 'Category or Subcategory form'
      }
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:col-span-8 lg:p-card-desktop"
    >
      {successMessage && (
        <div className="mb-6">
          <AlertBanner tone="success" message={successMessage} />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {/* 1. Content Type Selection (Editable in Create, Read-Only in Edit) */}
        <fieldset className="flex flex-col">
          <div className="mb-label-gap flex flex-wrap items-center justify-between gap-2">
            <legend className="inline-flex items-center gap-1 type-small font-semibold text-ink">
              <span>Content Type</span>
              {!isEditMode && (
                <span className="text-error" aria-hidden="true">
                  *
                </span>
              )}
            </legend>

            {isEditMode && (
              <span className="type-caption text-ink-muted">
                Read-only in edit mode
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label
              aria-disabled={isEditMode ? 'true' : undefined}
              className={[
                'flex items-start gap-3 rounded-card-compact border p-4 transition-colors duration-150 ease-out focus-within:ring-2 focus-within:ring-focus',
                formData.contentType === 'category'
                  ? 'border-brand bg-brand-soft/60'
                  : 'border-border bg-surface',
                isEditMode
                  ? formData.contentType === 'category'
                    ? 'cursor-default'
                    : 'cursor-not-allowed opacity-60'
                  : 'cursor-pointer hover:border-brand/40 hover:bg-canvas/60',
              ].join(' ')}
            >
              <input
                type="radio"
                name="contentType"
                value="category"
                checked={formData.contentType === 'category'}
                disabled={isEditMode}
                onChange={() => handleContentTypeChange('category')}
                className="mt-1 h-4 w-4 shrink-0 accent-brand disabled:cursor-not-allowed"
              />
              <span className="flex min-w-0 flex-col">
                <span className="inline-flex items-center gap-2 type-small font-semibold text-ink">
                  <Folder
                    className="h-icon-sm w-icon-sm shrink-0 text-brand"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>Category</span>
                </span>
                <span className="mt-1 type-caption text-ink-secondary">
                  {isEditMode
                    ? 'Top-level category (e.g. School Student, College Student)'
                    : 'Create a new top-level category (e.g. School Student, College Student).'}
                </span>
              </span>
            </label>

            <label
              aria-disabled={isEditMode ? 'true' : undefined}
              className={[
                'flex items-start gap-3 rounded-card-compact border p-4 transition-colors duration-150 ease-out focus-within:ring-2 focus-within:ring-focus',
                formData.contentType === 'subcategory'
                  ? 'border-brand bg-brand-soft/60'
                  : 'border-border bg-surface',
                isEditMode
                  ? formData.contentType === 'subcategory'
                    ? 'cursor-default'
                    : 'cursor-not-allowed opacity-60'
                  : 'cursor-pointer hover:border-brand/40 hover:bg-canvas/60',
              ].join(' ')}
            >
              <input
                type="radio"
                name="contentType"
                value="subcategory"
                checked={formData.contentType === 'subcategory'}
                disabled={isEditMode}
                onChange={() => handleContentTypeChange('subcategory')}
                className="mt-1 h-4 w-4 shrink-0 accent-brand disabled:cursor-not-allowed"
              />
              <span className="flex min-w-0 flex-col">
                <span className="inline-flex items-center gap-2 type-small font-semibold text-ink">
                  <GitFork
                    className="h-icon-sm w-icon-sm shrink-0 text-brand-secondary-text"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>Subcategory</span>
                </span>
                <span className="mt-1 type-caption text-ink-secondary">
                  {isEditMode
                    ? 'Under a category (e.g. Class 10, B.Tech)'
                    : 'Add a subcategory under an existing category (e.g. Class 10, B.Tech).'}
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        {/* 2. Conditional Parent Category Dropdown (Subcategory only) */}
        {isSubcategory && (
          <div className="flex flex-col">
            <label
              htmlFor={parentSelectId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Parent Category</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>

            <SelectDropdown
              id={parentSelectId}
              value={formData.parentCategoryId ?? ''}
              options={parentCategoryOptions}
              onChange={(value) => {
                setFormData((prev) => ({...prev, parentCategoryId: value}));
                if (errors.parentCategoryId || errors.name) {
                  setErrors((prev) => ({
                    ...prev,
                    parentCategoryId: undefined,
                    name: undefined,
                  }));
                }
                if (successMessage) setSuccessMessage(null);
              }}
              placeholder="Select parent category"
              ariaLabel="Parent Category"
              align="left"
              className="w-full"
              triggerClassName={[
                'bg-surface',
                errors.parentCategoryId ? 'border-error' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />

            {errors.parentCategoryId && (
              <p
                role="alert"
                className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{errors.parentCategoryId}</span>
              </p>
            )}
          </div>
        )}

        {/* 3. Category / Subcategory Name */}
        <FormField
          label={isSubcategory ? 'Subcategory Name' : 'Category Name'}
          showRequiredMark
          leftIcon={<Tag className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
          type="text"
          name="name"
          maxLength={NAME_MAX_LENGTH}
          placeholder={
            isSubcategory
              ? 'Enter subcategory name (e.g. Class 10)'
              : 'Enter category name (e.g. School Student)'
          }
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
              placeholder={
                isSubcategory
                  ? 'Enter a short description for this subcategory'
                  : 'Enter a short description for this category'
              }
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

        {/* 5. Icon Selection */}
        <AdminCategoryIconPicker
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
        <div
          className={[
            'mt-2 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center',
            isEditMode ? 'sm:justify-between' : 'sm:justify-end',
          ].join(' ')}
        >
          {isEditMode && (
            <ButtonLink
              href="/admin/categories"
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
              Back to Categories
            </ButtonLink>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href="/admin/categories"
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
              {submitLabel}
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
