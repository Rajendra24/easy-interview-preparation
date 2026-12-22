'use client';

import type {KeyboardEvent} from 'react';
import {
  ArrowRight,
  ChevronRight,
  Code2,
  HelpCircle,
  Layers,
  Target,
  UserCheck,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {PreparationAreaId, PreparationAreaItem} from '@/types/interview';
import type {LearningLanguage} from '@/types/learn';

interface PreparationAreasCardProps {
  areas: PreparationAreaItem[];
  selectedArea: PreparationAreaId | null;
  language?: LearningLanguage;
  onSelectArea: (area: PreparationAreaItem) => void;
  onSetupArea?: (area: PreparationAreaItem) => void;
}

const AREA_ICONS: Record<PreparationAreaId, typeof HelpCircle> = {
  'interview-questions': HelpCircle,
  'coding-practice': Code2,
  'system-design': Layers,
  'mock-interview': UserCheck,
};

const AREA_TONE_CLASSES: Record<PreparationAreaItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  warning: 'bg-warning-soft text-warning-text',
};

export function PreparationAreasCard({
  areas,
  selectedArea,
  language = 'english',
  onSelectArea,
  onSetupArea,
}: PreparationAreasCardProps) {
  function handleCardKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
    area: PreparationAreaItem,
  ) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectArea(area);
    }
  }

  return (
    <DashboardCard
      title="Preparation Areas"
      icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      {areas.length === 0 ? (
        <EmptyStateCard
          icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No preparation areas available"
          description="Interview Q&A, coding challenges, and mock interview tracks will appear here once available."
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-2">
          {areas.map((area) => {
            const Icon = AREA_ICONS[area.id];
            const isSelected = area.available && selectedArea === area.id;
            const description =
              language === 'hinglish' && area.hinglishDescription
                ? area.hinglishDescription
                : area.description;

            return (
              <div
                key={area.id}
                role="button"
                tabIndex={0}
                aria-pressed={area.available ? isSelected : undefined}
                aria-disabled={!area.available}
                onClick={() => onSelectArea(area)}
                onKeyDown={(event) => handleCardKeyDown(event, area)}
                className={[
                  'flex min-h-control w-full flex-col gap-3.5 rounded-card-compact border p-4 text-left transition-colors duration-200 ease-out cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isSelected
                    ? 'border-brand bg-brand-soft/60 ring-1 ring-brand/30 shadow-header'
                    : 'border-border bg-canvas/50 hover:border-brand/40 hover:bg-subtle/60',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${AREA_TONE_CLASSES[area.tone]}`}
                    >
                      <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="type-small font-semibold text-ink">
                          {area.title}
                        </h3>
                        {!area.available && (
                          <span className="inline-flex items-center rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text whitespace-nowrap">
                            {area.badgeText ?? 'Coming Soon'}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 type-caption text-ink-secondary">
                        {description}
                      </p>
                    </div>
                  </div>

                  {!isSelected && (
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                </div>

                {isSelected && (
                  <div className="flex items-center justify-end border-t border-brand/20 pt-3">
                    <Button
                      variant="primary"
                      size="md"
                      rightIcon={
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      }
                      onClick={(event) => {
                        event.stopPropagation();
                        onSetupArea?.(area);
                      }}
                    >
                      Setup
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardCard>
  );
}

