import {
  BarChart3,
  Laptop,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import type {ProgressBannerPillar} from '@/types/progress';

interface ProgressOverviewBannerProps {
  title: string;
  subtitle: string;
  pillars: ProgressBannerPillar[];
}

const PILLAR_ICONS: Record<ProgressBannerPillar['icon'], typeof Target> = {
  track: Target,
  analyze: BarChart3,
  improve: Trophy,
};

const PILLAR_STYLES: Record<ProgressBannerPillar['icon'], string> = {
  track: 'bg-brand-soft text-brand',
  analyze: 'bg-info-bg text-info-text',
  improve: 'bg-warning-soft text-warning-text',
};

export function ProgressOverviewBanner({
  title,
  subtitle,
  pillars,
}: ProgressOverviewBannerProps) {
  return (
    <section
      aria-label="Learning journey overview"
      className="dashboard-welcome-surface rounded-card border border-border p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        {/* Left: Compact Visual Badge + Headline */}
        <div className="flex items-start gap-4 lg:flex-1 lg:min-w-0">
          <div
            aria-hidden="true"
            className="hidden h-16 w-20 shrink-0 items-center justify-center rounded-card-compact border border-brand/20 bg-surface/80 p-2 shadow-header sm:flex"
          >
            <div className="relative flex items-center justify-center">
              <Laptop className="h-9 w-9 text-brand" strokeWidth={1.6} />
              <TrendingUp
                className="absolute -right-2 -bottom-1 h-4 w-4 rounded-pill bg-surface text-brand-secondary"
                strokeWidth={2.2}
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="type-h2 text-ink">{title}</h2>
            <p className="mt-1 type-small text-ink-secondary">{subtitle}</p>
          </div>
        </div>

        {/* Right: 3 Progress Pillars */}
        <div className="grid grid-cols-3 gap-3 border-t border-border/80 pt-4 lg:w-auto lg:shrink-0 lg:gap-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          {pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <div
                key={pillar.id}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-card-compact ${PILLAR_STYLES[pillar.icon]}`}
                >
                  <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                </span>
                <span className="type-caption font-semibold text-ink">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
