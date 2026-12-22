'use client';

import type {AdminCategoryRecord} from '@/types/adminCategories';
import {AdminCategoryActionMenu} from './AdminCategoryActionMenu';
import {
  AdminCategoryIconBadge,
  AdminCategoryStatusBadge,
} from './AdminCategoryIcon';

interface AdminCategoriesGridProps {
  categories: AdminCategoryRecord[];
  onToggleArchive: (category: AdminCategoryRecord) => void;
}

export function AdminCategoriesGrid({
  categories,
  onToggleArchive,
}: AdminCategoriesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => (
        <article
          key={category.id}
          className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card transition-colors duration-200 ease-out hover:border-brand/40"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <AdminCategoryIconBadge
                  icon={category.icon}
                  tone={category.tone}
                />
                <div className="min-w-0">
                  <h3 className="truncate type-h4 text-ink">{category.name}</h3>
                </div>
              </div>

              <AdminCategoryStatusBadge status={category.status} />
            </div>

            <p className="mt-3 type-small text-ink-secondary">
              {category.description}
            </p>
          </div>

          <div className="mt-5">
            <dl className="grid grid-cols-3 gap-2 rounded-card-compact border border-border bg-canvas/60 p-3 text-center dark:bg-subtle/30">
              <div>
                <dt className="type-caption text-ink-muted">Subcategories</dt>
                <dd className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink">
                  {category.subcategoriesCount}
                </dd>
              </div>
              <div className="border-x border-border">
                <dt className="type-caption text-ink-muted">Paths</dt>
                <dd className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink">
                  {category.learningPathsCount}
                </dd>
              </div>
              <div>
                <dt className="type-caption text-ink-muted">Subjects</dt>
                <dd className="mt-0.5 font-mono type-small font-bold tabular-nums text-ink">
                  {category.subjectsCount}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="type-caption text-ink-muted">
                Illustrative catalog counts
              </span>

              <AdminCategoryActionMenu
                category={category}
                openUpward
                onToggleArchive={onToggleArchive}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
