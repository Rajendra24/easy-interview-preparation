import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  Flag,
  Folder,
  GitFork,
  GraduationCap,
  Info,
  Layers,
  School,
  Target,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {ADMIN_HIERARCHY_EXAMPLES} from '@/data/adminCategoryForm';
import type {CategoryIconTone} from '@/types/adminCategoryForm';

const EXAMPLE_ICONS = {
  'graduation-cap': GraduationCap,
  school: School,
  briefcase: Briefcase,
  target: Target,
} as const;

const EXAMPLE_TONE_CLASSES: Record<CategoryIconTone, string> = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success-bg text-success-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  warning: 'bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
};

const HIERARCHY_STEPS = [
  {
    id: 'category',
    label: 'Category',
    example: 'e.g. School Student',
    Icon: Folder,
    boxClass: 'bg-brand-soft border-brand/20 text-brand',
  },
  {
    id: 'subcategory',
    label: 'Subcategory',
    example: 'e.g. Class 10',
    Icon: GitFork,
    boxClass: 'bg-success-bg border-success/20 text-success-text',
  },
  {
    id: 'learning-path',
    label: 'Learning Path',
    example: 'e.g. CBSE Class 10',
    Icon: Flag,
    boxClass: 'bg-secondary-soft border-brand-secondary/25 text-brand-secondary-text',
  },
  {
    id: 'subject',
    label: 'Subject',
    example: 'e.g. Mathematics',
    Icon: Layers,
    boxClass: 'bg-info-bg border-info/20 text-info-text',
  },
] as const;

export function AdminCategoryHierarchyCard() {
  return (
    <DashboardCard>
      <div className="flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex shrink-0 text-brand"
        >
          <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <h2 className="type-h4 text-ink">Content Hierarchy (Reference)</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Our content is organized in a structured hierarchy.
          </p>
        </div>
      </div>

      <ol className="mt-5 flex flex-col gap-1.5">
        {HIERARCHY_STEPS.map(({id, label, example, Icon, boxClass}) => (
          <li key={id} className="flex flex-col">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex min-w-40 items-center gap-2.5 rounded-card-compact border px-3.5 py-2.5 type-small font-semibold ${boxClass}`}
              >
                <Icon
                  className="h-icon-sm w-icon-sm shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span className="text-ink">{label}</span>
              </span>
              <span className="type-caption text-ink-secondary">{example}</span>
            </div>

            <div className="pl-16 py-0.5" aria-hidden="true">
              <ArrowDown
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.75}
              />
            </div>
          </li>
        ))}

        <li>
          <div className="flex items-center gap-2.5 rounded-card-compact border border-warning/25 bg-warning-soft px-3.5 py-2.5">
            <BookOpen
              className="h-icon-sm w-icon-sm shrink-0 text-warning-text"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span className="type-small font-semibold text-ink">
              Section &rarr; Topic &rarr; Lesson / Question
            </span>
          </div>
        </li>
      </ol>
    </DashboardCard>
  );
}

export function AdminCategoryReferencePanels() {
  return (
    <div className="flex flex-col gap-6">
      {/* Content Hierarchy Reference Card (Informational Only) */}
      <AdminCategoryHierarchyCard />

      {/* Examples Card (Category -> Subcategory) */}
      <DashboardCard>
        <div className="mb-4 flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Target className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Examples</h2>
        </div>

        <ul className="flex flex-col gap-2.5">
          {ADMIN_HIERARCHY_EXAMPLES.map((item) => {
            const Icon = EXAMPLE_ICONS[item.icon];
            const toneClass = EXAMPLE_TONE_CLASSES[item.tone];

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-card-compact border border-border bg-canvas/60 px-3 py-2.5 dark:bg-subtle/30"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control ${toneClass}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.85} />
                </span>

                <div className="flex min-w-0 flex-wrap items-center gap-1.5 type-small">
                  <span className="font-semibold text-ink">{item.category}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="text-ink-secondary">{item.subcategory}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </DashboardCard>
    </div>
  );
}
