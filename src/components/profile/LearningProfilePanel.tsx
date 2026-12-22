'use client';

import {useState} from 'react';
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  Code2,
  GraduationCap,
  Info,
  Layers,
  LayoutGrid,
  Pencil,
  Server,
  Target,
  Users,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  LearnPathOption,
  LearnSubjectOption,
} from '@/types/learn';
import type {
  ProfileAchievementItem,
  ProfileProgressSummary,
  ProfileStatItem,
} from '@/types/profile';
import {ProfileAchievementsCard} from './ProfileAchievementsCard';
import {ProfileLearningProgressCard} from './ProfileLearningProgressCard';
import {ProfileStatsGrid} from './ProfileStatsGrid';

interface LearningProfilePanelProps {
  categoryName: string;
  subcategoryName: string;
  activePath: LearnPathOption | null;
  selectedSubject: LearnSubjectOption | null;
  enrolledPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  stats: ProfileStatItem[];
  progress: ProfileProgressSummary;
  achievements: ProfileAchievementItem[];
  onEditLearningProfile: () => void;
  onOpenExplorePaths: () => void;
  onSelectEnrolledPath: (pathId: string) => void;
  onSelectAchievement: (item: ProfileAchievementItem) => void;
}

function getPathSubjectSummary(
  path: LearnPathOption,
  subjectCatalog: Record<string, LearnSubjectOption>,
): string {
  const names = path.subjectIds
    .map((id) => subjectCatalog[id]?.name)
    .filter((name): name is string => Boolean(name));

  if (names.length === 0) return 'No subjects mapped yet';
  if (names.length <= 4) return names.join(', ');
  return `${names.slice(0, 4).join(', ')} +${names.length - 4}`;
}

export function LearningProfilePanel({
  categoryName,
  subcategoryName,
  activePath,
  selectedSubject,
  enrolledPaths,
  subjectCatalog,
  stats,
  progress,
  achievements,
  onEditLearningProfile,
  onOpenExplorePaths,
  onSelectEnrolledPath,
  onSelectAchievement,
}: LearningProfilePanelProps) {
  const [showAllPaths, setShowAllPaths] = useState(false);
  const visiblePaths = showAllPaths ? enrolledPaths : enrolledPaths.slice(0, 2);

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Main Learning Profile Section Card matching approved screenshot */}
      <DashboardCard
        title="Learning Profile"
        icon={<GraduationCap className="h-icon-md w-icon-md" strokeWidth={1.75} />}
        headerAction={
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onEditLearningProfile}
            leftIcon={<Pencil className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
          >
            Edit Learning Profile
          </Button>
        }
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <p className="-mt-2 type-small text-ink-secondary">
            Your learning background and enrolled learning paths.
          </p>
          {/* Row 1: Category & Subcategory Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="flex items-center gap-3.5 rounded-card-compact border border-border bg-canvas/55 p-4">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-brand-soft text-brand"
              >
                <Users className="h-icon-md w-icon-md" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="type-caption font-medium text-ink-secondary">
                  Category
                </p>
                {categoryName ? (
                  <p className="mt-0.5 truncate type-body font-bold text-ink">
                    {categoryName}
                  </p>
                ) : (
                  <p className="mt-0.5 type-small text-ink-muted">
                    Your learning category has not been selected yet.
                  </p>
                )}
              </div>
            </article>

            <article className="flex items-center gap-3.5 rounded-card-compact border border-border bg-canvas/55 p-4">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-brand-soft text-brand"
              >
                <LayoutGrid className="h-icon-md w-icon-md" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="type-caption font-medium text-ink-secondary">
                  Subcategory
                </p>
                {subcategoryName ? (
                  <p className="mt-0.5 truncate type-body font-bold text-ink">
                    {subcategoryName}
                  </p>
                ) : (
                  <p className="mt-0.5 type-small text-ink-muted">
                    Choose a subcategory to personalize your learning profile.
                  </p>
                )}
              </div>
            </article>
          </div>

          {/* Row 2: Active Learning Context (Read-Only) & My Learning Paths */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Active Learning Context */}
            <div className="flex flex-col rounded-card-compact border border-border bg-surface p-4 sm:p-5 lg:col-span-6">
              <div className="flex items-center gap-2">
                <Target className="h-icon-md w-icon-md shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
                <h3 className="type-h4 text-ink">Active Learning Context</h3>
                <span
                  title="Synchronized across Dashboard, Learn, Practice, Interview, Revision, and Progress."
                  aria-label="Synchronized across all learning pages"
                  className="inline-flex text-ink-muted"
                >
                  <Info className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-1 type-caption text-ink-secondary">
                Your currently selected learning context across the app.
              </p>

              <div className="mt-4 flex flex-1 items-center">
                {activePath && selectedSubject ? (
                  <div className="flex w-full items-center justify-between gap-3 rounded-card-compact border border-brand/20 bg-brand-soft/65 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
                      >
                        <Layers className="h-icon-md w-icon-md" strokeWidth={1.85} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate type-small font-bold text-ink">
                          {activePath.name} / {selectedSubject.name}
                        </p>
                        <p className="mt-0.5 truncate type-caption text-ink-secondary">
                          Learning Path · Subject
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-pill bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text">
                      Active
                    </span>
                  </div>
                ) : (
                  <EmptyStateCard
                    icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
                    title="Select a Learning Path and Subject to begin."
                    description="Choose a path from Explore Paths to personalize your workspace."
                    actionLabel="Explore Paths"
                    onAction={onOpenExplorePaths}
                  />
                )}
              </div>
            </div>

            {/* My Learning Paths (Enrolled Only) */}
            <div className="flex flex-col rounded-card-compact border border-border bg-surface p-4 sm:p-5 lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Layers className="h-icon-md w-icon-md shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
                  <h3 className="truncate type-h4 text-ink">My Learning Paths</h3>
                </div>
                {enrolledPaths.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      enrolledPaths.length > 2
                        ? setShowAllPaths((prev) => !prev)
                        : onOpenExplorePaths()
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-sm type-small font-semibold text-brand hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    <span>
                      {enrolledPaths.length > 2 && showAllPaths
                        ? 'Show Less'
                        : 'View All'}
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-1 flex-col gap-3">
                {enrolledPaths.length === 0 ? (
                  <EmptyStateCard
                    icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
                    title="You haven't enrolled in a Learning Path yet."
                    description="Explore available Learning Paths to enroll and start tracking progress."
                    actionLabel="Explore Paths"
                    onAction={onOpenExplorePaths}
                  />
                ) : (
                  <>
                    <ul className="flex flex-col gap-2.5">
                      {visiblePaths.map((path, index) => {
                        const isActivePath = activePath?.id === path.id;
                        const summary = getPathSubjectSummary(path, subjectCatalog);
                        const PathIcon = index % 2 === 0 ? Code2 : Server;

                        return (
                          <li key={path.id}>
                            <button
                              type="button"
                              onClick={() => onSelectEnrolledPath(path.id)}
                              aria-label={`Switch to ${path.name} learning path`}
                              className={[
                                'group flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border p-3 text-left transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                                isActivePath
                                  ? 'border-brand/40 bg-brand-soft/45'
                                  : 'border-border bg-canvas/55 hover:border-brand/40 hover:bg-subtle/60',
                              ].join(' ')}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
                                >
                                  <PathIcon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate type-small font-semibold text-ink">
                                    {path.name}
                                  </p>
                                  <p className="mt-0.5 truncate type-caption text-ink-secondary">
                                    {summary}
                                  </p>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                <span className="inline-flex items-center rounded-pill bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text">
                                  Enrolled
                                </span>
                                <ChevronRight
                                  className="h-icon-sm w-icon-sm text-ink-muted transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-brand"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    {showAllPaths && enrolledPaths.length > 2 && (
                      <button
                        type="button"
                        onClick={onOpenExplorePaths}
                        className="self-start type-caption font-semibold text-brand hover:underline cursor-pointer"
                      >
                        Explore more paths →
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Learning Summary (Current Subject) */}
      <section aria-label="Learning Summary for current subject" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <BarChart3 className="h-icon-md w-icon-md shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
          <h3 className="type-h4 text-ink">Learning Summary</h3>
          <span className="type-caption text-ink-muted">
            (Current Subject{selectedSubject ? ` · ${selectedSubject.name}` : ''})
          </span>
        </div>

        <ProfileStatsGrid stats={stats} />
      </section>

      {/* Bottom 2-Column Row: Learning Progress & Achievements */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <ProfileLearningProgressCard progress={progress} layout="row" />
        </div>

        <div className="lg:col-span-6">
          <ProfileAchievementsCard
            achievements={achievements}
            onSelectAchievement={onSelectAchievement}
          />
        </div>
      </div>
    </div>
  );
}
