import {
  Calendar,
  Flag,
  Folder,
  GitFork,
  Info,
  Layers,
  Pencil,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  ADMIN_CATEGORY_STATUS_OPTIONS,
  getParentCategoryNameById,
} from '@/data/adminCategoryForm';
import type {CategoryRecord} from '@/types/adminCategoryForm';
import {AdminCategoryFormIconBadge} from './AdminCategoryIconPicker';

interface AdminCategoryInfoCardProps {
  record: CategoryRecord;
}

export function AdminCategoryInfoCard({record}: AdminCategoryInfoCardProps) {
  const isSubcategory = record.contentType === 'subcategory';
  const parentName = isSubcategory
    ? getParentCategoryNameById(record.parentCategoryId)
    : null;

  const statusMeta =
    ADMIN_CATEGORY_STATUS_OPTIONS.find(
      (option) => option.value === record.status,
    ) ?? ADMIN_CATEGORY_STATUS_OPTIONS[0];

  return (
    <DashboardCard>
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
          <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <h2 className="type-h4 text-ink">
          {isSubcategory ? 'Subcategory Information' : 'Category Information'}
        </h2>
      </div>

      {/* Selected Record Summary Header */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-card-compact border border-brand/20 bg-brand-soft/60 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <AdminCategoryFormIconBadge iconId={record.icon} />
          <span className="truncate type-small font-semibold text-ink">
            {record.name}
          </span>
        </div>

        <span
          className={`inline-flex shrink-0 items-center rounded-pill border px-3 py-1 type-caption font-semibold whitespace-nowrap ${statusMeta.badgeClass}`}
        >
          {statusMeta.label}
        </span>
      </div>

      {/* Parent Category Row (Subcategory only) */}
      {isSubcategory && parentName && (
        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-card-compact border border-border bg-canvas/60 px-3.5 py-2.5 dark:bg-subtle/30">
          <span className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
            <Folder
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>Parent Category</span>
          </span>
          <span className="truncate type-small font-semibold text-ink">
            {parentName}
          </span>
        </div>
      )}

      {/* Counts Summary Row */}
      <dl
        className={[
          'mt-4 grid gap-3',
          isSubcategory ? 'grid-cols-2' : 'grid-cols-3',
        ].join(' ')}
      >
        {!isSubcategory && (
          <div className="flex items-center gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-2.5 dark:bg-subtle/25">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-success-bg text-success-text"
            >
              <GitFork className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <div className="min-w-0">
              <dd className="font-mono type-small font-bold tabular-nums text-ink">
                {record.subcategoriesCount ?? 0}
              </dd>
              <dt className="truncate type-caption text-ink-secondary">
                Subcategories
              </dt>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-2.5 dark:bg-subtle/25">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-secondary-soft text-brand-secondary-text"
          >
            <Flag className="h-4 w-4" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <dd className="font-mono type-small font-bold tabular-nums text-ink">
              {record.learningPathsCount ?? 0}
            </dd>
            <dt className="truncate type-caption text-ink-secondary">
              Learning Paths
            </dt>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-2.5 dark:bg-subtle/25">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-info-bg text-info-text"
          >
            <Layers className="h-4 w-4" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <dd className="font-mono type-small font-bold tabular-nums text-ink">
              {record.subjectsCount ?? 0}
            </dd>
            <dt className="truncate type-caption text-ink-secondary">
              Subjects
            </dt>
          </div>
        </div>
      </dl>

      {/* Created / Updated Timestamps */}
      <dl className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
            <Calendar
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Created On</span>
          </dt>
          <dd className="text-right type-caption font-semibold text-ink">
            {record.createdAt}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
            <Pencil
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Last Updated</span>
          </dt>
          <dd className="text-right type-caption font-semibold text-ink">
            {record.updatedAt}
          </dd>
        </div>
      </dl>
    </DashboardCard>
  );
}
