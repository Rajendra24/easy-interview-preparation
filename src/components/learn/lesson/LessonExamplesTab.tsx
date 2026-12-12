'use client';

import type {LearningLanguage} from '@/types/learn';
import type {LessonCodeExample} from '@/types/lesson';
import {LessonCodeBlock} from './LessonCodeBlock';

interface LessonExamplesTabProps {
  sectionTitle: string;
  examples: LessonCodeExample[];
  language: LearningLanguage;
}

export function LessonExamplesTab({
  sectionTitle,
  examples,
  language,
}: LessonExamplesTabProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="type-h3 text-ink">{sectionTitle} — Code Examples</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Review practical snippets, inspect outputs, and copy code to try in your browser console.
        </p>
      </div>

      <div className="flex flex-col gap-6 divide-y divide-border">
        {examples.map((example, idx) => (
          <div key={example.id} className={idx > 0 ? 'pt-6' : ''}>
            <LessonCodeBlock example={example} language={language} />
          </div>
        ))}
      </div>
    </div>
  );
}
