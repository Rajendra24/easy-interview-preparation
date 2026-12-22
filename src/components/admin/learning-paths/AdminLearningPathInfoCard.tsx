import {
  Calendar,
  HelpCircle,
  Info,
  Layers,
  ListChecks,
  Pencil,
  Play,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {ADMIN_LEARNING_PATH_REFERENCE_EXAMPLES} from '@/data/adminLearningPaths';
import type {
  LearningPathMockStats,
  ResolvedLearningPath,
} from '@/types/adminLearningPaths';
import {AdminLearningPathStatusBadge} from './AdminLearningPathBadges';
import {AdminLearningPathFormIconBadge} from './AdminLearningPathIconPicker';

interface AdminLearningPathInfoCardProps {
  record: ResolvedLearningPath;
  stats: LearningPathMockStats;
}

export function AdminLearningPathInfoCard({
  record,
  stats,
}: AdminLearningPathInfoCardProps) {
  const metricItems = [
    {
      id: 'subjects',
      label: 'Subjects',
      value: record.subjectCount,
      Icon: Layers,
      iconClass: 'bg-success-bg text-success-text',
    },
    {
      id: 'sections',
      label: 'Sections',
      value: stats.sectionCount,
      Icon: ListChecks,
      iconClass: 'bg-secondary-soft text-brand-secondary-text',
    },
    {
      id: 'lessons',
      label: 'Lessons',
      value: stats.lessonCount,
      Icon: Play,
      iconClass: 'bg-brand-soft text-brand',
    },
    {
      id: 'questions',
      label: 'Questions',
      value: stats.questionCount,
      Icon: HelpCircle,
      iconClass: 'bg-secondary-soft text-brand-secondary-text',
    },
  ] as const;

  return (
    <DashboardCard>
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
          <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <h2 className="type-h4 text-ink">Learning Path Information</h2>
      </div>

      {/* Saved Record Summary Header */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-card-compact border border-brand/20 bg-brand-soft/60 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <AdminLearningPathFormIconBadge iconId={record.icon} />
          <span className="truncate type-small font-semibold text-ink">
            {record.name}
          </span>
        </div>

        <AdminLearningPathStatusBadge status={record.status} />
      </div>

      {/* 4 Record-Specific Mock Metrics */}
      <dl className="mt-4 grid grid-cols-2 gap-2.5">
        {metricItems.map(({id, label, value, Icon, iconClass}) => (
          <div
            key={id}
            className="flex items-center gap-2.5 rounded-card-compact border border-border bg-canvas/50 p-2.5 dark:bg-subtle/25"
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control ${iconClass}`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <div className="min-w-0">
              <dd className="font-mono type-small font-bold tabular-nums text-ink">
                {value.toLocaleString('en-US')}
              </dd>
              <dt className="truncate type-caption text-ink-secondary">
                {label}
              </dt>
            </div>
          </div>
        ))}
      </dl>

      {/* Created / Last Updated Timestamps */}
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
  );
}

export function AdminLearningPathQuickExamplesCard() {
  return (
    <DashboardCard>
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
          <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <h2 className="type-h4 text-ink">Quick Examples</h2>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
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
              <span>
                ({example.category} &rarr; {example.subcategory})
              </span>
            </span>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
