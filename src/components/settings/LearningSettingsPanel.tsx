'use client';

import {useMemo} from 'react';
import {
  BookmarkCheck,
  BookOpen,
  Clock,
  Info,
  Languages,
  Layers,
  Sparkles,
  Zap,
} from 'lucide-react';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {SelectDropdown, type SelectDropdownOption} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import type {LearnPathOption, LearnSubjectOption} from '@/types/learn';
import type {
  LearningSettingsState,
  SettingsDailyGoal,
  SettingsDifficultyLevel,
  SettingsLanguage,
  SettingsOptionsCatalog,
} from '@/types/settings';

interface LearningSettingsPanelProps {
  language: SettingsLanguage;
  learning: LearningSettingsState;
  options: SettingsOptionsCatalog;
  enrolledPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  activePath: LearnPathOption | null;
  activeSubject: LearnSubjectOption | null;
  defaultPathError?: string | null;
  defaultSubjectError?: string | null;
  onChangeLanguage: (language: SettingsLanguage) => void;
  onChangeDefaultPath: (pathId: string) => void;
  onChangeDefaultSubject: (subjectId: string) => void;
  onUpdateLearning: (patch: Partial<LearningSettingsState>) => void;
}

export function LearningSettingsPanel({
  language,
  learning,
  options,
  enrolledPaths,
  subjectCatalog,
  activePath,
  activeSubject,
  defaultPathError,
  defaultSubjectError,
  onChangeLanguage,
  onChangeDefaultPath,
  onChangeDefaultSubject,
  onUpdateLearning,
}: LearningSettingsPanelProps) {
  const pathOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      enrolledPaths.map((path) => ({
        value: path.id,
        label: path.name,
      })),
    [enrolledPaths],
  );

  const selectedDefaultPath = useMemo(
    () =>
      enrolledPaths.find((path) => path.id === learning.defaultLearningPathId) ??
      null,
    [enrolledPaths, learning.defaultLearningPathId],
  );

  const mappedSubjectOptions = useMemo<SelectDropdownOption<string>[]>(() => {
    if (!selectedDefaultPath) return [];
    return selectedDefaultPath.subjectIds
      .map((id) => subjectCatalog[id])
      .filter((subject): subject is LearnSubjectOption => Boolean(subject))
      .map((subject) => ({
        value: subject.adminSubjectId ?? subject.id,
        label: subject.name,
      }));
  }, [selectedDefaultPath, subjectCatalog]);

  const hasEnrolledPaths = enrolledPaths.length > 0;
  const hasSelectedDefaultPath = Boolean(selectedDefaultPath);
  const hasMappedSubjects = mappedSubjectOptions.length > 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Section Header */}
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
          <BookOpen className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div>
          <h2 className="type-h4 text-ink">Learning &amp; Content Settings</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Manage your default learning path, subject, difficulty, and study preferences.
          </p>
        </div>
      </div>

      {/* 1. Default Learning Context */}
      <section aria-labelledby="settings-default-context-heading" className="flex flex-col gap-3">
        <div>
          <h3 id="settings-default-context-heading" className="type-small font-semibold text-ink">
            Default Learning Context
          </h3>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Choose the learning path and subject you prefer when starting a new learning session.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-control border border-border bg-info-bg/70 p-3.5 text-info-text">
          <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
          <p className="type-caption text-ink-secondary">
            Default preferences guide future learning sessions and{' '}
            <span className="font-semibold text-ink">do not overwrite</span> your
            currently active learning path, enrollments, or progress.
          </p>
        </div>

        {!hasEnrolledPaths ? (
          <div className="flex flex-col gap-3 rounded-control border border-border bg-canvas/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
              >
                <Layers className="h-icon-sm w-icon-sm" strokeWidth={1.85} />
              </span>
              <div>
                <p className="type-small font-semibold text-ink">
                  You haven&apos;t enrolled in a Learning Path yet.
                </p>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  Explore and enroll in a learning path to choose your defaults.
                </p>
              </div>
            </div>
            <ButtonLink href="/learn" variant="secondary" className="shrink-0">
              Explore Paths
            </ButtonLink>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <SettingsPreferenceRow
                icon={<Layers className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
                iconTone="brand"
                title="Default Learning Path"
                description="Choose your preferred learning path."
                htmlFor="settings-default-learning-path"
                control={
                  <SelectDropdown
                    id="settings-default-learning-path"
                    ariaLabel="Default learning path"
                    value={learning.defaultLearningPathId}
                    options={pathOptions}
                    placeholder="Select learning path"
                    onChange={onChangeDefaultPath}
                    className="w-full sm:w-56"
                  />
                }
              />
              {!hasSelectedDefaultPath && !defaultPathError && (
                <p className="px-1 type-caption text-ink-secondary">
                  Choose a default learning path to personalize your experience.
                </p>
              )}
              {defaultPathError && (
                <p role="alert" className="px-1 type-caption font-medium text-error-text">
                  {defaultPathError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <SettingsPreferenceRow
                icon={<BookOpen className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
                iconTone="secondary"
                title="Default Subject"
                description="Choose your preferred subject within the selected learning path."
                htmlFor="settings-default-subject"
                control={
                  <SelectDropdown
                    id="settings-default-subject"
                    ariaLabel="Default subject"
                    value={learning.defaultSubjectId}
                    options={mappedSubjectOptions}
                    placeholder={
                      !hasSelectedDefaultPath
                        ? 'Select a path first'
                        : !hasMappedSubjects
                          ? 'No subjects available'
                          : 'Select subject'
                    }
                    disabled={!hasSelectedDefaultPath || !hasMappedSubjects}
                    onChange={onChangeDefaultSubject}
                    className="w-full sm:w-56"
                  />
                }
              />
              {hasSelectedDefaultPath && !hasMappedSubjects && (
                <p className="px-1 type-caption text-ink-secondary">
                  No subjects are available for this learning path.
                </p>
              )}
              {defaultSubjectError && (
                <p role="alert" className="px-1 type-caption font-medium text-error-text">
                  {defaultSubjectError}
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 2. Preferred Difficulty & Learning Language */}
      <section
        aria-labelledby="settings-content-preferences-heading"
        className="flex flex-col gap-3 border-t border-border pt-6"
      >
        <div>
          <h3
            id="settings-content-preferences-heading"
            className="type-small font-semibold text-ink"
          >
            Difficulty &amp; Language
          </h3>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Preferred difficulty is independent of your Category and Subcategory, and never restricts access to other levels.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <SettingsPreferenceRow
            icon={<Zap className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="accent"
            title="Preferred Difficulty"
            description="Choose your preferred learning difficulty."
            htmlFor="settings-learning-difficulty"
            control={
              <SelectDropdown
                id="settings-learning-difficulty"
                ariaLabel="Preferred difficulty"
                value={learning.difficultyLevel}
                options={options.difficultyLevels}
                onChange={(next: SettingsDifficultyLevel) =>
                  onUpdateLearning({difficultyLevel: next})
                }
                className="w-full sm:w-56"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<Languages className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="info"
            title="Learning Language"
            description="Choose your preferred language for learning content. Synced with General settings."
            htmlFor="settings-learning-language"
            control={
              <SelectDropdown
                id="settings-learning-language"
                ariaLabel="Learning language"
                value={language}
                options={options.languages}
                onChange={onChangeLanguage}
                className="w-full sm:w-56"
              />
            }
          />
        </div>
      </section>

      {/* 3. Current Active Learning Context (Read-Only) */}
      <section
        aria-labelledby="settings-active-context-heading"
        className="flex flex-col gap-3 border-t border-border pt-6"
      >
        <div>
          <h3
            id="settings-active-context-heading"
            className="type-small font-semibold text-ink"
          >
            Current Active Learning Context
          </h3>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Your currently selected learning path and subject across the app.
          </p>
        </div>

        {activePath && activeSubject ? (
          <div className="flex flex-col gap-3 rounded-control border border-brand/25 bg-brand-soft/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
              >
                <Layers className="h-icon-sm w-icon-sm" strokeWidth={1.85} />
              </span>
              <div className="min-w-0">
                <p className="truncate type-small font-semibold text-ink">
                  {activePath.name} / {activeSubject.name}
                </p>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  Learning Path &bull; Subject (Read-only)
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center rounded-pill bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text">
              Active
            </span>
          </div>
        ) : (
          <div className="rounded-control border border-border bg-canvas/50 p-4">
            <p className="type-small font-medium text-ink-secondary">
              Select a learning path and subject to begin learning.
            </p>
          </div>
        )}
      </section>

      {/* 4. Existing Study Preferences */}
      <section
        aria-labelledby="settings-study-options-heading"
        className="flex flex-col gap-3 border-t border-border pt-6"
      >
        <div>
          <h3
            id="settings-study-options-heading"
            className="type-small font-semibold text-ink"
          >
            Study Preferences
          </h3>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Configure your daily study goal and revision helpers.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <SettingsPreferenceRow
            icon={<Clock className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="info"
            title="Daily Study Target"
            description="Set a realistic daily goal to track steady interview preparation."
            htmlFor="settings-learning-goal"
            control={
              <SelectDropdown
                id="settings-learning-goal"
                ariaLabel="Daily study target"
                value={learning.dailyGoalMinutes}
                options={options.dailyGoals}
                onChange={(next: SettingsDailyGoal) =>
                  onUpdateLearning({dailyGoalMinutes: next})
                }
                className="w-full sm:w-56"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<Sparkles className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="warning"
            title="Show Inline Concept Hints"
            description="Display quick intuition notes alongside lesson code examples."
            htmlFor="settings-learning-hints"
            control={
              <ToggleSwitch
                id="settings-learning-hints"
                checked={learning.hinglishCodeHints}
                onChange={(checked) =>
                  onUpdateLearning({hinglishCodeHints: checked})
                }
                ariaLabel="Toggle inline concept hints"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<BookmarkCheck className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="success"
            title="Auto-Add Weak Topics to Revision"
            description="Automatically flag low-scoring practice topics inside Quick Revision."
            htmlFor="settings-learning-weak"
            control={
              <ToggleSwitch
                id="settings-learning-weak"
                checked={learning.autoBookmarkWeakTopics}
                onChange={(checked) =>
                  onUpdateLearning({autoBookmarkWeakTopics: checked})
                }
                ariaLabel="Toggle auto-add weak topics to revision"
              />
            }
          />
        </div>
      </section>
    </div>
  );
}
