import {BookOpen, Flag, GitFork, Layers} from 'lucide-react';
import type {
  AdminCategoriesCatalogTotals,
  AdminCategoryRecord,
} from '@/types/adminCategories';

interface AdminCategoriesSummaryCardsProps {
  categories: AdminCategoryRecord[];
  catalogTotals: AdminCategoriesCatalogTotals;
}

export function AdminCategoriesSummaryCards({
  categories,
  catalogTotals,
}: AdminCategoriesSummaryCardsProps) {
  // Derived directly from the active mock category records
  const totalCategories = categories.length;
  const totalSubcategories = categories.reduce(
    (sum, category) => sum + category.subcategoriesCount,
    0,
  );

  const summaryItems = [
    {
      id: 'total-categories',
      value: totalCategories,
      label: 'Total Categories',
      Icon: Layers,
      cardClass: 'bg-brand-soft border-brand/20',
      iconClass: 'bg-brand/15 text-brand',
    },
    {
      id: 'total-subcategories',
      value: totalSubcategories,
      label: 'Total Subcategories',
      Icon: GitFork,
      cardClass: 'bg-success-bg border-success/20',
      iconClass: 'bg-success/15 text-success-text',
    },
    {
      id: 'total-learning-paths',
      value: catalogTotals.totalLearningPaths,
      label: 'Total Learning Paths',
      Icon: Flag,
      cardClass: 'bg-secondary-soft border-brand-secondary/25',
      iconClass: 'bg-brand-secondary/15 text-brand-secondary-text',
    },
    {
      id: 'total-subjects',
      value: catalogTotals.totalSubjects,
      label: 'Total Subjects',
      Icon: BookOpen,
      cardClass: 'bg-warning-soft border-warning/25',
      iconClass: 'bg-warning/15 text-warning-text',
    },
  ] as const;

  return (
    <section aria-label="Categories overview summary">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryItems.map(({id, value, label, Icon, cardClass, iconClass}) => (
          <div
            key={id}
            className={`flex min-h-24 items-center gap-4 rounded-card border p-5 shadow-card transition-colors duration-200 ease-out ${cardClass}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact ${iconClass}`}
            >
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
            </span>

            <div className="min-w-0">
              <p className="type-h1 font-bold leading-none tabular-nums text-ink">
                {value.toLocaleString('en-US')}
              </p>
              <p className="mt-1.5 truncate type-small font-medium text-ink-secondary">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
