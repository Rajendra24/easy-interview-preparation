import {SectionHeader} from '@/components/ui/SectionHeader';
import {HOW_IT_WORKS_STEPS} from '@/data/landing';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="landing-section scroll-mt-20 bg-canvas transition-colors duration-200 ease-out"
    >
      <div className="app-container">
        <SectionHeader
          title="How It Works"
          description="A clear, four-step path from your first concept to interview readiness."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => {
            const isTeal = step.tone === 'secondary';
            return (
              <article
                key={step.number}
                className="flex flex-col rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill font-mono type-small font-bold tabular-nums ${
                      isTeal
                        ? 'bg-brand-secondary text-brand-foreground'
                        : 'bg-brand text-brand-foreground'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div
                    aria-hidden="true"
                    className="h-px flex-1 bg-border"
                  />
                </div>

                <p
                  className={`mt-4 type-caption font-semibold ${
                    isTeal ? 'text-brand-secondary-text' : 'text-brand'
                  }`}
                >
                  {step.label}
                </p>
                <h3 className="mt-1 type-h4 text-ink">{step.title}</h3>
                <p className="mt-2 type-small text-ink-secondary">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
