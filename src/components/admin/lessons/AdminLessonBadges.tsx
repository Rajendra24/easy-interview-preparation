import {
  BookOpen,
  Briefcase,
  ChevronRight,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Monitor,
  PlayCircle,
  Tag,
  Target,
} from 'lucide-react';
import type {AdminCategoryIconKey, AdminCategoryTone} from '@/types/adminCategories';
import type {LessonIconTone, ResolvedLesson} from '@/types/adminLessons';

const LESSON_ICON_TONE_CLASSES: Record<LessonIconTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/20',
  success: 'bg-success-bg text-success-text border-success/20',
  secondary:
    'bg-secondary-soft text-brand-secondary-text border-brand-secondary/20',
  warning: 'bg-warning-soft text-warning-text border-warning/20',
  error: 'bg-error-bg text-error-text border-error/20',
  info: 'bg-info-bg text-info-text border-info/20',
};

const CATEGORY_CHIP_TONE_CLASSES: Record<AdminCategoryTone, string> = {
  brand: 'border-brand/20 bg-brand-soft/75 text-brand',
  success: 'border-success/20 bg-success-bg/80 text-success-text',
  secondary:
    'border-brand-secondary/20 bg-secondary-soft/80 text-brand-secondary-text',
  warning: 'border-warning/25 bg-warning-soft/85 text-warning-text',
};

function renderCategoryIcon(icon: AdminCategoryIconKey) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (icon) {
    case 'college':
      return <GraduationCap className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'professional':
      return <Briefcase className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'job':
      return <Target className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'school':
    default:
      return <BookOpen className={cls} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function AdminLessonIconBadge({tone}: {tone: LessonIconTone}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact border ${LESSON_ICON_TONE_CLASSES[tone]}`}
    >
      <PlayCircle className="h-icon-md w-icon-md" strokeWidth={1.85} />
    </span>
  );
}

export function AdminLessonHierarchyBadges({
  lesson,
  compact = false,
}: {
  lesson: ResolvedLesson;
  compact?: boolean;
}) {
  const categoryChipClass = CATEGORY_CHIP_TONE_CLASSES[lesson.categoryTone];

  return (
    <div className="flex flex-col gap-1.5">
      {/* Row 1: Category -> Subcategory -> Learning Path */}
      <div className="flex flex-wrap items-center gap-1">
        <span
          className={`inline-flex items-center gap-1 rounded-pill border px-2 py-0.5 type-caption font-medium ${categoryChipClass}`}
        >
          {renderCategoryIcon(lesson.categoryIcon)}
          <span>{lesson.categoryName}</span>
        </span>

        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={2}
          aria-hidden="true"
        />

        <span className="inline-flex items-center gap-1 rounded-pill border border-border bg-subtle/80 px-2 py-0.5 type-caption font-medium text-ink-secondary">
          <Monitor className="h-3 w-3 shrink-0 text-brand-secondary-text" strokeWidth={1.85} aria-hidden="true" />
          <span>{lesson.subcategoryName}</span>
        </span>

        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={2}
          aria-hidden="true"
        />

        <span className="inline-flex items-center gap-1 rounded-pill border border-brand/20 bg-brand-soft/60 px-2 py-0.5 type-caption font-semibold text-ink">
          <Code2 className="h-3 w-3 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
          <span>{lesson.learningPathName}</span>
        </span>
      </div>

      {/* Row 2: Subject -> Section -> Topic */}
      <div className="flex flex-wrap items-center gap-1">
        <span className="inline-flex items-center gap-1 rounded-pill border border-info/20 bg-info-bg/75 px-2 py-0.5 type-caption font-medium text-info-text">
          <Database className="h-3 w-3 shrink-0" strokeWidth={1.85} aria-hidden="true" />
          <span>{lesson.subjectName}</span>
        </span>

        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={2}
          aria-hidden="true"
        />

        <span className="inline-flex items-center gap-1 rounded-pill border border-border bg-canvas px-2 py-0.5 type-caption font-medium text-ink-secondary">
          <Layers className="h-3 w-3 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
          <span>{lesson.sectionName}</span>
        </span>

        {!compact && (
          <>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 text-ink-muted"
              strokeWidth={2}
              aria-hidden="true"
            />

            <span className="inline-flex items-center gap-1 rounded-pill border border-border bg-subtle/60 px-2 py-0.5 type-caption font-medium text-ink-secondary">
              <Tag className="h-3 w-3 shrink-0 text-ink-muted" strokeWidth={1.85} aria-hidden="true" />
              <span>{lesson.topicName}</span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}
