'use client';

import {CheckCircle2, Circle, Target} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {ImprovementPlanStep} from '@/types/revision';

interface ImprovementPlanProps {
  steps: ImprovementPlanStep[];
  completedIds: string[];
  onToggleStep: (stepId: string) => void;
}

export function ImprovementPlan({
  steps,
  completedIds,
  onToggleStep,
}: ImprovementPlanProps) {
  return (
    <section
      aria-labelledby="improvement-plan-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Target
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="improvement-plan-heading" className="type-h4 text-ink">
          Improvement Plan
        </h2>
      </div>

      {steps.length === 0 ? (
        <div className="mt-3.5">
          <EmptyStateCard
            icon={<Target className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="No improvement plan yet"
            description="Actionable study steps will be generated once weak topics are identified."
          />
        </div>
      ) : (
        <ul className="mt-3.5 flex flex-col gap-2">
          {steps.map((step) => {
            const isDone = completedIds.includes(step.id);

            return (
              <li key={step.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => onToggleStep(step.id)}
                  className="flex w-full items-start gap-2.5 rounded-control px-1.5 py-1.5 text-left type-small hover:bg-subtle/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {isDone ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={
                      isDone ? 'font-medium text-ink' : 'text-ink-secondary'
                    }
                  >
                    {step.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
