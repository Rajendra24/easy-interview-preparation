'use client';

import {Play, RefreshCw, Rocket} from 'lucide-react';
import {Button} from '@/components/ui/Button';

interface ResultNextStepsProps {
  hasWeakTopics: boolean;
  onPracticeWeakTopics: () => void;
  onStartNewSession: () => void;
}

export function ResultNextSteps({
  hasWeakTopics,
  onPracticeWeakTopics,
  onStartNewSession,
}: ResultNextStepsProps) {
  return (
    <section
      aria-labelledby="result-next-steps-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Rocket
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="result-next-steps-heading" className="type-h4 text-ink">
          Next Steps
        </h2>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
        <Button
          variant="primary"
          size="md"
          onClick={onPracticeWeakTopics}
          leftIcon={
            <Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
          className="w-full"
        >
          {hasWeakTopics ? 'Practice Weak Topics' : 'Practice Again'}
        </Button>

        <Button
          variant="secondary"
          size="md"
          onClick={onStartNewSession}
          leftIcon={
            <RefreshCw
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
          className="w-full"
        >
          Start New Session
        </Button>
      </div>
    </section>
  );
}
