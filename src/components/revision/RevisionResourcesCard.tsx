'use client';

import {
  Bookmark,
  ChevronRight,
  Download,
  FileText,
  Lightbulb,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {RevisionResourceItem} from '@/types/revision';

interface RevisionResourcesCardProps {
  resources: RevisionResourceItem[];
  onSelectResource: (resource: RevisionResourceItem) => void;
}

const RESOURCE_ICONS: Record<RevisionResourceItem['icon'], typeof Lightbulb> = {
  concepts: Lightbulb,
  questions: FileText,
  notes: Download,
};

const RESOURCE_TONES: Record<RevisionResourceItem['tone'], string> = {
  warning: 'bg-warning-soft text-warning-text',
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
};

export function RevisionResourcesCard({
  resources,
  onSelectResource,
}: RevisionResourcesCardProps) {
  return (
    <DashboardCard
      title="Revision Resources"
      icon={<Bookmark className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      className="h-full"
    >
      {resources.length === 0 ? (
        <EmptyStateCard
          icon={<Bookmark className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No revision resources yet"
          description="Curated concept sheets, key questions, and notes will appear here once added."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {resources.map((resource) => {
            const Icon = RESOURCE_ICONS[resource.icon];

            return (
              <button
                key={resource.id}
                type="button"
                onClick={() => onSelectResource(resource)}
                className="flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border border-border bg-canvas/60 p-3.5 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${RESOURCE_TONES[resource.tone]}`}
                  >
                    <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                  </span>

                  <div className="min-w-0">
                    <p className="type-small font-semibold text-ink">
                      {resource.title}
                    </p>
                    <p className="mt-0.5 type-caption text-ink-secondary">
                      {resource.subtitle}
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className="h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}
    </DashboardCard>
  );
}
