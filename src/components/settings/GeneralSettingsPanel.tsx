'use client';

import {
  BarChart3,
  Bell,
  Calendar,
  Globe,
  Lightbulb,
  Palette,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';
import type {ThemePreference} from '@/components/ThemeProvider';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import {ThemeModeSelector} from '@/components/settings/ThemeModeSelector';
import type {
  GeneralSettingsState,
  NotificationSettingsState,
  SettingsDateFormat,
  SettingsLanguage,
  SettingsOptionsCatalog,
} from '@/types/settings';

interface GeneralSettingsPanelProps {
  general: GeneralSettingsState;
  notifications: NotificationSettingsState;
  options: SettingsOptionsCatalog;
  onChangeTheme: (theme: ThemePreference) => void;
  onChangeLanguage: (language: SettingsLanguage) => void;
  onChangeDateFormat: (dateFormat: SettingsDateFormat) => void;
  onToggleNotification: (
    key: 'studyReminders' | 'learningTipsUpdates' | 'testPerformanceAlerts',
    checked: boolean,
  ) => void;
}

export function GeneralSettingsPanel({
  general,
  notifications,
  options,
  onChangeTheme,
  onChangeLanguage,
  onChangeDateFormat,
  onToggleNotification,
}: GeneralSettingsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* General Settings Block */}
      <div>
        <div className="mb-4 flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <Settings className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div>
            <h2 className="type-h4 text-ink">General Settings</h2>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Manage the basic settings of your application.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <SettingsPreferenceRow
            icon={<Palette className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="brand"
            title="App Theme"
            description="Choose your preferred app appearance."
            control={
              <ThemeModeSelector
                value={general.themePreference}
                onChange={onChangeTheme}
              />
            }
          />

          <SettingsPreferenceRow
            icon={<Globe className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="info"
            title="Language"
            description="Select your preferred learning language."
            htmlFor="settings-general-language"
            control={
              <SelectDropdown
                id="settings-general-language"
                ariaLabel="Preferred learning language"
                value={general.language}
                options={options.languages}
                onChange={onChangeLanguage}
                className="w-full sm:w-56"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<Calendar className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="secondary"
            title="Date & Time Format"
            description="Choose how dates and time are displayed."
            htmlFor="settings-date-format"
            control={
              <SelectDropdown
                id="settings-date-format"
                ariaLabel="Date and time format"
                value={general.dateFormat}
                options={options.dateFormats}
                onChange={onChangeDateFormat}
                className="w-full sm:w-56"
              />
            }
          />
        </div>
      </div>

      {/* Quick Preferences Block */}
      <div className="border-t border-border pt-6">
        <div className="mb-4 flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 text-brand"
          >
            <SlidersHorizontal className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div>
            <h3 className="type-h4 text-ink">Quick Preferences</h3>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Set your common learning and notification preferences.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <SettingsPreferenceRow
            icon={<Bell className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="warning"
            title="Study Reminders"
            description="Get reminders to keep your learning on track."
            htmlFor="settings-quick-reminders"
            control={
              <ToggleSwitch
                id="settings-quick-reminders"
                checked={notifications.studyReminders}
                onChange={(checked) =>
                  onToggleNotification('studyReminders', checked)
                }
                ariaLabel="Toggle study reminders"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<Lightbulb className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="accent"
            title="Learning Tips & Updates"
            description="Receive tips, new content, and important updates."
            htmlFor="settings-quick-tips"
            control={
              <ToggleSwitch
                id="settings-quick-tips"
                checked={notifications.learningTipsUpdates}
                onChange={(checked) =>
                  onToggleNotification('learningTipsUpdates', checked)
                }
                ariaLabel="Toggle learning tips and updates"
              />
            }
          />

          <SettingsPreferenceRow
            icon={<BarChart3 className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
            iconTone="brand"
            title="Test & Performance Alerts"
            description="Get notified about test results and performance progress."
            htmlFor="settings-quick-alerts"
            control={
              <ToggleSwitch
                id="settings-quick-alerts"
                checked={notifications.testPerformanceAlerts}
                onChange={(checked) =>
                  onToggleNotification('testPerformanceAlerts', checked)
                }
                ariaLabel="Toggle test and performance alerts"
              />
            }
          />
        </div>
      </div>
    </div>
  );
}
