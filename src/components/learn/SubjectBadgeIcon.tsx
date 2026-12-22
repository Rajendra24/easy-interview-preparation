'use client';

import {
  Atom,
  BookOpen,
  Braces,
  Calculator,
  Code2,
  Coffee,
  Database,
  Hexagon,
  Leaf,
  Palette,
  Shield,
  Terminal,
} from 'lucide-react';
import type {LearnSubjectIconKey} from '@/types/learn';

interface SubjectBadgeIconProps {
  iconKey?: LearnSubjectIconKey;
  shortCode: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<SubjectBadgeIconProps['size']>, string> = {
  sm: 'h-6 w-6 rounded-control type-caption',
  md: 'h-9 w-9 rounded-control type-small',
  lg: 'h-14 w-14 rounded-card-compact type-h3',
};

const ICON_SIZE_CLASSES: Record<NonNullable<SubjectBadgeIconProps['size']>, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
};

export function SubjectBadgeIcon({
  iconKey = 'general',
  shortCode,
  size = 'md',
}: SubjectBadgeIconProps) {
  const boxClass = SIZE_CLASSES[size];
  const iconClass = ICON_SIZE_CLASSES[size];

  switch (iconKey) {
    case 'js':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center border border-warning/30 bg-warning-soft font-mono font-bold text-warning-text ${boxClass}`}
        >
          {shortCode}
        </span>
      );
    case 'react':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-info-bg text-info-text ${boxClass}`}
        >
          <Atom className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'angular':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-error-bg text-error-text ${boxClass}`}
        >
          <Shield className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'node':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-success-bg text-success-text ${boxClass}`}
        >
          <Hexagon className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'mongo':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-success-bg text-success-text ${boxClass}`}
        >
          <Leaf className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'sql':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-brand-soft text-brand ${boxClass}`}
        >
          <Database className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'ts':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-brand-soft font-mono font-bold text-brand ${boxClass}`}
        >
          {shortCode}
        </span>
      );
    case 'html':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-accent-soft text-brand-accent-text ${boxClass}`}
        >
          <Code2 className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'css':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-brand-soft text-brand ${boxClass}`}
        >
          <Palette className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'next':
    case 'python':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-subtle text-ink ${boxClass}`}
        >
          <Terminal className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'java':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-warning-soft text-warning-text ${boxClass}`}
        >
          <Coffee className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'math':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-accent-soft text-brand-accent-text ${boxClass}`}
        >
          <Calculator className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'dsa':
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-secondary-soft text-brand-secondary-text ${boxClass}`}
        >
          <Braces className={iconClass} strokeWidth={1.85} />
        </span>
      );
    case 'general':
    default:
      return (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center bg-brand-soft text-brand ${boxClass}`}
        >
          <BookOpen className={iconClass} strokeWidth={1.85} />
        </span>
      );
  }
}
