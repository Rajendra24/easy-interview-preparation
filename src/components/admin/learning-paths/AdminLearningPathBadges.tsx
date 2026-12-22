import {
  Atom,
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Landmark,
  Layers,
  Monitor,
  School,
  Server,
  Target,
} from 'lucide-react';
import {ADMIN_CATEGORY_STATUS_OPTIONS} from '@/data/adminCategoryForm';
import type {
  AdminCategoryIconKey,
  AdminCategoryTone,
} from '@/types/adminCategories';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  LearningPathIconKey,
  LearningPathIconTone,
} from '@/types/adminLearningPaths';

const PATH_ICON_MAP: Record<LearningPathIconKey, typeof GraduationCap> = {
  'graduation-cap': GraduationCap,
  code: Code2,
  monitor: Monitor,
  landmark: Landmark,
  atom: Atom,
  'book-open': BookOpen,
  layers: Layers,
  server: Server,
  'bar-chart': BarChart3,
  briefcase: Briefcase,
  target: Target,
};

const PATH_TONE_CLASSES: Record<LearningPathIconTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/15',
  success: 'bg-success-bg text-success-text border-success/15',
  secondary:
    'bg-secondary-soft text-brand-secondary-text border-brand-secondary/20',
  warning: 'bg-warning-soft text-warning-text border-warning/20',
  info: 'bg-info-bg text-info-text border-info/20',
};

const CATEGORY_ICON_MAP: Record<AdminCategoryIconKey, typeof GraduationCap> = {
  school: GraduationCap,
  college: School,
  professional: Briefcase,
  job: Target,
};

const CATEGORY_PILL_CLASSES: Record<AdminCategoryTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/15',
  success: 'bg-success-bg text-success-text border-success/15',
  secondary:
    'bg-secondary-soft text-brand-secondary-text border-brand-secondary/20',
  warning: 'bg-warning-soft text-warning-text border-warning/20',
};

export function AdminLearningPathIconBadge({
  icon,
  tone,
}: {
  icon: LearningPathIconKey;
  tone: LearningPathIconTone;
}) {
  const Icon = PATH_ICON_MAP[icon] ?? Layers;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact border ${PATH_TONE_CLASSES[tone]}`}
    >
      <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
    </span>
  );
}

export function AdminLearningPathCategoryPill({
  name,
  icon,
  tone,
}: {
  name: string;
  icon: AdminCategoryIconKey;
  tone: AdminCategoryTone;
}) {
  const Icon = CATEGORY_ICON_MAP[icon] ?? GraduationCap;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-control border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${CATEGORY_PILL_CLASSES[tone]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
      <span className="text-ink">{name}</span>
    </span>
  );
}

export function AdminLearningPathSubcategoryBadge({name}: {name: string}) {
  return (
    <span className="inline-flex items-center rounded-pill border border-border bg-subtle px-2.5 py-1 type-caption font-medium text-ink-secondary whitespace-nowrap">
      {name}
    </span>
  );
}

export function AdminLearningPathStatusBadge({
  status,
}: {
  status: ContentStatus;
}) {
  const option =
    ADMIN_CATEGORY_STATUS_OPTIONS.find((item) => item.value === status) ??
    ADMIN_CATEGORY_STATUS_OPTIONS[0];

  return (
    <span
      className={`inline-flex items-center justify-center rounded-pill border px-3 py-1 type-caption font-semibold whitespace-nowrap ${option.badgeClass}`}
    >
      {option.label}
    </span>
  );
}
