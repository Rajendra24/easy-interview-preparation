'use client';

import {
  BookmarkCheck,
  BookOpen,
  Clock,
  Info,
  Languages,
  Sparkles,
  Zap,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import type {
  LearningSettingsState,
  SettingsDailyGoal,
  SettingsDifficultyLevel,
  SettingsLanguage,
  SettingsOptionsCatalog,
  SettingsSubjectId,
} from '@/types/settings';

interface LearningSettingsPanelProps {
  language: SettingsLanguage;
  learning: LearningSettingsState;
  options: SettingsOptionsCatalog;
  onChangeLanguage: (language: SettingsLanguage) => void;
  onUpdateLearning: (patch: Partial<LearningSettingsState>) => void;
}

export function LearningSettingsPanel({
  language,
  learning,
  options,
  onChangeLanguage,
  onUpdateLearning,
}: LearningSettingsPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
          <BookOpen className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div>
          <h2 className="type-h4 text-ink">Learning Preferences</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Configure your study language, subject track, difficulty level, and revision helpers.
          </p>
        </div>
      </div>

      {/* MVP v1 Track Independence Note */}
      <div className="flex items-start gap-2.5 rounded-control border border-border bg-info-bg/70 p-3.5 text-info-text">
        <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
        <p className="type-caption text-ink-secondary">
          <span className="font-semibold text-ink">JavaScript Beginner</span> is
          currently active in MVP v1 with English and Hinglish explanations. Your
          chosen difficulty preference stays completely independent of your user
          type and professional experience.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <SettingsPreferenceRow
          icon={<Languages className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="secondary"
          title="Explanation Language"
          description="Switch between clear English and conversational Hinglish lessons."
          htmlFor="settings-learning-language"
          control={
            <SelectDropdown
              id="settings-learning-language"
              ariaLabel="Explanation language"
              value={language}
              options={options.languages}
              onChange={onChangeLanguage}
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<BookOpen className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="brand"
          title="Default Subject Track"
          description="Select your primary interview preparation subject."
          htmlFor="settings-learning-subject"
          control={
            <SelectDropdown
              id="settings-learning-subject"
              ariaLabel="Default subject track"
              value={learning.activeSubject}
              options={options.subjects}
              onChange={(next: SettingsSubjectId) =>
                onUpdateLearning({activeSubject: next})
              }
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Zap className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="accent"
          title="Preferred Difficulty Level"
          description="Beginner is live now; Intermediate and Advanced tracks are coming soon."
          htmlFor="settings-learning-difficulty"
          control={
            <SelectDropdown
              id="settings-learning-difficulty"
              ariaLabel="Preferred difficulty level"
              value={learning.difficultyLevel}
              options={options.difficultyLevels}
              onChange={(next: SettingsDifficultyLevel) =>
                onUpdateLearning({difficultyLevel: next})
              }
              className="w-full sm:w-52"
            />
          }
        />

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
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Sparkles className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="warning"
          title="Show Inline Concept Hints"
          description="Display quick intuition notes alongside JavaScript code examples."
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
    </div>
  );
}
