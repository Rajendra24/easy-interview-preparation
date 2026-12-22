import {
  BookOpen,
  CheckCircle2,
  ChevronsDown,
  ChevronsUp,
  CircleDot,
  Clock,
  Equal,
  MessageSquareText,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {
  REVIEW_CONTENT_TYPE_LABELS,
  REVIEW_PRIORITY_LABELS,
  REVIEW_STATUS_LABELS,
  getSubmitterInitials,
} from '@/data/adminReview';
import type {
  ReviewContentType,
  ReviewPriority,
  ReviewStatus,
} from '@/types/adminReview';

const CONTENT_TYPE_BADGE_CONFIG: Record<
  ReviewContentType,
  {
    Icon: typeof BookOpen;
    badgeClass: string;
  }
> = {
  lesson: {
    Icon: BookOpen,
    badgeClass:
      'border-purple-500/25 bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300',
  },
  practice_question: {
    Icon: CircleDot,
    badgeClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  interview_question: {
    Icon: MessageSquareText,
    badgeClass:
      'border-indigo-500/25 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
};

const PRIORITY_BADGE_CONFIG: Record<
  ReviewPriority,
  {
    Icon: typeof ChevronsUp;
    badgeClass: string;
  }
> = {
  high: {
    Icon: ChevronsUp,
    badgeClass: 'border-error/25 bg-error-bg text-error-text',
  },
  medium: {
    Icon: Equal,
    badgeClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  low: {
    Icon: ChevronsDown,
    badgeClass: 'border-success/25 bg-success-bg text-success-text',
  },
};

const STATUS_BADGE_CONFIG: Record<
  ReviewStatus,
  {
    Icon: typeof Clock;
    badgeClass: string;
  }
> = {
  pending: {
    Icon: Clock,
    badgeClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  in_review: {
    Icon: RefreshCw,
    badgeClass: 'border-brand/25 bg-brand-soft text-brand',
  },
  approved: {
    Icon: CheckCircle2,
    badgeClass: 'border-success/25 bg-success-bg text-success-text',
  },
  rejected: {
    Icon: XCircle,
    badgeClass: 'border-error/25 bg-error-bg text-error-text',
  },
};

export function ReviewContentTypeBadge({type}: {type: ReviewContentType}) {
  const {Icon, badgeClass} = CONTENT_TYPE_BADGE_CONFIG[type];
  const label = REVIEW_CONTENT_TYPE_LABELS[type];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ReviewPriorityBadge({priority}: {priority: ReviewPriority}) {
  const {Icon, badgeClass} = PRIORITY_BADGE_CONFIG[priority];
  const label = REVIEW_PRIORITY_LABELS[priority];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ReviewStatusBadge({status}: {status: ReviewStatus}) {
  const {Icon, badgeClass} = STATUS_BADGE_CONFIG[status];
  const label = REVIEW_STATUS_LABELS[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

const AVATAR_TONES = [
  'bg-brand-soft text-brand border-brand/20',
  'bg-secondary-soft text-brand-secondary-text border-brand-secondary/25',
  'bg-warning-soft text-warning-text border-warning/25',
  'bg-success-bg text-success-text border-success/25',
  'bg-purple-50 text-purple-700 border-purple-500/20 dark:bg-purple-500/15 dark:text-purple-300',
];

export function SubmitterAvatar({name}: {name: string}) {
  const initials = getSubmitterInitials(name);
  const hash =
    name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) %
    AVATAR_TONES.length;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border font-mono type-caption font-bold ${AVATAR_TONES[hash]}`}
    >
      {initials}
    </span>
  );
}
