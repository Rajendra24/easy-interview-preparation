'use client';

import {useState} from 'react';
import {
  AlertCircle,
  Atom,
  BarChart3,
  Beaker,
  BookOpen,
  Boxes,
  Braces,
  Calculator,
  Code2,
  Coffee,
  Cpu,
  Database,
  Dna,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  GraduationCap,
  HardDrive,
  Landmark,
  Layers,
  Monitor,
  Network,
  Palette,
  Plus,
  Server,
  Sigma,
  Table2,
  Target,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import type {LearningPathFormIconTone} from '@/types/adminLearningPaths';

interface SubjectPickerIconOption {
  id: string;
  label: string;
  tone: LearningPathFormIconTone;
  group: 'primary' | 'more';
}

const SUBJECT_ICON_COMPONENTS: Record<string, typeof Layers> = {
  layers: Layers,
  code: Code2,
  monitor: Monitor,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  database: Database,
  atom: Atom,
  'bar-chart': BarChart3,
  target: Target,
  sigma: Sigma,
  'file-code': FileCode2,
  palette: Palette,
  braces: Braces,
  server: Server,
  table: Table2,
  'hard-drive': HardDrive,
  cpu: Cpu,
  network: Network,
  boxes: Boxes,
  terminal: Terminal,
  coffee: Coffee,
  'git-branch': GitBranch,
  calculator: Calculator,
  globe: Globe,
  flask: FlaskConical,
  zap: Zap,
  beaker: Beaker,
  dna: Dna,
  landmark: Landmark,
};

const SUBJECT_ICON_OPTIONS: SubjectPickerIconOption[] = [
  // 9 Primary Icons matching Add/Edit Subject visual reference
  {id: 'layers', label: 'Layers', tone: 'brand', group: 'primary'},
  {id: 'code', label: 'Code', tone: 'success', group: 'primary'},
  {id: 'monitor', label: 'Monitor', tone: 'secondary', group: 'primary'},
  {
    id: 'graduation-cap',
    label: 'Graduation Cap',
    tone: 'warning',
    group: 'primary',
  },
  {id: 'book-open', label: 'Book Open', tone: 'brand', group: 'primary'},
  {id: 'database', label: 'Database', tone: 'info', group: 'primary'},
  {id: 'atom', label: 'Atom', tone: 'secondary', group: 'primary'},
  {id: 'bar-chart', label: 'Chart', tone: 'error', group: 'primary'},
  {id: 'target', label: 'Target', tone: 'warning', group: 'primary'},

  // Extended predefined Subject catalog icons
  {id: 'sigma', label: 'Mathematics / Sigma', tone: 'secondary', group: 'more'},
  {id: 'file-code', label: 'Markup / HTML', tone: 'warning', group: 'more'},
  {id: 'palette', label: 'Design / CSS', tone: 'brand', group: 'more'},
  {id: 'braces', label: 'Braces / TypeScript', tone: 'brand', group: 'more'},
  {id: 'server', label: 'Server / Backend', tone: 'success', group: 'more'},
  {id: 'table', label: 'SQL / Tables', tone: 'brand', group: 'more'},
  {id: 'hard-drive', label: 'Storage / NoSQL', tone: 'success', group: 'more'},
  {id: 'cpu', label: 'Operating Systems / CPU', tone: 'secondary', group: 'more'},
  {id: 'network', label: 'Computer Networks', tone: 'brand', group: 'more'},
  {id: 'boxes', label: 'OOP / Architecture', tone: 'secondary', group: 'more'},
  {id: 'terminal', label: 'Terminal / Python', tone: 'info', group: 'more'},
  {id: 'coffee', label: 'Java / Runtime', tone: 'warning', group: 'more'},
  {id: 'git-branch', label: 'Algorithms / Graphs', tone: 'brand', group: 'more'},
  {
    id: 'calculator',
    label: 'Quantitative Aptitude',
    tone: 'warning',
    group: 'more',
  },
  {id: 'globe', label: 'General Knowledge', tone: 'info', group: 'more'},
  {id: 'flask', label: 'General Science', tone: 'success', group: 'more'},
  {id: 'zap', label: 'Physics / Energy', tone: 'brand', group: 'more'},
  {id: 'beaker', label: 'Chemistry', tone: 'secondary', group: 'more'},
  {id: 'dna', label: 'Biology', tone: 'success', group: 'more'},
  {id: 'landmark', label: 'History / Polity', tone: 'warning', group: 'more'},
];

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

interface AdminSubjectIconPickerProps {
  value: string;
  error?: string;
  onChange: (iconId: string) => void;
}

export function AdminSubjectIconPicker({
  value,
  error,
  onChange,
}: AdminSubjectIconPickerProps) {
  const [showMorePicker, setShowMorePicker] = useState(false);

  const primaryIcons = SUBJECT_ICON_OPTIONS.filter(
    (option) => option.group === 'primary',
  );
  const moreIcons = SUBJECT_ICON_OPTIONS.filter(
    (option) => option.group === 'more',
  );

  const selectedMoreOption = moreIcons.find((option) => option.id === value);

  function renderIconButton(option: SubjectPickerIconOption) {
    const Icon = SUBJECT_ICON_COMPONENTS[option.id] ?? Layers;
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
        aria-label="Choose subject icon"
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
            aria-label="Additional subject icons"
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
