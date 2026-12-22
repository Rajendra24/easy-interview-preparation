import {
  AlertTriangle,
  BookOpen,
  Braces,
  CircleDot,
  FileSpreadsheet,
  FileText,
  MessageSquareText,
  RefreshCw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {IMPORT_CONTENT_TYPE_LABELS} from '@/data/adminImport';
import {IMPORT_HISTORY_STATUS_LABELS} from '@/data/adminImportHistory';
import type {ImportContentType, ImportFileFormat} from '@/types/adminImport';
import type {ImportStatus} from '@/types/adminImportHistory';

const CONTENT_TYPE_BADGE_CONFIG: Record<
  ImportContentType,
  {
    Icon: typeof BookOpen;
    badgeClass: string;
  }
> = {
  lessons: {
    Icon: BookOpen,
    badgeClass:
      'border-purple-500/25 bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300',
  },
  practice_questions: {
    Icon: CircleDot,
    badgeClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  interview_questions: {
    Icon: MessageSquareText,
    badgeClass:
      'border-indigo-500/25 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
};

const IMPORT_STATUS_BADGE_CONFIG: Record<
  ImportStatus,
  {
    Icon: typeof CheckCircle2;
    badgeClass: string;
  }
> = {
  completed: {
    Icon: CheckCircle2,
    badgeClass: 'border-success/25 bg-success-bg text-success-text',
  },
  partially_completed: {
    Icon: AlertTriangle,
    badgeClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  failed: {
    Icon: XCircle,
    badgeClass: 'border-error/25 bg-error-bg text-error-text',
  },
  in_progress: {
    Icon: RefreshCw,
    badgeClass: 'border-brand/25 bg-brand-soft text-brand',
  },
};

export function ImportContentTypeBadge({type}: {type: ImportContentType}) {
  const {Icon, badgeClass} = CONTENT_TYPE_BADGE_CONFIG[type];
  const label = IMPORT_CONTENT_TYPE_LABELS[type];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ImportStatusBadge({
  status,
  customLabel,
}: {
  status: ImportStatus;
  customLabel?: string;
}) {
  const {Icon, badgeClass} = IMPORT_STATUS_BADGE_CONFIG[status];
  const label = customLabel ?? IMPORT_HISTORY_STATUS_LABELS[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ImportFileTypeIcon({format}: {format: ImportFileFormat}) {
  if (format === 'xlsx') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-success/30 bg-success-bg text-success-text"
      >
        <FileSpreadsheet className="h-4 w-4" strokeWidth={2} />
      </span>
    );
  }
  if (format === 'json') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-purple-500/25 bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300"
      >
        <Braces className="h-4 w-4" strokeWidth={2} />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-success/30 bg-success-bg text-success-text"
    >
      <FileText className="h-4 w-4" strokeWidth={2} />
    </span>
  );
}
