'use client';

import {ArrowRight, Layers} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {CurriculumSectionItem, LearningLanguage} from '@/types/learn';
import {CurriculumCard} from './CurriculumCard';

interface CurriculumSectionListProps {
  subjectName?: string;
  levelLabel?: string;
  sections: CurriculumSectionItem[];
  totalSectionCount: number;
  language: LearningLanguage;
  selectedSectionId: string;
  searchQuery: string;
  onSelectSection: (section: CurriculumSectionItem) => void;
  onActionSection: (section: CurriculumSectionItem) => void;
  onContinueWhereLeftOff: () => void;
  onClearSearch: () => void;
}

export function CurriculumSectionList({
  subjectName = 'JavaScript',
  levelLabel = 'Beginner',
  sections,
  totalSectionCount,
  language,
  selectedSectionId,
  searchQuery,
  onSelectSection,
  onActionSection,
  onContinueWhereLeftOff,
  onClearSearch,
}: CurriculumSectionListProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <section aria-labelledby="curriculum-heading" className="flex flex-col gap-4">
      {/* Header Row */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex text-brand" aria-hidden="true">
            <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />
          </span>
          <h2 id="curriculum-heading" className="type-h3 text-ink">
            {totalSectionCount > 0
              ? `${subjectName} ${levelLabel} Curriculum`
              : 'Curriculum Sections'}
          </h2>
          <span className="inline-flex items-center rounded-control bg-brand-soft px-2.5 py-0.5 font-mono type-caption font-semibold tabular-nums text-brand">
            {totalSectionCount} Sections
          </span>
        </div>

        {sections.length > 0 && (
          <button
            type="button"
            onClick={onContinueWhereLeftOff}
            className="inline-flex min-h-control w-fit items-center gap-1.5 rounded-control px-1 type-small font-semibold text-brand hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>Continue where you left off</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Responsive 2-Column Curriculum Grid */}
      {sections.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <CurriculumCard
              key={section.id}
              section={section}
              language={language}
              isSelected={selectedSectionId === section.id}
              onSelect={onSelectSection}
              onAction={onActionSection}
            />
          ))}
        </div>
      ) : hasSearch ? (
        <div className="rounded-card border border-border bg-surface p-card-desktop text-center shadow-card">
          <p className="type-small font-semibold text-ink">
            No curriculum sections matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 type-caption text-ink-secondary">
            Try searching for another section title or clear the search filter.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-3 inline-flex min-h-control items-center rounded-control border border-border bg-canvas px-4 type-small font-semibold text-brand hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear search
          </button>
        </div>
      ) : (
        <EmptyStateCard
          variant="card"
          icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No curriculum sections available"
          description="Structured lessons, code examples, and section practice checks will appear here once curriculum data is loaded."
        />
      )}
    </section>
  );
}
