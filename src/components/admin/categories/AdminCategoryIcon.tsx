import {Briefcase, GraduationCap, School, Target} from 'lucide-react';
import type {
  AdminCategoryIconKey,
  AdminCategoryStatus,
  AdminCategoryTone,
} from '@/types/adminCategories';

const ICON_MAP: Record<AdminCategoryIconKey, typeof GraduationCap> = {
  school: GraduationCap,
  college: School,
  professional: Briefcase,
  job: Target,
};

const TONE_BOX_CLASSES: Record<AdminCategoryTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/15',
  success: 'bg-success-bg text-success-text border-success/15',
  secondary: 'bg-secondary-soft text-brand-secondary-text border-brand-secondary/20',
  warning: 'bg-warning-soft text-warning-text border-warning/20',
};

const STATUS_BADGE_MAP: Record<
  AdminCategoryStatus,
  {label: string; className: string}
> = {
  published: {
    label: 'Published',
    className: 'bg-success-bg text-success-text border-success/20',
  },
  draft: {
    label: 'Draft',
    className: 'bg-brand-soft text-brand border-brand/20',
  },
  'in-review': {
    label: 'In Review',
    className: 'bg-warning-soft text-warning-text border-warning/20',
  },
  archived: {
    label: 'Archived',
    className: 'bg-subtle text-ink-muted border-border',
  },
};

export function AdminCategoryIconBadge({
  icon,
  tone,
}: {
  icon: AdminCategoryIconKey;
  tone: AdminCategoryTone;
}) {
  const Icon = ICON_MAP[icon];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact border ${TONE_BOX_CLASSES[tone]}`}
    >
      <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
    </span>
  );
}

export function AdminCategoryStatusBadge({
  status,
}: {
  status: AdminCategoryStatus;
}) {
  const config = STATUS_BADGE_MAP[status];

  return (
    <span
      className={`inline-flex items-center justify-center rounded-pill border px-3 py-1 type-caption font-semibold whitespace-nowrap ${config.className}`}
    >
      {config.label}
    </span>
  );
}
