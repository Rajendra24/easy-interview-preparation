import {
  CheckSquare,
  CircleDot,
  Code2,
  Monitor,
  ToggleLeft,
} from 'lucide-react';
import {
  PRACTICE_QUESTION_DIFFICULTY_LABELS,
  PRACTICE_QUESTION_TYPE_LABELS,
} from '@/data/adminPracticeQuestions';
import type {
  PracticeQuestionDifficulty,
  PracticeQuestionType,
} from '@/types/adminPracticeQuestions';

const TYPE_BADGE_CONFIG: Record<
  PracticeQuestionType,
  {
    Icon: typeof CircleDot;
    badgeClass: string;
  }
> = {
  mcq: {
    Icon: CircleDot,
    badgeClass: 'border-brand/20 bg-brand-soft text-brand',
  },
  multiple_select: {
    Icon: CheckSquare,
    badgeClass:
      'border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text',
  },
  true_false: {
    Icon: ToggleLeft,
    badgeClass: 'border-info/25 bg-info-bg text-info-text',
  },
  coding: {
    Icon: Code2,
    badgeClass:
      'border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text',
  },
  output_based: {
    Icon: Monitor,
    badgeClass: 'border-brand/20 bg-brand-soft text-brand',
  },
};

const DIFFICULTY_BADGE_CONFIG: Record<
  PracticeQuestionDifficulty,
  {
    badgeClass: string;
    dotClass: string;
  }
> = {
  beginner: {
    badgeClass: 'border-success/20 bg-success-bg text-success-text',
    dotClass: 'bg-success',
  },
  intermediate: {
    badgeClass: 'border-warning/25 bg-warning-soft text-warning-text',
    dotClass: 'bg-warning',
  },
  advanced: {
    badgeClass: 'border-error/20 bg-error-bg text-error-text',
    dotClass: 'bg-error',
  },
};

export function PracticeQuestionTypeBadge({
  type,
}: {
  type: PracticeQuestionType;
}) {
  const {Icon, badgeClass} = TYPE_BADGE_CONFIG[type];
  const label = PRACTICE_QUESTION_TYPE_LABELS[type];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function PracticeQuestionDifficultyBadge({
  difficulty,
}: {
  difficulty: PracticeQuestionDifficulty;
}) {
  const {badgeClass, dotClass} = DIFFICULTY_BADGE_CONFIG[difficulty];
  const label = PRACTICE_QUESTION_DIFFICULTY_LABELS[difficulty];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 type-caption font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-pill ${dotClass}`}
      />
      <span>{label}</span>
    </span>
  );
}
