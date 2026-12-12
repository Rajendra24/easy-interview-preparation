import {
  CheckCircle2,
  Languages,
  Layers,
  ListChecks,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {SectionHeader} from '@/components/ui/SectionHeader';
import {
  SKILL_MASTERY_PREVIEW,
  WHY_CHOOSE_PRIMARY,
  WHY_CHOOSE_SECONDARY,
  type BenefitItem,
} from '@/data/landing';

const BENEFIT_ICONS: Record<BenefitItem['icon'], typeof CheckCircle2> = {
  roadmap: CheckCircle2,
  verified: ShieldCheck,
  bilingual: Languages,
  together: Layers,
  practice: ListChecks,
  revision: Target,
};

function BenefitList({items}: {items: BenefitItem[]}) {
  return (
    <ul className="flex flex-col gap-6">
      {items.map((item) => {
        const Icon = BENEFIT_ICONS[item.icon];
        return (
          <li key={item.id} className="flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <h3 className="type-h4 text-ink">{item.title}</h3>
              <p className="mt-1.5 type-small text-ink-secondary">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function LearningRoadmapGraphic() {
  const milestones = [
    {step: '01', title: 'Basic Concepts', note: 'Clear English & Hinglish fundamentals', tone: 'brand' as const},
    {step: '02', title: 'Code Clarity', note: 'Read & trace real snippets', tone: 'secondary' as const},
    {step: '03', title: 'Section AI Doubt', note: 'Unblock questions right on the page', tone: 'accent' as const},
    {step: '04', title: 'Topic Practice', note: 'MCQs & output prediction checks', tone: 'brand' as const},
    {step: '05', title: 'Interview Q&A', note: 'Model answers & self-check', tone: 'secondary' as const},
    {step: '06', title: 'Offer Readiness', note: 'Targeted weak-topic revision', tone: 'accent' as const},
  ];

  const badgeTone = {
    brand: 'bg-brand text-brand-foreground',
    secondary: 'bg-brand-secondary text-brand-foreground',
    accent: 'bg-brand-accent text-brand-accent-foreground',
  };

  return (
    <div className="rounded-hero border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <p className="type-small font-bold text-ink">Guided 6-Stage Learning Path</p>
          <p className="type-caption text-ink-muted">
            English &amp; Hinglish · Step-by-step mastery
          </p>
        </div>
        <span className="rounded-pill bg-secondary-soft px-3 py-1 type-caption font-semibold text-brand-secondary-text">
          Structured
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {milestones.map((item) => (
          <div
            key={item.step}
            className="flex items-start gap-3 rounded-card-compact border border-border bg-canvas/70 p-3"
          >
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control font-mono type-caption font-bold tabular-nums ${badgeTone[item.tone]}`}
            >
              {item.step}
            </span>
            <div>
              <p className="type-small font-semibold text-ink">{item.title}</p>
              <p className="mt-0.5 type-caption text-ink-secondary">{item.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonalizedPathGraphic() {
  const checklist = [
    {label: 'Closures & Lexical Scope', status: 'Reviewed'},
    {label: 'Event Loop & Promises', status: 'Review'},
    {label: 'Array & Object Patterns', status: 'Reviewed'},
    {label: 'REST API & Error Handling', status: 'Review'},
  ];

  return (
    <div className="rounded-hero border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop">
      <p className="text-center type-h4 text-ink">Personalize Your Path to Success</p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Mini Interview Readiness Checklist */}
        <div className="rounded-card-compact border border-border bg-canvas/70 p-3.5">
          <p className="type-caption font-semibold text-brand">
            Interview Readiness Checklist
          </p>
          <ul className="mt-2.5 flex flex-col gap-2">
            {checklist.map((item) => {
              const isDone = item.status === 'Reviewed';
              return (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-2 type-caption"
                >
                  <span className="truncate text-ink">{item.label}</span>
                  <span
                    className={`shrink-0 font-medium ${
                      isDone ? 'text-brand-secondary-text' : 'text-brand-accent-text'
                    }`}
                  >
                    {item.status}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mini Skill Mastery Progress */}
        <div className="rounded-card-compact border border-border bg-canvas/70 p-3.5">
          <p className="type-caption font-semibold text-brand-secondary-text">
            Skill Mastery Progress
          </p>
          <div className="mt-2.5 flex flex-col gap-2.5">
            {SKILL_MASTERY_PREVIEW.map((skill) => (
              <ProgressBar
                key={skill.label}
                label={skill.label}
                value={skill.percent}
                tone={skill.tone}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mini Coding Revision Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-card-compact border border-border bg-code-bg px-4 py-3">
        <code className="type-caption text-code-ink">
          const weakTopics = sections.filter(s =&gt; s.score &lt; 80);
        </code>
        <span className="rounded-control bg-brand-accent px-2.5 py-1 type-caption font-semibold text-brand-accent-foreground">
          Focus Revision
        </span>
      </div>
    </div>
  );
}

export function WhyChooseSection() {
  return (
    <section className="landing-section bg-canvas transition-colors duration-200 ease-out">
      <div className="app-container">
        <SectionHeader
          title="Why Choose Easy Interview Preparation?"
          description="Designed around how learners actually build confidence—clear explanations first, focused practice second."
        />

        {/* Row 1: Roadmap Visual + Primary Benefits */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <LearningRoadmapGraphic />
          </div>
          <div className="lg:col-span-6">
            <BenefitList items={WHY_CHOOSE_PRIMARY} />
          </div>
        </div>

        {/* Row 2: Secondary Benefits + Personalized Path Visual */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <BenefitList items={WHY_CHOOSE_SECONDARY} />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <PersonalizedPathGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}
