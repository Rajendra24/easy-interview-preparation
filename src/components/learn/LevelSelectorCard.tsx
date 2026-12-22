'use client';

import {BarChart3, Rocket, Sprout, Target} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {LearningLevelId, LearningLevelOption} from '@/types/learn';

interface LevelSelectorCardProps {
  levels: LearningLevelOption[];
  selectedLevel: LearningLevelId;
  onSelectLevel: (level: LearningLevelOption) => void;
}

const LEVEL_ICONS: Record<LearningLevelId, typeof Sprout> = {
  beginner: Sprout,
  intermediate: BarChart3,
  advanced: Rocket,
};

const LEVEL_ICON_STYLES: Record<LearningLevelId, string> = {
  beginner: 'text-success-text',
  intermediate: 'text-warning-text',
  advanced: 'text-brand',
};

export function LevelSelectorCard({
  levels,
  selectedLevel,
  onSelectLevel,
}: LevelSelectorCardProps) {
  return (
    <section
      aria-labelledby="choose-level-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet"
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Heading */}
        <div className="flex items-start gap-3 xl:max-w-xs">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
          >
            <Target className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <h2 id="choose-level-heading" className="type-h4 text-ink">
              Choose your level
            </h2>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Select any level to learn. (No restriction)
            </p>
          </div>
        </div>

        {/* Radio Options */}
        {levels.length === 0 ? (
          <div className="flex-1">
            <EmptyStateCard
              icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
              title="No difficulty levels loaded"
              description="Available learning levels will appear here once tracks are connected."
            />
          </div>
        ) : (
        <div
          role="radiogroup"
          aria-labelledby="choose-level-heading"
          className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {levels.map((level) => {
            const Icon = LEVEL_ICONS[level.id];
            const isSelected = selectedLevel === level.id;

            return (
              <button
                key={level.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectLevel(level)}
                className={[
                  'flex min-h-control flex-col items-start gap-1.5 rounded-card-compact border px-3.5 py-3 text-left transition-colors duration-200 ease-out cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isSelected
                    ? 'border-brand bg-brand-soft ring-1 ring-brand/40'
                    : 'border-border bg-canvas/50 hover:border-brand/40 hover:bg-subtle/60',
                ].join(' ')}
              >
                <div className="flex w-full items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={[
                      'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-pill border transition-colors duration-200 ease-out',
                      isSelected
                        ? 'border-brand bg-surface'
                        : 'border-ink-muted/60 bg-surface',
                    ].join(' ')}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-pill bg-brand" />
                    )}
                  </span>

                  <Icon
                    className={`h-4 w-4 shrink-0 ${LEVEL_ICON_STYLES[level.id]}`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />

                  <span className="type-small font-semibold text-ink truncate">
                    {level.label}
                  </span>
                </div>

                {level.available ? (
                  <span className="pl-6 type-caption text-ink-secondary">
                    {level.subtitle}
                  </span>
                ) : (
                  <span className="ml-6 inline-flex items-center rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text">
                    {level.badgeText ?? 'Coming Soon'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
