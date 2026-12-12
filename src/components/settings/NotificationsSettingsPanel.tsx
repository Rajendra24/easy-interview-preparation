'use client';

import {
  BarChart3,
  Bell,
  Clock,
  Lightbulb,
  Mail,
  Smartphone,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import type {
  NotificationSettingsState,
  SettingsDigestFrequency,
  SettingsOptionsCatalog,
  SettingsReminderWindow,
} from '@/types/settings';

interface NotificationsSettingsPanelProps {
  notifications: NotificationSettingsState;
  options: SettingsOptionsCatalog;
  onUpdateNotifications: (patch: Partial<NotificationSettingsState>) => void;
}

export function NotificationsSettingsPanel({
  notifications,
  options,
  onUpdateNotifications,
}: NotificationsSettingsPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
          <Bell className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div>
          <h2 className="type-h4 text-ink">Notifications</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Choose which study reminders, progress alerts, and summaries you want to receive.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <SettingsPreferenceRow
          icon={<Bell className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="warning"
          title="Study Reminders"
          description="Daily nudges to help you stay consistent with your JavaScript study plan."
          htmlFor="settings-notif-reminders"
          control={
            <ToggleSwitch
              id="settings-notif-reminders"
              checked={notifications.studyReminders}
              onChange={(checked) =>
                onUpdateNotifications({studyReminders: checked})
              }
              ariaLabel="Toggle study reminders"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Lightbulb className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="accent"
          title="Learning Tips & Updates"
          description="Receive interview preparation tips, new question sets, and curriculum updates."
          htmlFor="settings-notif-tips"
          control={
            <ToggleSwitch
              id="settings-notif-tips"
              checked={notifications.learningTipsUpdates}
              onChange={(checked) =>
                onUpdateNotifications({learningTipsUpdates: checked})
              }
              ariaLabel="Toggle learning tips and updates"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<BarChart3 className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="brand"
          title="Test & Performance Alerts"
          description="Stay updated on practice test scores, weak area flags, and milestone badges."
          htmlFor="settings-notif-alerts"
          control={
            <ToggleSwitch
              id="settings-notif-alerts"
              checked={notifications.testPerformanceAlerts}
              onChange={(checked) =>
                onUpdateNotifications({testPerformanceAlerts: checked})
              }
              ariaLabel="Toggle test and performance alerts"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Mail className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="info"
          title="Email Progress Digest"
          description="Choose how frequently you want a recap of your study progress."
          htmlFor="settings-notif-digest"
          control={
            <SelectDropdown
              id="settings-notif-digest"
              ariaLabel="Email progress digest frequency"
              value={notifications.emailDigest}
              options={options.digestFrequencies}
              onChange={(next: SettingsDigestFrequency) =>
                onUpdateNotifications({emailDigest: next})
              }
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Clock className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="secondary"
          title="Preferred Reminder Time"
          description="Pick the best time of day for study reminders."
          htmlFor="settings-notif-window"
          control={
            <SelectDropdown
              id="settings-notif-window"
              ariaLabel="Preferred reminder time"
              value={notifications.reminderWindow}
              options={options.reminderWindows}
              onChange={(next: SettingsReminderWindow) =>
                onUpdateNotifications({reminderWindow: next})
              }
              disabled={!notifications.studyReminders}
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Smartphone className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="info"
          title="Browser & Mobile Push Alerts"
          description="Instant push notifications for scheduled mock interviews and streaks."
          badge="Coming Soon"
          control={
            <ToggleSwitch
              checked={false}
              disabled
              onChange={() => {}}
              ariaLabel="Browser push alerts coming soon"
            />
          }
        />
      </div>
    </div>
  );
}
