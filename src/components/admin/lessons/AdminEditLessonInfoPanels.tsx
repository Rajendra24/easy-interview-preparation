import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Info,
  Layers,
  Link2,
  Monitor,
  Pencil,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  ADMIN_LESSON_CONTENT_TYPE_LABELS,
  ADMIN_LESSON_EDIT_QUICK_NOTES,
} from '@/data/adminLessons';
import type {
  AddLessonHierarchyPreview,
  LessonContentType,
  LessonMockStats,
  ResolvedLessonDetail,
} from '@/types/adminLessons';

interface AdminEditLessonInfoPanelsProps {
  record: ResolvedLessonDetail;
  stats: LessonMockStats;
  hierarchyPreview: AddLessonHierarchyPreview;
}

const CONTENT_TYPE_VISUAL: Record<
  LessonContentType,
  {
    tileClass: string;
    iconClass: string;
    MetaIcon: typeof PlayCircle;
    TileIcon: typeof Code2;
  }
> = {
  video: {
    tileClass: 'border-brand/25 bg-brand-soft',
    iconClass: 'text-brand',
    MetaIcon: PlayCircle,
    TileIcon: Code2,
  },
  article: {
    tileClass: 'border-brand-secondary/25 bg-secondary-soft',
    iconClass: 'text-brand-secondary-text',
    MetaIcon: FileText,
    TileIcon: FileText,
  },
  pdf: {
    tileClass: 'border-warning/30 bg-warning-soft',
    iconClass: 'text-warning-text',
    MetaIcon: FileSpreadsheet,
    TileIcon: FileSpreadsheet,
  },
  external_link: {
    tileClass: 'border-success/25 bg-success-bg',
    iconClass: 'text-success-text',
    MetaIcon: Link2,
    TileIcon: Link2,
  },
};

export function AdminEditLessonInfoPanels({
  record,
  stats,
  hierarchyPreview,
}: AdminEditLessonInfoPanelsProps) {
  const visual = CONTENT_TYPE_VISUAL[record.contentType];
  const MetaContentIcon = visual.MetaIcon;
  const TileIcon = visual.TileIcon;

  const topRowNodes = [
    {
      id: 'category',
      label: 'Category',
      value: hierarchyPreview.categoryName,
      Icon: GraduationCap,
      cardClass: 'border-warning/25 bg-warning-soft/75',
      iconClass: 'text-warning-text',
    },
    {
      id: 'subcategory',
      label: 'Subcategory',
      value: hierarchyPreview.subcategoryName,
      Icon: Layers,
      cardClass: 'border-brand-secondary/20 bg-secondary-soft/75',
      iconClass: 'text-brand-secondary-text',
    },
    {
      id: 'learning-path',
      label: 'Learning Path',
      value: hierarchyPreview.learningPathName,
      Icon: Monitor,
      cardClass: 'border-brand/20 bg-brand-soft/65',
      iconClass: 'text-brand',
    },
    {
      id: 'subject',
      label: 'Subject',
      value: hierarchyPreview.subjectName,
      Icon: Database,
      cardClass: 'border-success/20 bg-success-bg/70',
      iconClass: 'text-success-text',
    },
  ] as const;

  const bottomRowNodes = [
    {
      id: 'section',
      label: 'Section',
      value: hierarchyPreview.sectionName,
      Icon: Layers,
      cardClass: 'border-success/20 bg-success-bg/70',
      iconClass: 'text-success-text',
    },
    {
      id: 'topic',
      label: 'Topic',
      value: hierarchyPreview.topicName,
      Icon: BookOpen,
      cardClass: 'border-warning/25 bg-warning-soft/75',
      iconClass: 'text-warning-text',
    },
  ] as const;

  const displayLessonTitle =
    hierarchyPreview.lessonTitle.trim() || 'Untitled Lesson';

  const statTiles = [
    {
      id: 'views',
      label: 'Views',
      value: stats.views != null ? stats.views.toLocaleString('en-US') : '—',
      Icon: Eye,
      tileClass: 'bg-secondary-soft/65 border-brand-secondary/20',
      iconWrapClass: 'bg-surface/80 text-brand-secondary-text',
    },
    {
      id: 'learners',
      label: 'Learners',
      value:
        stats.learners != null ? stats.learners.toLocaleString('en-US') : '—',
      Icon: Users,
      tileClass: 'bg-brand-soft/65 border-brand/20',
      iconWrapClass: 'bg-surface/80 text-brand',
    },
    {
      id: 'completion',
      label: 'Completion',
      value:
        stats.completionPercentage != null
          ? `${stats.completionPercentage}%`
          : '—',
      Icon: CheckCircle2,
      tileClass: 'bg-success-bg/70 border-success/20',
      iconWrapClass: 'bg-surface/80 text-success-text',
    },
    {
      id: 'rating',
      label: 'Rating',
      value: stats.rating != null ? stats.rating.toFixed(1) : '—',
      Icon: Star,
      tileClass: 'bg-warning-soft/75 border-warning/25',
      iconWrapClass: 'bg-surface/80 text-warning-text',
    },
  ] as const;

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Lesson Information (Saved Record Metadata — never mutates on unsaved form edits) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Lesson Information</h2>
        </div>

        {/* Saved Lesson Thumbnail / Title / Status */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              aria-hidden="true"
              className={`relative flex h-13 w-18 shrink-0 items-center justify-center rounded-control border ${visual.tileClass}`}
            >
              <TileIcon
                className={`h-6 w-6 ${visual.iconClass}`}
                strokeWidth={1.9}
              />
            </div>

            <div className="min-w-0">
              <p className="line-clamp-2 type-small font-bold text-ink">
                {record.title}
              </p>
              <p className="mt-0.5 truncate font-mono type-caption text-ink-muted">
                {record.slug}
              </p>
            </div>
          </div>

          <AdminLearningPathStatusBadge status={record.status} />
        </div>

        {/* Saved Metadata Rows */}
        <dl className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <MetaContentIcon
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Content Type</span>
            </dt>
            <dd className="text-right type-caption font-semibold text-ink">
              {ADMIN_LESSON_CONTENT_TYPE_LABELS[record.contentType]}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <Clock
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Duration</span>
            </dt>
            <dd className="text-right font-mono type-caption font-semibold tabular-nums text-ink">
              {record.durationMinutes}{' '}
              {record.durationMinutes === 1 ? 'minute' : 'minutes'}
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

      {/* 2. Hierarchy Preview (Live Pending Form State) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Hierarchy Preview</h2>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          {/* Row 1: Category -> Subcategory -> Learning Path -> Subject */}
          <ol
            aria-label="Top content hierarchy levels"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {topRowNodes.map(({id, label, value, Icon, cardClass, iconClass}) => (
              <li
                key={id}
                title={`${label}: ${value ?? 'Not selected'}`}
                className={`flex min-w-0 flex-col items-center justify-center rounded-card-compact border px-2 py-2.5 text-center ${cardClass}`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${iconClass}`}
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span className="sr-only">{label}: </span>
                <span
                  className={[
                    'mt-1.5 line-clamp-2 w-full type-caption leading-tight',
                    value
                      ? 'font-semibold text-ink'
                      : 'italic text-ink-muted',
                  ].join(' ')}
                >
                  {value ?? 'Not selected'}
                </span>
              </li>
            ))}
          </ol>

          {/* Row Connector */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-2 text-ink-muted"
          >
            <span className="h-px flex-1 bg-border" />
            <ArrowDown className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Row 2: Section -> Topic -> Lesson */}
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              {bottomRowNodes.map(
                ({id, label, value, Icon, cardClass, iconClass}) => (
                  <div
                    key={id}
                    title={`${label}: ${value ?? 'Not selected'}`}
                    className={`flex min-w-0 flex-col items-center justify-center rounded-card-compact border px-2.5 py-2 text-center ${cardClass}`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${iconClass}`}
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span className="sr-only">{label}: </span>
                    <span
                      className={[
                        'mt-1 line-clamp-2 w-full type-caption leading-tight',
                        value
                          ? 'font-semibold text-ink'
                          : 'italic text-ink-muted',
                      ].join(' ')}
                    >
                      {value ?? 'Not selected'}
                    </span>
                  </div>
                ),
              )}
            </div>

            {/* Active Lesson Highlight Card */}
            <div className="flex items-center gap-2.5 rounded-card-compact border border-brand/35 bg-brand-soft px-3 py-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-surface/85 text-brand"
              >
                <PlayCircle className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 type-caption font-semibold text-brand">
                  <span>Lesson</span>
                  <ArrowRight
                    className="h-3 w-3 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <p className="truncate type-small font-semibold text-ink">
                  {displayLessonTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* 3. Lesson Stats (Mock) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Lesson Stats (Mock)</h2>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {statTiles.map(({id, label, value, Icon, tileClass, iconWrapClass}) => (
            <div
              key={id}
              className={`flex items-center gap-2.5 rounded-card-compact border px-3 py-2.5 ${tileClass}`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill ${iconWrapClass}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-mono type-small font-bold tabular-nums text-ink">
                  {value}
                </p>
                <p className="truncate type-caption text-ink-secondary">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* 4. Quick Notes */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Quick Notes</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_LESSON_EDIT_QUICK_NOTES.map((note) => (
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
