import Link from 'next/link';
import {
  Calendar,
  Check,
  ExternalLink,
  GraduationCap,
  Info,
  Link2,
  Pencil,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {ADMIN_SUBJECT_EDIT_QUICK_NOTES} from '@/data/adminSubjects';
import type {AdminCategoryTone} from '@/types/adminCategories';
import type {ResolvedSubjectDetail} from '@/types/adminSubjects';
import {AdminSubjectIconBadge} from './AdminSubjectBadges';

interface AdminEditSubjectInfoPanelsProps {
  record: ResolvedSubjectDetail;
}

const ASSIGNMENT_ROW_TONE_CLASSES: Record<
  AdminCategoryTone,
  {container: string; icon: string}
> = {
  brand: {
    container: 'border-brand/20 bg-brand-soft/60 hover:border-brand/45',
    icon: 'text-brand',
  },
  success: {
    container: 'border-success/20 bg-success-bg/70 hover:border-success/45',
    icon: 'text-success-text',
  },
  secondary: {
    container:
      'border-secondary/20 bg-secondary-soft/75 hover:border-secondary/45',
    icon: 'text-secondary',
  },
  warning: {
    container: 'border-warning/25 bg-warning-soft/75 hover:border-warning/50',
    icon: 'text-warning-text',
  },
};

export function AdminEditSubjectInfoPanels({
  record,
}: AdminEditSubjectInfoPanelsProps) {
  return (
    <div className="flex flex-col gap-5">
      {/* 1. Subject Information (Saved Record Metadata) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Subject Information</h2>
        </div>

        {/* Saved Record Summary Bar */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-card-compact border border-brand/20 bg-brand-soft/55 px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <AdminSubjectIconBadge icon={record.icon} tone={record.tone} />
            <span className="truncate type-small font-semibold text-ink">
              {record.name}
            </span>
          </div>

          <AdminLearningPathStatusBadge status={record.status} />
        </div>

        {/* Saved Counts & Timestamps */}
        <dl className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <Link2
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Assigned Learning Paths</span>
            </dt>
            <dd className="text-right font-mono type-caption font-bold tabular-nums text-ink">
              {record.learningPathCount}
            </dd>
          </div>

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
              {record.createdAt ?? '—'}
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
              {record.updatedAt ?? '—'}
            </dd>
          </div>
        </dl>
      </DashboardCard>

      {/* 2. Current Learning Path Assignments (Saved Mappings) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">
            Current Learning Path Assignments (
            {record.assignedLearningPaths.length})
          </h2>
        </div>

        {record.assignedLearningPaths.length > 0 ? (
          <ul className="mt-4 flex flex-col gap-2.5">
            {record.assignedLearningPaths.map((path) => {
              const toneStyle = ASSIGNMENT_ROW_TONE_CLASSES[path.categoryTone];
              return (
                <li
                  key={path.id}
                  className={`flex items-center justify-between gap-3 rounded-card-compact border px-3.5 py-2.5 transition-colors duration-150 ease-out ${toneStyle.container}`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <GraduationCap
                      className={`h-icon-sm w-icon-sm shrink-0 ${toneStyle.icon}`}
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate type-small font-semibold text-ink">
                        {path.name}
                      </p>
                      <p className="truncate type-caption text-ink-secondary">
                        {path.categoryName} &gt; {path.subcategoryName}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/admin/learning-paths/${path.id}`}
                    aria-label={`Open ${path.name} learning path`}
                    title={`Edit ${path.name}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-ink-secondary transition-colors duration-150 ease-out hover:bg-surface/80 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    <ExternalLink
                      className="h-4 w-4"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 type-caption text-ink-muted">
            This subject is not currently assigned to any learning paths.
          </p>
        )}
      </DashboardCard>

      {/* 3. Quick Notes */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Quick Notes</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_SUBJECT_EDIT_QUICK_NOTES.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2 type-caption leading-relaxed text-ink-secondary"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  );
}
