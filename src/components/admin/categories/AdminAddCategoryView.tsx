'use client';

import Link from 'next/link';
import {ChevronRight} from 'lucide-react';
import {AdminCategoryForm} from './AdminCategoryForm';
import {AdminCategoryReferencePanels} from './AdminCategoryReferencePanels';

export function AdminAddCategoryView() {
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
            Add Category / Subcategory
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Add Category / Subcategory</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Create a new top-level category or add a subcategory under an existing
          category.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Shared Category Form (Create Mode) */}
        <AdminCategoryForm mode="create" />

        {/* Right Column: Reference Hierarchy & Examples */}
        <aside
          aria-label="Category hierarchy reference and examples"
          className="lg:col-span-4"
        >
          <AdminCategoryReferencePanels />
        </aside>
      </div>
    </div>
  );
}
