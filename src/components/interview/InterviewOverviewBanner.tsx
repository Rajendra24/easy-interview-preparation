import {
  CheckCircle2,
  Code2,
  Laptop,
  Target,
  UserCheck,
} from 'lucide-react';
import type {InterviewPillarItem} from '@/types/interview';
import type {LearningLanguage} from '@/types/learn';

interface InterviewOverviewBannerProps {
  title: string;
  subtitle: string;
  pillars: InterviewPillarItem[];
  language?: LearningLanguage;
}

const PILLAR_ICONS: Record<InterviewPillarItem['icon'], typeof Target> = {
  questions: Target,
  code: Code2,
  style: UserCheck,
};

const PILLAR_STYLES: Record<InterviewPillarItem['icon'], string> = {
  questions: 'bg-brand-soft text-brand',
  code: 'bg-info-bg text-info-text',
  style: 'bg-secondary-soft text-brand-secondary-text',
};

export function InterviewOverviewBanner({
  title,
  subtitle,
  pillars,
  language = 'english',
}: InterviewOverviewBannerProps) {
  const displaySubtitle =
    language === 'hinglish'
      ? 'Real interview questions practice karein, key concepts seekhein aur apni next interview ke liye confidence build karein.'
      : subtitle;

  return (
    <section
      aria-label="Interview preparation overview"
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
              <CheckCircle2
                className="absolute -right-2 -bottom-1 h-4 w-4 rounded-pill bg-surface text-brand-secondary"
                strokeWidth={2.2}
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="type-h2 text-ink">{title}</h2>
            <p className="mt-1 type-small text-ink-secondary">{displaySubtitle}</p>
          </div>
        </div>

        {/* Right: 3 Interview Readiness Pillars */}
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
