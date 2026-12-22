'use client';

import {
  BarChart3,
  Flag,
  RefreshCw,
  Target,
  Trophy,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {LearningLanguage} from '@/types/learn';
import type {PracticeJourneyStep} from '@/types/practice';

interface PracticeJourneyCardProps {
  steps: PracticeJourneyStep[];
  language: LearningLanguage;
}

const STEP_TONE_CLASSES: Record<PracticeJourneyStep['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  warning: 'bg-warning-soft text-warning-text',
};

function renderStepIcon(icon: PracticeJourneyStep['icon']) {
  switch (icon) {
    case 'practice':
      return <Target className="h-icon-sm w-icon-sm" strokeWidth={1.9} />;
    case 'analyze':
      return <BarChart3 className="h-icon-sm w-icon-sm" strokeWidth={1.9} />;
    case 'improve':
      return <RefreshCw className="h-icon-sm w-icon-sm" strokeWidth={1.9} />;
    case 'ready':
      return <Trophy className="h-icon-sm w-icon-sm" strokeWidth={1.9} />;
  }
}

export function PracticeJourneyCard({
  steps,
  language,
}: PracticeJourneyCardProps) {
  const subtitle =
    language === 'hinglish'
      ? 'Apni test practice, results aur improvement track karein.'
      : 'Track your test practice, results and improvement.';

  return (
    <DashboardCard
      title="Your Practice Journey"
      icon={<Flag className="h-icon-md w-icon-md" strokeWidth={1.85} />}
    >
      <p className="-mt-2 mb-4 type-caption text-ink-secondary">{subtitle}</p>

      <ol className="flex flex-col gap-3">
        {steps.map((step) => {
          const description =
            language === 'hinglish'
              ? step.hinglishDescription
              : step.description;

          return (
            <li
              key={step.id}
              className="flex items-start gap-3.5 rounded-card-compact border border-border/70 bg-canvas/50 px-3.5 py-3 transition-colors duration-200 ease-out hover:border-border"
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill ${STEP_TONE_CLASSES[step.tone]}`}
              >
                {renderStepIcon(step.icon)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="type-small font-semibold text-ink">{step.title}</p>
                <p className="mt-0.5 type-caption text-ink-secondary leading-relaxed">
                  {description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </DashboardCard>
  );
}
