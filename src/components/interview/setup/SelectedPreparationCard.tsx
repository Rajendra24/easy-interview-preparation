'use client';

import {Code2, HelpCircle, Layers, UserCheck} from 'lucide-react';
import type {PreparationAreaId, PreparationAreaItem} from '@/types/interview';

interface SelectedPreparationCardProps {
  areaId: PreparationAreaId;
  preparationType: string;
  description: string;
  subjectName: string;
  subjectCode: string;
  tone: PreparationAreaItem['tone'];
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

export function SelectedPreparationCard({
  areaId,
  preparationType,
  description,
  subjectName,
  subjectCode,
  tone,
}: SelectedPreparationCardProps) {
  const Icon = AREA_ICONS[areaId];

  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="type-small font-bold text-ink">Selected Preparation</h2>

      <div className="flex flex-col gap-4 rounded-card-compact border border-border bg-brand-soft/45 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            aria-hidden="true"
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-border/60 ${AREA_TONE_CLASSES[tone]}`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.85} />
          </span>

          <div className="min-w-0">
            <p className="type-h4 text-ink">{preparationType}</p>
            <p className="mt-0.5 type-small text-ink-secondary">{description}</p>
          </div>
        </div>

        {/* Subject Badge */}
        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-control border border-warning/30 bg-warning-soft px-3 py-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-control bg-warning/20 font-mono type-caption font-bold text-warning-text">
            {subjectCode}
          </span>
          <span className="type-small font-semibold text-ink whitespace-nowrap">
            {subjectName}
          </span>
        </div>
      </div>
    </div>
  );
}
