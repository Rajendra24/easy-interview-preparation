import {Flag, Info} from 'lucide-react';
import {AdminCategoryHierarchyCard} from '@/components/admin/categories/AdminCategoryReferencePanels';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {ADMIN_LEARNING_PATH_REFERENCE_EXAMPLES} from '@/data/adminLearningPaths';

export function AdminLearningPathReferencePanels() {
  return (
    <div className="flex flex-col gap-6">
      {/* Informational Card: What is a Learning Path? + Examples */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <h2 className="type-h4 text-ink">What is a Learning Path?</h2>
            <p className="mt-1.5 type-caption leading-relaxed text-ink-secondary">
              A Learning Path is a structured learning plan under a Subcategory
              that groups related subjects and learning content, including
              lessons, topics and questions.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-card-compact border border-brand/20 bg-brand-soft/50 p-4">
          <div className="flex items-center gap-2">
            <Flag
              className="h-icon-sm w-icon-sm shrink-0 text-brand"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <h3 className="type-small font-semibold text-ink">Examples</h3>
          </div>

          <ul className="mt-3 flex flex-col gap-2.5">
            {ADMIN_LEARNING_PATH_REFERENCE_EXAMPLES.map((example) => (
              <li
                key={example.id}
                className="flex items-start gap-2 type-caption text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-pill bg-brand"
                />
                <span>
                  <span className="font-semibold text-ink">{example.name}</span>{' '}
                  <span className="text-ink-secondary">
                    (under: {example.category} &rarr; {example.subcategory})
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DashboardCard>

      {/* Reused Content Hierarchy Reference Card */}
      <AdminCategoryHierarchyCard />
    </div>
  );
}
