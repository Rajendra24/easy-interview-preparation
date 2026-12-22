import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Database,
  GraduationCap,
  Info,
  Layers,
  Monitor,
  Sigma,
  Target,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  ADMIN_SUBJECT_ASSIGNMENT_EXAMPLES,
  ADMIN_SUBJECT_CHIP_EXAMPLES,
  ADMIN_SUBJECT_KEY_RULES,
} from '@/data/adminSubjects';

const ASSIGNMENT_CARD_TONE_CLASSES = {
  success: {
    container: 'border-success/25 bg-success-bg/70',
    icon: 'text-success-text',
  },
  secondary: {
    container: 'border-secondary/25 bg-secondary-soft/75',
    icon: 'text-secondary',
  },
  warning: {
    container: 'border-warning/25 bg-warning-soft/75',
    icon: 'text-warning-text',
  },
} as const;

const CHIP_TONE_CLASSES = {
  brand: {
    chip: 'border-brand/20 bg-brand-soft/60',
    icon: 'text-brand',
  },
  success: {
    chip: 'border-success/20 bg-success-bg/65',
    icon: 'text-success-text',
  },
  secondary: {
    chip: 'border-secondary/20 bg-secondary-soft/70',
    icon: 'text-secondary',
  },
  warning: {
    chip: 'border-warning/25 bg-warning-soft/75',
    icon: 'text-warning-text',
  },
} as const;

function renderChipIcon(
  icon: (typeof ADMIN_SUBJECT_CHIP_EXAMPLES)[number]['icon'],
  iconClassName: string,
) {
  const sharedClass = `h-3.5 w-3.5 shrink-0 ${iconClassName}`;
  switch (icon) {
    case 'sigma':
      return <Sigma className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
    case 'code':
      return <Code2 className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
    case 'database':
      return <Database className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
    case 'target':
      return <Target className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={sharedClass} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function AdminSubjectReferencePanels() {
  return (
    <div className="flex flex-col gap-5">
      {/* 1. What is a Subject? */}
      <DashboardCard>
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <h2 className="type-h4 text-ink">What is a Subject?</h2>
            <p className="mt-1.5 type-caption leading-relaxed text-ink-secondary">
              A Subject is a reusable content unit (e.g. Mathematics, JavaScript,
              Data Structures) that can be assigned to multiple Learning Paths.
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* 2. Subject Assignment (Example) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Subject Assignment (Example)</h2>
        </div>

        <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {/* Source Reusable Subject Node */}
          <div className="flex shrink-0 flex-col items-center justify-center rounded-card-compact border border-brand/20 bg-brand-soft/65 px-4 py-4 text-center sm:w-28">
            <span
              aria-hidden="true"
              className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-control bg-surface text-brand shadow-xs"
            >
              <Layers className="h-icon-sm w-icon-sm" strokeWidth={1.85} />
            </span>
            <span className="type-small font-semibold text-ink">JavaScript</span>
            <span className="type-caption text-ink-secondary">(Subject)</span>
          </div>

          {/* Connector Indicator */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-ink-muted sm:shrink-0"
          >
            <ArrowRight
              className="h-4 w-4 rotate-90 sm:rotate-0"
              strokeWidth={1.85}
            />
          </div>

          {/* Assigned Learning Paths Stack */}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            {ADMIN_SUBJECT_ASSIGNMENT_EXAMPLES.map((item) => {
              const toneStyle = ASSIGNMENT_CARD_TONE_CLASSES[item.tone];
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-2.5 rounded-control border px-3 py-2.5 ${toneStyle.container}`}
                >
                  <GraduationCap
                    className={`h-icon-sm w-icon-sm shrink-0 ${toneStyle.icon}`}
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate type-caption font-semibold text-ink">
                      {item.learningPath}
                    </p>
                    <p className="truncate type-caption text-ink-secondary">
                      ({item.category})
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </DashboardCard>

      {/* 3. Key Rules */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Key Rules</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_SUBJECT_KEY_RULES.map((rule) => (
            <li
              key={rule}
              className="flex items-start gap-2 type-caption leading-relaxed text-ink-secondary"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </DashboardCard>

      {/* 4. Examples of Subjects */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Examples of Subjects</h2>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {ADMIN_SUBJECT_CHIP_EXAMPLES.map((chip) => {
            const toneStyle = CHIP_TONE_CLASSES[chip.tone];
            return (
              <span
                key={chip.id}
                className={`inline-flex items-center gap-1.5 rounded-control border px-2.5 py-1.5 type-caption font-semibold text-ink ${toneStyle.chip}`}
              >
                {renderChipIcon(chip.icon, toneStyle.icon)}
                <span>{chip.label}</span>
              </span>
            );
          })}
        </div>
      </DashboardCard>
    </div>
  );
}
