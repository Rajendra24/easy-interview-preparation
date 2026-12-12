'use client';

import {
  AlertCircle,
  CheckCircle2,
  CircleDashed,
  Clock,
} from 'lucide-react';
import type {RevisionTopicStatus} from '@/types/revision';

interface RevisionStatusBadgeProps {
  status: RevisionTopicStatus;
}

export function RevisionStatusBadge({status}: RevisionStatusBadgeProps) {
  switch (status) {
    case 'revised':
      return (
        <span className="inline-flex items-center gap-1 rounded-control border border-success/25 bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text whitespace-nowrap">
          <CheckCircle2
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Revised</span>
        </span>
      );
    case 'in-progress':
      return (
        <span className="inline-flex items-center gap-1 rounded-control border border-warning/30 bg-warning-bg px-2.5 py-0.5 type-caption font-semibold text-warning-text whitespace-nowrap">
          <Clock
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>In Progress</span>
        </span>
      );
    case 'need-focus':
      return (
        <span className="inline-flex items-center gap-1 rounded-control border border-error/25 bg-error-bg px-2.5 py-0.5 type-caption font-semibold text-error-text whitespace-nowrap">
          <AlertCircle
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Need Focus</span>
        </span>
      );
    case 'not-started':
      return (
        <span className="inline-flex items-center gap-1 rounded-control border border-border bg-subtle px-2.5 py-0.5 type-caption font-medium text-ink-secondary whitespace-nowrap">
          <CircleDashed
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Not Started</span>
        </span>
      );
  }
}
