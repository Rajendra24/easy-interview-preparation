'use client';

import {ChevronDown, Code2, Layers, LayoutGrid, User} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {SelectDropdown, type SelectDropdownOption} from '@/components/ui/SelectDropdown';
import type {
  LearnPathOption,
  LearnSubjectOption,
  LearningLanguage,
} from '@/types/learn';
import {SubjectBadgeIcon} from './SubjectBadgeIcon';

interface LearningContextCardProps {
  categoryName: string;
  subcategoryName: string;
  enrolledPaths: LearnPathOption[];
  activePathId: string;
  mappedSubjects: LearnSubjectOption[];
  selectedSubjectAdminId: string;
  language: LearningLanguage;
  onSelectPath: (pathId: string) => void;
  onSelectSubject: (adminSubjectId: string) => void;
  onOpenExplorePaths: () => void;
}

export function LearningContextCard({
  categoryName,
  subcategoryName,
  enrolledPaths,
  activePathId,
  mappedSubjects,
  selectedSubjectAdminId,
  language,
  onSelectPath,
  onSelectSubject,
  onOpenExplorePaths,
}: LearningContextCardProps) {
  const pathOptions: SelectDropdownOption<string>[] = enrolledPaths.map(
    (path) => ({
      value: path.id,
      label: path.name,
      badge: path.categoryName !== categoryName ? path.categoryName : undefined,
    }),
  );

  const subjectOptions: SelectDropdownOption<string>[] = mappedSubjects.map(
    (subject) => ({
      value: subject.adminSubjectId ?? subject.id,
      label: subject.name,
    }),
  );

  const selectedSubject =
    mappedSubjects.find(
      (item) => (item.adminSubjectId ?? item.id) === selectedSubjectAdminId,
    ) ?? mappedSubjects[0];

  const contextLabel =
    language === 'hinglish' ? 'Your Learning Context' : 'Your Learning Context';
  const pathLabel =
    language === 'hinglish' ? 'Learning Path' : 'Learning Path';
  const subjectLabel = language === 'hinglish' ? 'Subject' : 'Subject';

  return (
    <section
      aria-label="Active learning context"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-center xl:gap-0">
        {/* 1. Your Learning Context (Category & Subcategory) */}
        <div className="flex items-center gap-3 xl:col-span-4 xl:pr-5">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-brand/20 bg-brand-soft text-brand"
          >
            <User className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="type-caption font-semibold text-brand">
              {contextLabel}
            </p>
            <button
              type="button"
              onClick={onOpenExplorePaths}
              aria-label={`Learning context: ${categoryName}, ${subcategoryName}. Explore learning paths across categories`}
              className="mt-1 flex min-h-control w-full items-center justify-between gap-2 rounded-control border border-border bg-canvas px-3 py-1.5 text-left transition-colors duration-150 ease-out hover:border-brand/50 hover:bg-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate type-small font-semibold leading-tight text-ink">
                  {categoryName || 'General Learner'}
                </span>
                <span className="block truncate type-caption leading-tight text-ink-secondary">
                  {subcategoryName || 'Explore paths to personalize'}
                </span>
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-ink-secondary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* 2. Learning Path Selector */}
        <div className="flex items-center gap-3 xl:col-span-3 xl:border-l xl:border-border xl:px-5">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-brand/20 bg-brand-soft text-brand"
          >
            <Layers className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>

          <div className="min-w-0 flex-1">
            <label
              id="learning-path-select-label"
              className="block type-caption font-semibold text-brand"
            >
              {pathLabel}
            </label>
            <div className="mt-1">
              <SelectDropdown
                id="learning-path-select"
                ariaLabelledBy="learning-path-select-label"
                value={activePathId}
                options={pathOptions}
                disabled={pathOptions.length === 0}
                placeholder="No enrolled paths"
                align="left"
                className="w-full"
                onChange={onSelectPath}
              />
            </div>
          </div>
        </div>

        {/* 3. Subject Selector */}
        <div className="flex items-center gap-3 xl:col-span-3 xl:border-l xl:border-border xl:px-5">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-brand/20 bg-brand-soft text-brand"
          >
            <Code2 className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>

          <div className="min-w-0 flex-1">
            <label
              id="learning-subject-select-label"
              className="block type-caption font-semibold text-brand"
            >
              {subjectLabel}
            </label>
            <div className="mt-1 flex items-center gap-2">
              {selectedSubject && (
                <SubjectBadgeIcon
                  iconKey={selectedSubject.iconKey}
                  shortCode={selectedSubject.shortCode}
                  size="sm"
                />
              )}
              <div className="min-w-0 flex-1">
                <SelectDropdown
                  id="learning-subject-select"
                  ariaLabelledBy="learning-subject-select-label"
                  value={selectedSubjectAdminId}
                  options={subjectOptions}
                  disabled={subjectOptions.length === 0}
                  placeholder="No subjects mapped"
                  align="left"
                  className="w-full"
                  onChange={onSelectSubject}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4. Explore Paths Action */}
        <div className="flex items-center md:justify-end xl:col-span-2 xl:border-l xl:border-border xl:pl-5">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onOpenExplorePaths}
            leftIcon={<LayoutGrid className="h-4 w-4 text-brand" strokeWidth={1.9} aria-hidden="true" />}
            className="w-full border-brand/40 text-brand hover:bg-brand-soft md:w-auto xl:w-full"
          >
            Explore Paths
          </Button>
        </div>
      </div>
    </section>
  );
}
