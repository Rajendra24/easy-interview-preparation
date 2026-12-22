'use client';

import Link from 'next/link';
import {ChevronRight} from 'lucide-react';
import {AdminAddLearningPathForm} from './AdminAddLearningPathForm';
import {AdminLearningPathReferencePanels} from './AdminLearningPathReferencePanels';

export function AdminAddLearningPathView() {
  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/learning-paths"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Learning Paths
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Add Learning Path
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Add Learning Path</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Create a new learning path under a specific category and subcategory.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Main Add Form */}
        <AdminAddLearningPathForm />

        {/* Right Column: Reference Information & Hierarchy */}
        <aside
          aria-label="Learning path reference and hierarchy"
          className="lg:col-span-4"
        >
          <AdminLearningPathReferencePanels />
        </aside>
      </div>
    </div>
  );
}
