'use client';

import {useState} from 'react';
import {
  AlertCircle,
  Atom,
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  Monitor,
  Plus,
  Server,
  Target,
  Terminal,
  X,
} from 'lucide-react';
import {ADMIN_LEARNING_PATH_ICON_OPTIONS} from '@/data/adminLearningPaths';
import type {
  LearningPathFormIconTone,
  LearningPathIconOption,
} from '@/types/adminLearningPaths';

const ICON_COMPONENTS: Record<string, typeof Layers> = {
  layers: Layers,
  code: Code2,
  monitor: Monitor,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  database: Database,
  atom: Atom,
  'bar-chart': BarChart3,
  target: Target,
  server: Server,
  landmark: Landmark,
  briefcase: Briefcase,
  terminal: Terminal,
  cpu: Cpu,
  globe: Globe,
};

const TONE_IDLE_CLASSES: Record<LearningPathFormIconTone, string> = {
  brand: 'bg-brand-soft/60 text-brand border-border hover:border-brand/50',
  success:
    'bg-success-bg/70 text-success-text border-border hover:border-success/50',
  secondary:
    'bg-secondary-soft/70 text-brand-secondary-text border-border hover:border-brand-secondary/60',
  warning:
    'bg-warning-soft/70 text-warning-text border-border hover:border-warning/60',
  info: 'bg-info-bg/70 text-info-text border-border hover:border-info/50',
  error: 'bg-error-bg/70 text-error-text border-border hover:border-error/50',
};

const TONE_SELECTED_CLASSES: Record<LearningPathFormIconTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand ring-2 ring-focus/30',
  success: 'bg-success-bg text-success-text border-brand ring-2 ring-focus/30',
  secondary:
    'bg-secondary-soft text-brand-secondary-text border-brand ring-2 ring-focus/30',
  warning:
    'bg-warning-soft text-warning-text border-brand ring-2 ring-focus/30',
  info: 'bg-info-bg text-info-text border-brand ring-2 ring-focus/30',
  error: 'bg-error-bg text-error-text border-brand ring-2 ring-focus/30',
};

const TONE_BADGE_CLASSES: Record<LearningPathFormIconTone, string> = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success-bg text-success-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  warning: 'bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
  error: 'bg-error-bg text-error-text',
};

export function AdminLearningPathFormIconBadge({iconId}: {iconId: string}) {
  const matchedOption = ADMIN_LEARNING_PATH_ICON_OPTIONS.find(
    (option) => option.id === iconId,
  );
  const Icon = ICON_COMPONENTS[iconId] ?? Layers;
  const toneClass = TONE_BADGE_CLASSES[matchedOption?.tone ?? 'brand'];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${toneClass}`}
    >
      <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
    </span>
  );
}

interface AdminLearningPathIconPickerProps {
  value: string;
  error?: string;
  onChange: (iconId: string) => void;
}

export function AdminLearningPathIconPicker({
  value,
  error,
  onChange,
}: AdminLearningPathIconPickerProps) {
  const [showMorePicker, setShowMorePicker] = useState(false);

  const primaryIcons = ADMIN_LEARNING_PATH_ICON_OPTIONS.filter(
    (option) => option.group === 'primary',
  );
  const moreIcons = ADMIN_LEARNING_PATH_ICON_OPTIONS.filter(
    (option) => option.group === 'more',
  );

  const selectedMoreOption = moreIcons.find((option) => option.id === value);

  function renderIconButton(option: LearningPathIconOption) {
    const Icon = ICON_COMPONENTS[option.id] ?? Layers;
    const isSelected = value === option.id;

    return (
      <button
        key={option.id}
        type="button"
        role="radio"
        aria-checked={isSelected}
        aria-label={option.label}
        title={option.label}
        onClick={() => onChange(option.id)}
        className={[
          'inline-flex h-11 w-11 items-center justify-center rounded-control border transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
          isSelected
            ? TONE_SELECTED_CLASSES[option.tone]
            : TONE_IDLE_CLASSES[option.tone],
        ].join(' ')}
      >
        <Icon
          className="h-icon-md w-icon-md"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <fieldset className="flex flex-col">
      <legend className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink">
        <span>Icon</span>
        <span className="text-error" aria-hidden="true">
          *
        </span>
      </legend>

      <div
        role="radiogroup"
        aria-label="Choose learning path icon"
        className="flex flex-wrap items-center gap-2.5"
      >
        {primaryIcons.map(renderIconButton)}

        <button
          type="button"
          onClick={() => setShowMorePicker((prev) => !prev)}
          aria-expanded={showMorePicker}
          aria-label={
            showMorePicker
              ? 'Hide additional icon options'
              : 'Show more predefined icons'
          }
          title="More predefined icons"
          className={[
            'inline-flex h-11 w-11 items-center justify-center rounded-control border transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
            showMorePicker || selectedMoreOption
              ? 'border-brand bg-brand-soft text-brand'
              : 'border-border bg-surface text-ink-secondary hover:border-brand/50 hover:bg-subtle hover:text-ink',
          ].join(' ')}
        >
          {showMorePicker ? (
            <X className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Plus
              className="h-icon-sm w-icon-sm"
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {showMorePicker && (
        <div className="mt-3 rounded-card-compact border border-border bg-canvas/70 p-3 dark:bg-subtle/30">
          <p className="mb-2.5 type-caption font-medium text-ink-secondary">
            More predefined icons (UI library)
          </p>
          <div
            role="radiogroup"
            aria-label="Additional learning path icons"
            className="flex flex-wrap items-center gap-2.5"
          >
            {moreIcons.map(renderIconButton)}
          </div>
        </div>
      )}

      {selectedMoreOption && !showMorePicker && (
        <p className="mt-hint-gap type-caption text-ink-secondary">
          Selected icon:{' '}
          <span className="font-semibold text-ink">
            {selectedMoreOption.label}
          </span>
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
        >
          <AlertCircle
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}
