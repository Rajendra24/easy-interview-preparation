import {
  ArrowDown,
  BookOpen,
  Check,
  Database,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Info,
  Layers,
  Link2,
  Monitor,
  PlayCircle,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  ADMIN_LESSON_CONTENT_TYPE_EXAMPLES,
  ADMIN_LESSON_KEY_GUIDELINES,
} from '@/data/adminLessons';
import type {AddLessonHierarchyPreview} from '@/types/adminLessons';

interface AdminAddLessonReferencePanelsProps {
  hierarchyPreview: AddLessonHierarchyPreview;
}

const EXAMPLE_TONE_CLASSES = {
  error: {
    card: 'border-error/20 bg-error-bg/70',
    icon: 'text-error-text',
  },
  secondary: {
    card: 'border-brand-secondary/20 bg-secondary-soft/75',
    icon: 'text-brand-secondary-text',
  },
  warning: {
    card: 'border-warning/25 bg-warning-soft/75',
    icon: 'text-warning-text',
  },
  success: {
    card: 'border-success/20 bg-success-bg/70',
    icon: 'text-success-text',
  },
} as const;

function renderContentTypeIcon(
  icon: (typeof ADMIN_LESSON_CONTENT_TYPE_EXAMPLES)[number]['icon'],
  iconClass: string,
) {
  const cls = `h-icon-sm w-icon-sm shrink-0 ${iconClass}`;
  switch (icon) {
    case 'video':
      return <PlayCircle className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'article':
      return <FileText className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'pdf':
      return (
        <FileSpreadsheet className={cls} strokeWidth={1.85} aria-hidden="true" />
      );
    case 'link':
      return <Link2 className={cls} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function AdminAddLessonReferencePanels({
  hierarchyPreview,
}: AdminAddLessonReferencePanelsProps) {
  const hierarchyNodes = [
    {
      id: 'category',
      label: 'Category',
      value: hierarchyPreview.categoryName,
      Icon: GraduationCap,
      badgeClass: 'bg-warning-soft text-warning-text',
    },
    {
      id: 'subcategory',
      label: 'Subcategory',
      value: hierarchyPreview.subcategoryName,
      Icon: Layers,
      badgeClass: 'bg-secondary-soft text-brand-secondary-text',
    },
    {
      id: 'learning-path',
      label: 'Learning Path',
      value: hierarchyPreview.learningPathName,
      Icon: Monitor,
      badgeClass: 'bg-secondary-soft/80 text-brand-secondary-text',
    },
    {
      id: 'subject',
      label: 'Subject',
      value: hierarchyPreview.subjectName,
      Icon: Database,
      badgeClass: 'bg-brand-soft text-brand',
    },
    {
      id: 'section',
      label: 'Section',
      value: hierarchyPreview.sectionName,
      Icon: Layers,
      badgeClass: 'bg-info-bg text-info-text',
    },
    {
      id: 'topic',
      label: 'Topic',
      value: hierarchyPreview.topicName,
      Icon: BookOpen,
      badgeClass: 'bg-warning-soft/85 text-warning-text',
    },
  ] as const;

  const displayLessonTitle =
    hierarchyPreview.lessonTitle.trim() || 'Untitled Lesson';

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Live Lesson Hierarchy Diagram */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Lesson Hierarchy</h2>
        </div>

        <ol className="mt-4 flex flex-col items-stretch">
          {hierarchyNodes.map(({id, label, value, Icon, badgeClass}) => (
            <li key={id} className="flex flex-col">
              <div className="flex items-center gap-2.5 rounded-control border border-border bg-canvas/55 px-2.5 py-2 dark:bg-subtle/25">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2 py-1 type-caption font-semibold ${badgeClass}`}
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>

                <span
                  className={[
                    'min-w-0 flex-1 truncate type-caption',
                    value ? 'font-semibold text-ink' : 'italic text-ink-muted',
                  ].join(' ')}
                >
                  {value ?? 'Not selected'}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="flex justify-center py-0.5 text-ink-muted"
              >
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
              </div>
            </li>
          ))}

          {/* Current Lesson Node */}
          <li>
            <div className="flex items-center gap-2.5 rounded-control border border-brand/30 bg-brand-soft px-3 py-2.5">
              <PlayCircle
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <span className="type-caption font-semibold text-brand">
                  Lesson (You are here)
                </span>
                <p className="truncate type-small font-semibold text-ink">
                  {displayLessonTitle}
                </p>
              </div>
            </div>
          </li>
        </ol>
      </DashboardCard>

      {/* 2. What is a Lesson? */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <h2 className="type-h4 text-ink">What is a Lesson?</h2>
            <p className="mt-1.5 type-caption leading-relaxed text-ink-secondary">
              A Lesson is a learning unit under a Topic that contains
              explanations, examples and study material such as videos, notes,
              PDFs or external resources.
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* 3. Key Guidelines */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Key Guidelines</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_LESSON_KEY_GUIDELINES.map((guideline) => (
            <li
              key={guideline}
              className="flex items-start gap-2 type-caption leading-relaxed text-ink-secondary"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{guideline}</span>
            </li>
          ))}
        </ul>
      </DashboardCard>

      {/* 4. Content Type Examples */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Content Type Examples</h2>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ADMIN_LESSON_CONTENT_TYPE_EXAMPLES.map((item) => {
            const toneStyle = EXAMPLE_TONE_CLASSES[item.tone];
            return (
              <div
                key={item.id}
                className={`flex items-start gap-2.5 rounded-card-compact border p-3 ${toneStyle.card}`}
              >
                {renderContentTypeIcon(item.icon, toneStyle.icon)}
                <div className="min-w-0">
                  <p className="type-caption font-semibold text-ink">
                    {item.title}
                  </p>
                  <p className="type-caption text-ink-secondary">
                    ({item.subtitle})
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </DashboardCard>
    </div>
  );
}
