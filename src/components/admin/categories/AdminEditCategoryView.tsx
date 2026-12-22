'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ChevronRight, FolderX} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  CategoryFormData,
  CategoryRecord,
} from '@/types/adminCategoryForm';
import {AdminCategoryForm} from './AdminCategoryForm';
import {AdminCategoryInfoCard} from './AdminCategoryInfoCard';
import {AdminCategoryHierarchyCard} from './AdminCategoryReferencePanels';

interface AdminEditCategoryViewProps {
  record: CategoryRecord | null;
  requestedId: string;
}

export function AdminEditCategoryView({
  record,
  requestedId,
}: AdminEditCategoryViewProps) {
  const [previewRecord, setPreviewRecord] = useState<CategoryRecord | null>(
    record,
  );

  if (!record || !previewRecord) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-1.5 type-small"
          >
            <Link
              href="/admin/categories"
              className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Categories
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink" aria-current="page">
              Edit Category
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Edit Category / Subcategory</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Update the details of an existing category or subcategory.
          </p>
        </div>

        <EmptyStateCard
          variant="card"
          icon={<FolderX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Category not found"
          description={`The requested category or subcategory ("${requestedId}") could not be found in the current catalog.`}
          actionLabel="Back to Categories"
          actionHref="/admin/categories"
        />
      </div>
    );
  }

  const isSubcategory = record.contentType === 'subcategory';

  function handleValidatedUpdate(updatedData: CategoryFormData) {
    setPreviewRecord((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        parentCategoryId: updatedData.parentCategoryId,
        name: updatedData.name,
        description: updatedData.description,
        icon: updatedData.icon,
        status: updatedData.status,
        updatedAt: 'Just now (UI preview)',
      };
    });
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/categories"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Categories
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            {isSubcategory ? 'Edit Subcategory' : 'Edit Category'}
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Category / Subcategory</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update the details of an existing category or subcategory.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Shared Category Form (Edit Mode) */}
        <AdminCategoryForm
          key={record.id}
          mode="edit"
          initialData={record}
          onValidatedSuccess={handleValidatedUpdate}
        />

        {/* Right Column: Category/Subcategory Info + Hierarchy Reference */}
        <aside
          aria-label={
            isSubcategory
              ? 'Subcategory information and hierarchy reference'
              : 'Category information and hierarchy reference'
          }
          className="flex flex-col gap-6 lg:col-span-4"
        >
          <AdminCategoryInfoCard record={previewRecord} />
          <AdminCategoryHierarchyCard />
        </aside>
      </div>
    </div>
  );
}
