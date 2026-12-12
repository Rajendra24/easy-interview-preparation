'use client';

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Target,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {LearningLanguage} from '@/types/learn';
import type {LessonTopicItem} from '@/types/lesson';
import {LessonCodeBlock} from './LessonCodeBlock';

interface LearnTopicContentProps {
  topic: LessonTopicItem;
  language: LearningLanguage;
  isCompleted: boolean;
  hasPrevTopic: boolean;
  hasNextTopic: boolean;
  onToggleComplete: () => void;
  onPrevTopic: () => void;
  onNextTopic: () => void;
}

export function LearnTopicContent({
  topic,
  language,
  isCompleted,
  hasPrevTopic,
  hasNextTopic,
  onToggleComplete,
  onPrevTopic,
  onNextTopic,
}: LearnTopicContentProps) {
  const summary =
    language === 'hinglish' ? topic.hinglishSummary : topic.summary;
  const keyPoints =
    language === 'hinglish' && topic.hinglishKeyPoints
      ? topic.hinglishKeyPoints
      : topic.keyPoints;

  return (
    <div className="flex flex-col gap-5">
      {/* Topic Heading + Explanation Paragraph */}
      <div>
        <h2 className="type-h2 text-ink">
          {topic.order}. {topic.title}
        </h2>
        <p className="mt-2.5 type-body text-ink-secondary">{summary}</p>
      </div>

      {/* Key Points Box */}
      <div className="rounded-card-compact border border-brand/20 bg-brand-soft/75 p-4">
        <div className="flex items-center gap-2 text-brand">
          <Target className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <h3 className="type-small font-semibold text-ink">Key Points</h3>
        </div>
        <ul className="mt-2.5 flex flex-col gap-2">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 type-small text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-brand"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Code Example + Output + Explanation */}
      <LessonCodeBlock example={topic.example} language={language} />

      {/* Bottom Topic Controls */}
      <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant={isCompleted ? 'secondary' : 'primary'}
          onClick={onToggleComplete}
          leftIcon={
            isCompleted ? (
              <CheckCircle2
                className="h-4 w-4 text-success-text"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <Circle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            )
          }
        >
          {isCompleted ? 'Completed Topic' : 'Mark Topic Complete'}
        </Button>

        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            disabled={!hasPrevTopic}
            onClick={onPrevTopic}
            leftIcon={
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            }
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={!hasNextTopic}
            onClick={onNextTopic}
            rightIcon={
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            }
          >
            Next Topic
          </Button>
        </div>
      </div>
    </div>
  );
}
