import {
  BookOpen,
  Bot,
  Briefcase,
  ClipboardCheck,
  Languages,
  TrendingUp,
} from 'lucide-react';
import {SectionHeader} from '@/components/ui/SectionHeader';
import {FEATURES_DATA, type FeatureItem} from '@/data/landing';

const ICON_MAP: Record<FeatureItem['icon'], typeof BookOpen> = {
  structured: BookOpen,
  language: Languages,
  ai: Bot,
  practice: ClipboardCheck,
  interview: Briefcase,
  progress: TrendingUp,
};

const TONE_CLASSES: Record<FeatureItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  accent: 'bg-accent-soft text-brand-accent-text',
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="landing-section scroll-mt-20 border-y border-border/70 bg-subtle/40 transition-colors duration-200 ease-out dark:bg-surface/35"
    >
      <div className="app-container">
        <SectionHeader
          title="Everything You Need to Learn & Prepare"
          description="Built for students, freshers, and job seekers who want structured concepts and focused interview practice without scattered resources."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {FEATURES_DATA.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <article
                key={feature.id}
                className="flex flex-col rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${TONE_CLASSES[feature.tone]}`}
                  >
                    <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="type-h4 text-ink">{feature.title}</h3>
                </div>

                <p className="mt-3 type-small text-ink-secondary">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
