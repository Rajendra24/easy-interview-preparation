import {Suspense} from 'react';
import type {Metadata} from 'next';
import {WeakAreaPracticeWorkspace} from '@/components/revision/weak-areas/WeakAreaPracticeWorkspace';

export const metadata: Metadata = {
  title: 'Weak Area Practice | Quick Revision | Easy Interview Preparation',
  description:
    'Focus on weak JavaScript Beginner topics with targeted practice questions, explanations, and a step-by-step improvement plan.',
};

export default function WeakAreaPracticePage() {
  return (
    <Suspense
      fallback={
        <div aria-busy="true" className="flex flex-col gap-field-gap">
          <div className="h-6 w-52 animate-pulse rounded-control bg-border/60" />
          <div className="h-24 w-full animate-pulse rounded-card border border-border bg-surface" />
          <div className="h-96 w-full animate-pulse rounded-card border border-border bg-surface" />
        </div>
      }
    >
      <WeakAreaPracticeWorkspace />
    </Suspense>
  );
}
