'use client';

import {BarChart3, BookOpen, Bot, Flag, Target} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {LearningJourneyStep, LearningLanguage} from '@/types/learn';

interface LearningJourneyCardProps {
  steps: LearningJourneyStep[];
  language: LearningLanguage;
  onSelectStep: (step: LearningJourneyStep) => void;
}

const STEP_ICONS: Record<LearningJourneyStep['icon'], typeof BookOpen> = {
  learn: BookOpen,
  'ask-ai': Bot,
  practice: Target,
  review: BarChart3,
};

const STEP_TONE_CLASSES: Record<LearningJourneyStep['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
};

export function LearningJourneyCard({
  steps,
  language,
  onSelectStep,
}: LearningJourneyCardProps) {
  return (
    <DashboardCard
      title="Your Learning Journey"
      icon={<Flag className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <ol className="relative flex flex-col gap-3">
        {steps.map((step, index) => {
          const Icon = STEP_ICONS[step.icon];
          const isFirst = index === 0;
          const isLast = index === steps.length - 1;
          const description =
            language === 'hinglish' ? step.hinglishDescription : step.description;

          return (
            <li key={step.id} className="relative flex items-start gap-3">
              {/* Vertical Stepper Rail */}
              <div className="relative flex flex-col items-center pt-3">
                <span
                  aria-hidden="true"
                  className={[
                    'h-2.5 w-2.5 rounded-pill border-2',
                    isFirst
                      ? 'border-brand bg-brand'
                      : 'border-border bg-surface',
                  ].join(' ')}
                />
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="mt-1 h-10 w-px bg-border"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectStep(step)}
                className="flex min-h-control flex-1 items-start gap-3 rounded-card-compact border border-transparent p-2 text-left transition-colors duration-200 ease-out hover:border-border hover:bg-canvas cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact ${STEP_TONE_CLASSES[step.tone]}`}
                >
                  <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="type-small font-semibold text-ink">{step.title}</p>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    {description}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </DashboardCard>
  );
}
