import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Target,
  Zap,
} from 'lucide-react';
import type {LearningLanguage} from '@/types/learn';
import type {RevisionBannerPillar} from '@/types/revision';

interface RevisionOverviewBannerProps {
  title: string;
  subtitle: string;
  pillars: RevisionBannerPillar[];
  language?: LearningLanguage;
}

const PILLAR_ICONS: Record<RevisionBannerPillar['icon'], typeof Zap> = {
  quick: Zap,
  weak: Target,
  performance: BarChart3,
};

const PILLAR_STYLES: Record<RevisionBannerPillar['icon'], string> = {
  quick: 'bg-warning-soft text-warning-text',
  weak: 'bg-brand-soft text-brand',
  performance: 'bg-secondary-soft text-brand-secondary-text',
};

export function RevisionOverviewBanner({
  title,
  subtitle,
  pillars,
  language = 'english',
}: RevisionOverviewBannerProps) {
  const displaySubtitle =
    language === 'hinglish'
      ? 'Key concepts ko jaldi revise karein, weak areas strong banayein aur interview ke liye taiyaar rahein.'
      : subtitle;

  return (
    <section
      aria-label="Quick Revision overview"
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
              <ClipboardCheck className="h-9 w-9 text-brand" strokeWidth={1.6} />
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

        {/* Right: 3 Revision Pillars */}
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
