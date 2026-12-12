import {ArrowRight} from 'lucide-react';
import {ButtonLink} from '@/components/ui/ButtonLink';

export function FinalCtaSection() {
  return (
    <section className="landing-section bg-cta-banner transition-colors duration-200 ease-out">
      <div className="app-container text-center">
        <h2 className="mx-auto max-w-xl type-h1 text-hero-ink text-balance">
          Ready to Start Your Interview Preparation?
        </h2>
        <p className="mx-auto mt-3 max-w-lg type-body text-hero-muted">
          Build your knowledge, improve your confidence, and prepare for your next
          opportunity.
        </p>

        <div className="mt-7 flex justify-center">
          <ButtonLink
            href="/signup"
            variant="accent"
            size="lg"
            rightIcon={<ArrowRight className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />}
          >
            Get Started for Free
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
