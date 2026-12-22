'use client';

import Link from 'next/link';
import {ChevronRight, FolderX} from 'lucide-react';
import {AdminCategoryHierarchyCard} from '@/components/admin/categories/AdminCategoryReferencePanels';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  LearningPathMockStats,
  ResolvedLearningPath,
} from '@/types/adminLearningPaths';
import {AdminEditLearningPathForm} from './AdminEditLearningPathForm';
import {
  AdminLearningPathInfoCard,
  AdminLearningPathQuickExamplesCard,
} from './AdminLearningPathInfoCard';

interface AdminEditLearningPathViewProps {
  record: ResolvedLearningPath | null;
  stats: LearningPathMockStats | null;
}

export function AdminEditLearningPathView({
  record,
  stats,
}: AdminEditLearningPathViewProps) {
  if (!record || !stats) {
    return (
      <div className="flex flex-col gap-6">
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
              Edit Learning Path
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Edit Learning Path</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Update the details of an existing learning path.
          </p>
        </div>

        <EmptyStateCard
          variant="card"
          icon={<FolderX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Learning Path Not Found"
          description="The requested learning path could not be found."
          actionLabel="Back to Learning Paths"
          actionHref="/admin/learning-paths"
        />
      </div>
    );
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
            Edit Learning Path
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Learning Path</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update the details of an existing learning path.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Edit Form */}
        <AdminEditLearningPathForm key={record.id} record={record} />

        {/* Right Column: Info Card, Content Hierarchy & Quick Examples */}
        <aside
          aria-label="Learning path information and reference panels"
          className="flex flex-col gap-6 lg:col-span-4"
        >
          <AdminLearningPathInfoCard record={record} stats={stats} />
          <AdminCategoryHierarchyCard />
          <AdminLearningPathQuickExamplesCard />
        </aside>
      </div>
    </div>
  );
}
