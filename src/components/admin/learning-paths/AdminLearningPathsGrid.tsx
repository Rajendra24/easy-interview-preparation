'use client';

import {Layers} from 'lucide-react';
import type {ResolvedLearningPath} from '@/types/adminLearningPaths';
import {AdminLearningPathActionMenu} from './AdminLearningPathActionMenu';
import {
  AdminLearningPathCategoryPill,
  AdminLearningPathIconBadge,
  AdminLearningPathStatusBadge,
  AdminLearningPathSubcategoryBadge,
} from './AdminLearningPathBadges';

interface AdminLearningPathsGridProps {
  learningPaths: ResolvedLearningPath[];
  onToggleArchive: (learningPath: ResolvedLearningPath) => void;
}

export function AdminLearningPathsGrid({
  learningPaths,
  onToggleArchive,
}: AdminLearningPathsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {learningPaths.map((path) => (
        <article
          key={path.id}
          className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card transition-colors duration-200 ease-out hover:border-brand/40"
        >
          <div>
            {/* Icon, Name & Status */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <AdminLearningPathIconBadge icon={path.icon} tone={path.tone} />
                <div className="min-w-0">
                  <h3 className="truncate type-h4 text-ink">{path.name}</h3>
                </div>
              </div>

              <AdminLearningPathStatusBadge status={path.status} />
            </div>

            {/* Category & Subcategory Relationship Badges */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <AdminLearningPathCategoryPill
                name={path.categoryName}
                icon={path.categoryIcon}
                tone={path.categoryTone}
              />
              <AdminLearningPathSubcategoryBadge name={path.subcategoryName} />
            </div>

            {/* Description */}
            <p className="mt-3 line-clamp-2 type-small text-ink-secondary">
              {path.description}
            </p>
          </div>

          {/* Footer: Subject Count + Actions */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3.5">
            <div className="inline-flex items-center gap-2 type-small text-ink-secondary">
              <Layers
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span className="font-mono font-bold tabular-nums text-ink">
                {path.subjectCount}
              </span>
              <span className="type-caption text-ink-muted">
                {path.subjectCount === 1 ? 'Subject' : 'Subjects'}
              </span>
            </div>

            <AdminLearningPathActionMenu
              learningPath={path}
              openUpward
              onToggleArchive={onToggleArchive}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
