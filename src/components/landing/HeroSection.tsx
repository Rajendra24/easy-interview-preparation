import {ArrowRight} from 'lucide-react';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {HeroPreviewCard} from './HeroPreviewCard';

export function HeroSection() {
  return (
    <section className="landing-hero-section bg-canvas transition-colors duration-200 ease-out">
      <div className="app-container">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-hero-gap">
          {/* Left Hero Copy */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 type-caption font-semibold">
              <span className="rounded-pill bg-brand-soft px-3 py-1 text-brand">
                JavaScript Beginner MVP
              </span>
              <span className="rounded-pill bg-secondary-soft px-3 py-1 text-brand-secondary-text">
                English &amp; Hinglish
              </span>
            </div>

            <h1 className="mt-5 type-display text-ink text-balance">
              Learn Smarter.
              <br />
              Practice Better.
              <br />
              Crack Your Interview.
            </h1>

            <p className="mt-5 max-w-xl type-body text-ink-secondary">
              Master programming concepts, practice real interview questions, clear your
              doubts with AI, and track your learning progress — all in one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="/signup"
                variant="accent"
                size="lg"
                rightIcon={<ArrowRight className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />}
              >
                Start Learning Free
              </ButtonLink>

              <ButtonLink href="#features" variant="secondary" size="lg">
                Explore Features
              </ButtonLink>
            </div>

            <p className="mt-6 type-caption text-ink-muted">
              <span className="font-semibold text-ink-secondary">Core Journey:</span>{' '}
              Learn → Understand → Ask AI → Practice → Assess → Improve
            </p>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-6">
            <HeroPreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
}
