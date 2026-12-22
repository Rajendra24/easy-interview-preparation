'use client';

import {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  Compass,
  FolderTree,
  Layers,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {
  LearnCategoryOption,
  LearnPathOption,
  LearnSubcategoryOption,
  LearnSubjectOption,
} from '@/types/learn';

interface ExplorePathsModalProps {
  isOpen: boolean;
  onClose: () => void;
  signupCategoryId: string;
  categories: LearnCategoryOption[];
  subcategories: LearnSubcategoryOption[];
  learningPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  enrolledPathIds: string[];
  activePathId: string;
  onSelectOrEnrollPath: (pathId: string) => void;
  onUnenrollPath: (pathId: string) => void;
}

export function ExplorePathsModal({
  isOpen,
  onClose,
  signupCategoryId,
  categories,
  subcategories,
  learningPaths,
  subjectCatalog,
  enrolledPathIds,
  activePathId,
  onSelectOrEnrollPath,
  onUnenrollPath,
}: ExplorePathsModalProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] =
    useState<string>('all');

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const availableSubcategories = useMemo(() => {
    if (selectedCategoryId === 'all') return subcategories;
    return subcategories.filter(
      (sub) => sub.categoryId === selectedCategoryId,
    );
  }, [subcategories, selectedCategoryId]);

  const filteredPaths = useMemo(() => {
    return learningPaths.filter((path) => {
      if (
        selectedCategoryId !== 'all' &&
        path.categoryId !== selectedCategoryId
      ) {
        return false;
      }
      if (
        selectedSubcategoryId !== 'all' &&
        path.subcategoryId !== selectedSubcategoryId
      ) {
        return false;
      }
      return true;
    });
  }, [learningPaths, selectedCategoryId, selectedSubcategoryId]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="explore-paths-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-3 py-1 type-caption font-semibold text-brand">
              <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Cross-Category Learning Discovery</span>
            </span>
            <h2
              id="explore-paths-modal-title"
              className="mt-2.5 type-h3 font-bold text-ink"
            >
              Explore Learning Paths
            </h2>
            <p className="mt-1 type-small text-ink-secondary">
              Switch between your enrolled paths or discover paths from any Category and Subcategory. Your existing progress is always preserved.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close explore paths dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs + Subcategory Filter */}
        <div className="flex flex-col gap-3 border-b border-border bg-canvas/55 px-5 py-3.5 sm:px-6">
          <div
            role="tablist"
            aria-label="Filter learning paths by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => {
                setSelectedCategoryId('all');
                setSelectedSubcategoryId('all');
              }}
              className={`rounded-control px-3 py-1.5 type-caption font-semibold transition-colors cursor-pointer ${
                selectedCategoryId === 'all'
                  ? 'bg-brand text-brand-foreground'
                  : 'border border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              const isRecommended = category.id === signupCategoryId;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategoryId(category.id);
                    setSelectedSubcategoryId('all');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-control px-3 py-1.5 type-caption font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-brand text-brand-foreground'
                      : 'border border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`}
                >
                  <span>{category.name}</span>
                  {isRecommended && (
                    <span
                      className={`rounded-pill px-1.5 py-0.5 type-caption font-medium ${
                        isSelected
                          ? 'bg-surface/20 text-brand-foreground'
                          : 'bg-brand-soft text-brand'
                      }`}
                    >
                      For You
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {availableSubcategories.length > 0 && selectedCategoryId !== 'all' && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 type-caption font-medium text-ink-muted">
                <FolderTree className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>Subcategory:</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedSubcategoryId('all')}
                className={`rounded-control px-2.5 py-1 type-caption font-medium transition-colors cursor-pointer ${
                  selectedSubcategoryId === 'all'
                    ? 'bg-brand-soft text-brand font-semibold'
                    : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                }`}
              >
                All
              </button>
              {availableSubcategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubcategoryId(sub.id)}
                  className={`rounded-control px-2.5 py-1 type-caption font-medium transition-colors cursor-pointer ${
                    selectedSubcategoryId === sub.id
                      ? 'bg-brand-soft text-brand font-semibold'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Learning Paths Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {filteredPaths.length === 0 ? (
            <div className="rounded-card border border-border bg-canvas/50 p-8 text-center">
              <p className="type-small font-semibold text-ink">
                No learning paths match this filter
              </p>
              <p className="mt-1 type-caption text-ink-secondary">
                Select another category or view all learning paths.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredPaths.map((path) => {
                const isEnrolled = enrolledPathIds.includes(path.id);
                const isActive = activePathId === path.id;
                const mappedSubjects = path.subjectIds
                  .map((id) => subjectCatalog[id])
                  .filter(Boolean);

                return (
                  <article
                    key={path.id}
                    className={`flex flex-col justify-between gap-3.5 rounded-card-compact border p-4 transition-colors ${
                      isActive
                        ? 'border-brand bg-brand-soft/45'
                        : 'border-border bg-canvas/40 hover:border-brand/40'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="type-caption font-semibold text-brand">
                          {path.categoryName} &rsaquo; {path.subcategoryName}
                        </span>
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 rounded-pill bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text">
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Active Path</span>
                          </span>
                        ) : isEnrolled ? (
                          <span className="inline-flex items-center gap-1 rounded-pill bg-brand-soft px-2.5 py-0.5 type-caption font-semibold text-brand">
                            <span>Enrolled</span>
                          </span>
                        ) : path.categoryId === signupCategoryId ? (
                          <span className="inline-flex items-center rounded-pill border border-brand/25 bg-surface px-2.5 py-0.5 type-caption font-medium text-brand">
                            Recommended
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 flex items-center gap-2 type-h4 font-bold text-ink">
                        <Layers className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
                        <span>{path.name}</span>
                      </h3>
                      <p className="mt-1 type-caption leading-relaxed text-ink-secondary">
                        {path.description}
                      </p>

                      {mappedSubjects.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {mappedSubjects.slice(0, 5).map((subject) => (
                            <span
                              key={subject.adminSubjectId ?? subject.id}
                              className="rounded-control border border-border bg-surface px-2 py-0.5 type-caption font-medium text-ink-secondary"
                            >
                              {subject.name}
                            </span>
                          ))}
                          {mappedSubjects.length > 5 && (
                            <span className="rounded-control bg-subtle px-2 py-0.5 type-caption font-medium text-brand">
                              +{mappedSubjects.length - 5} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                      <Button
                        type="button"
                        variant={isActive ? 'secondary' : 'primary'}
                        size="md"
                        leftIcon={
                          isEnrolled ? undefined : (
                            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                          )
                        }
                        onClick={() => {
                          onSelectOrEnrollPath(path.id);
                          onClose();
                        }}
                      >
                        {isActive
                          ? 'Continue Path'
                          : isEnrolled
                            ? 'Switch to Path'
                            : 'Enroll & Switch'}
                      </Button>

                      {isEnrolled && (
                        <button
                          type="button"
                          onClick={() => onUnenrollPath(path.id)}
                          aria-label={`Remove ${path.name} from enrolled paths`}
                          className="inline-flex min-h-control items-center gap-1 rounded-control px-2.5 type-caption font-medium text-ink-muted hover:bg-error-bg hover:text-error-text transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          <span>Leave</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
