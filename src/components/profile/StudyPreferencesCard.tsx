'use client';

import {
  Bell,
  BookOpen,
  Languages,
  Moon,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import {useTheme, type Theme} from '@/components/ThemeProvider';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  SelectDropdown,
  type SelectDropdownOption,
} from '@/components/ui/SelectDropdown';
import type {
  StudyLanguagePreference,
  StudyLevelPreference,
  StudyPreferencesState,
} from '@/types/profile';

interface StudyPreferencesCardProps {
  preferences: StudyPreferencesState;
  onChangePreferences: (next: StudyPreferencesState, changedLabel: string) => void;
  subjectOptions?: SelectDropdownOption<string>[];
}

const THEME_OPTIONS: SelectDropdownOption<Theme>[] = [
  {value: 'light', label: 'Light'},
  {value: 'dark', label: 'Dark'},
];

const LANGUAGE_OPTIONS: SelectDropdownOption<StudyLanguagePreference>[] = [
  {value: 'english', label: 'English'},
  {value: 'hinglish', label: 'Hinglish'},
];

const FALLBACK_SUBJECT_OPTIONS: SelectDropdownOption<string>[] = [
  {value: 'subject-002', label: 'JavaScript'},
];

const LEVEL_OPTIONS: SelectDropdownOption<StudyLevelPreference>[] = [
  {value: 'beginner', label: 'Beginner'},
  {value: 'intermediate', label: 'Intermediate', badge: 'Soon'},
  {value: 'advanced', label: 'Advanced', badge: 'Soon'},
];

export function StudyPreferencesCard({
  preferences,
  onChangePreferences,
  subjectOptions,
}: StudyPreferencesCardProps) {
  const {theme, mounted, setTheme} = useTheme();
  const activeThemeValue: Theme = mounted ? theme : 'light';
  const resolvedSubjectOptions =
    subjectOptions && subjectOptions.length > 0
      ? subjectOptions
      : FALLBACK_SUBJECT_OPTIONS;
  const selectedSubjectValue = resolvedSubjectOptions.some(
    (opt) => opt.value === preferences.defaultSubject,
  )
    ? preferences.defaultSubject
    : resolvedSubjectOptions[0].value;

  return (
    <DashboardCard
      title="Study Preferences"
      icon={<SlidersHorizontal className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="flex flex-col divide-y divide-border/80">
        {/* Study Reminders Switch */}
        <div className="flex items-center justify-between gap-3 py-3 first:pt-0">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-warning-soft text-warning-text"
            >
              <Bell className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>
            <span className="type-small font-medium text-ink">
              Study Reminders
            </span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.studyReminders}
            aria-label="Toggle study reminders"
            onClick={() =>
              onChangePreferences(
                {...preferences, studyReminders: !preferences.studyReminders},
                'Study Reminders',
              )
            }
            className={[
              'relative inline-flex h-7 w-12 shrink-0 items-center rounded-pill border transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              preferences.studyReminders
                ? 'border-brand bg-brand'
                : 'border-border bg-canvas',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'inline-block h-5 w-5 rounded-pill bg-surface shadow-header transition-transform duration-200 ease-out',
                preferences.studyReminders ? 'translate-x-6' : 'translate-x-0.5',
              ].join(' ')}
            />
          </button>
        </div>

        {/* Theme Selector (Wired Live to ThemeProvider) */}
        <div className="flex items-center justify-between gap-3 py-3">
          <label
            htmlFor="pref-theme"
            className="flex min-w-0 items-center gap-3 type-small font-medium text-ink cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-info-bg text-info-text"
            >
              <Moon className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>
            <span>Theme</span>
          </label>

          <SelectDropdown
            id="pref-theme"
            ariaLabel="Theme preference"
            value={activeThemeValue}
            options={THEME_OPTIONS}
            onChange={(nextTheme) => setTheme(nextTheme)}
            className="w-44 shrink-0"
          />
        </div>

        {/* Language Preference */}
        <div className="flex items-center justify-between gap-3 py-3">
          <label
            htmlFor="pref-language"
            className="flex min-w-0 items-center gap-3 type-small font-medium text-ink cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-secondary-soft text-brand-secondary-text"
            >
              <Languages className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>
            <span>Language</span>
          </label>

          <SelectDropdown
            id="pref-language"
            ariaLabel="Language preference"
            value={preferences.language}
            options={LANGUAGE_OPTIONS}
            onChange={(nextLanguage) =>
              onChangePreferences(
                {...preferences, language: nextLanguage},
                'Language',
              )
            }
            className="w-44 shrink-0"
          />
        </div>

        {/* Default Topic / Subject */}
        <div className="flex items-center justify-between gap-3 py-3">
          <label
            htmlFor="pref-subject"
            className="flex min-w-0 items-center gap-3 type-small font-medium text-ink cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
            >
              <BookOpen className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>
            <span>Default Topic</span>
          </label>

          <SelectDropdown
            id="pref-subject"
            ariaLabel="Default topic preference"
            value={selectedSubjectValue}
            options={resolvedSubjectOptions}
            onChange={(nextSubject) =>
              onChangePreferences(
                {...preferences, defaultSubject: nextSubject},
                'Default Topic',
              )
            }
            className="w-44 shrink-0"
          />
        </div>

        {/* Question / Learning Level (Independent of Experience) */}
        <div className="flex items-center justify-between gap-3 pt-3">
          <label
            htmlFor="pref-level"
            className="flex min-w-0 items-center gap-3 type-small font-medium text-ink cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-accent-soft text-brand-accent-text"
            >
              <Zap className="h-icon-sm w-icon-sm" strokeWidth={1.75} />
            </span>
            <span>Question Level</span>
          </label>

          <SelectDropdown
            id="pref-level"
            ariaLabel="Question level preference"
            value={preferences.questionLevel}
            options={LEVEL_OPTIONS}
            onChange={(nextLevel) =>
              onChangePreferences(
                {...preferences, questionLevel: nextLevel},
                'Question Level',
              )
            }
            className="w-44 shrink-0"
          />
        </div>
      </div>
    </DashboardCard>
  );
}
