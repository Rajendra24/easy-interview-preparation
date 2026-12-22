'use client';

import {
  AlertTriangle,
  Bell,
  Info,
  Layers,
  Monitor,
  Moon,
  Palette,
  Settings,
  Sun,
} from 'lucide-react';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {
  ADMIN_CONTENT_STATUS_OPTIONS,
  ADMIN_DATE_FORMAT_OPTIONS,
  ADMIN_LANGUAGE_OPTIONS,
  ADMIN_QUESTION_DIFFICULTY_OPTIONS,
  ADMIN_REVIEW_REMINDER_OPTIONS,
  ADMIN_TIMEZONE_OPTIONS,
  formatDatePreview,
  optionToReviewReminderDays,
  reviewReminderDaysToOption,
} from '@/data/adminSettings';
import type {
  AdminAppearanceSettings,
  AdminContentReviewSettings,
  AdminGeneralSettings,
  AdminNotificationSettings,
  AdminSettingsValidationErrors,
  AdminTheme,
} from '@/types/adminSettings';

function SettingsInfoTooltip({label, text}: {label: string; text: string}) {
  return (
    <span className="group relative inline-flex items-center">
      <button
        type="button"
        aria-label={label}
        className="inline-flex h-5 w-5 items-center justify-center rounded-pill text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-help"
      >
        <Info className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-60 -translate-x-1/2 rounded-control border border-border bg-surface px-3 py-2 type-caption font-normal text-ink-secondary shadow-card group-hover:block group-focus-within:block"
      >
        {text}
      </span>
    </span>
  );
}

interface GeneralSettingsCardProps {
  general: AdminGeneralSettings;
  errors: AdminSettingsValidationErrors;
  compact?: boolean;
  onChange: (updater: (prev: AdminGeneralSettings) => AdminGeneralSettings) => void;
}

export function GeneralSettingsCard({
  general,
  errors,
  compact = false,
  onChange,
}: GeneralSettingsCardProps) {
  return (
    <section
      id="settings-general"
      aria-labelledby="settings-general-heading"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
        <Settings className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
        <h2
          id="settings-general-heading"
          className="type-h3 font-bold text-ink"
        >
          General Settings
        </h2>
      </div>

      <div className={`mt-4 grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-3.5' : 'gap-4'}`}>
        {/* Platform Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-platform-name"
            className="type-small font-semibold text-ink"
          >
            Platform Name <span className="text-error">*</span>
          </label>
          <input
            id="admin-platform-name"
            type="text"
            value={general.platformName}
            maxLength={100}
            aria-invalid={Boolean(errors.platformName)}
            aria-describedby={
              errors.platformName ? 'admin-platform-name-error' : undefined
            }
            onChange={(event) =>
              onChange((prev) => ({
                ...prev,
                platformName: event.target.value,
              }))
            }
            placeholder="Easy Interview Preparation"
            className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              errors.platformName
                ? 'border-error'
                : 'border-border hover:border-brand/50'
            }`}
          />
          {errors.platformName && (
            <p
              id="admin-platform-name-error"
              role="alert"
              className="type-caption font-medium text-error-text"
            >
              {errors.platformName}
            </p>
          )}
        </div>

        {/* Support Email */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-support-email"
            className="type-small font-semibold text-ink"
          >
            Support Email <span className="text-error">*</span>
          </label>
          <input
            id="admin-support-email"
            type="email"
            value={general.supportEmail}
            maxLength={254}
            aria-invalid={Boolean(errors.supportEmail)}
            aria-describedby={
              errors.supportEmail ? 'admin-support-email-error' : undefined
            }
            onChange={(event) =>
              onChange((prev) => ({
                ...prev,
                supportEmail: event.target.value,
              }))
            }
            placeholder="support@easyinterview.com"
            className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              errors.supportEmail
                ? 'border-error'
                : 'border-border hover:border-brand/50'
            }`}
          />
          {errors.supportEmail && (
            <p
              id="admin-support-email-error"
              role="alert"
              className="type-caption font-medium text-error-text"
            >
              {errors.supportEmail}
            </p>
          )}
        </div>

        {/* Default Language */}
        <div className="flex flex-col gap-1.5">
          <span
            id="admin-default-language-label"
            className="type-small font-semibold text-ink"
          >
            Default Language
          </span>
          <SelectDropdown
            id="admin-default-language"
            ariaLabelledBy="admin-default-language-label"
            value={general.defaultLanguage}
            options={ADMIN_LANGUAGE_OPTIONS}
            align="left"
            className="w-full"
            onChange={(nextLanguage) =>
              onChange((prev) => ({
                ...prev,
                defaultLanguage: nextLanguage,
              }))
            }
          />
          {general.defaultLanguage !== 'english' && (
            <p className="type-caption text-ink-muted">
              UI preference only — interface copy remains English in this UI-first phase.
            </p>
          )}
          {errors.defaultLanguage && (
            <p role="alert" className="type-caption font-medium text-error-text">
              {errors.defaultLanguage}
            </p>
          )}
        </div>

        {/* Time Zone */}
        <div className="flex flex-col gap-1.5">
          <span
            id="admin-timezone-label"
            className="type-small font-semibold text-ink"
          >
            Time Zone
          </span>
          <SelectDropdown
            id="admin-timezone"
            ariaLabelledBy="admin-timezone-label"
            value={general.timeZone}
            options={ADMIN_TIMEZONE_OPTIONS}
            align="left"
            className="w-full"
            onChange={(nextTimeZone) =>
              onChange((prev) => ({
                ...prev,
                timeZone: nextTimeZone,
              }))
            }
          />
          {errors.timeZone && (
            <p role="alert" className="type-caption font-medium text-error-text">
              {errors.timeZone}
            </p>
          )}
        </div>

        {/* Date Format */}
        <div className="flex flex-col gap-1.5">
          <span
            id="admin-date-format-label"
            className="type-small font-semibold text-ink"
          >
            Date Format
          </span>
          <SelectDropdown
            id="admin-date-format"
            ariaLabelledBy="admin-date-format-label"
            value={general.dateFormat}
            options={ADMIN_DATE_FORMAT_OPTIONS}
            align="left"
            className="w-full"
            onChange={(nextFormat) =>
              onChange((prev) => ({
                ...prev,
                dateFormat: nextFormat,
              }))
            }
          />
          <p className="type-caption text-ink-muted">
            Preview:{' '}
            <span className="font-mono text-ink-secondary">
              {formatDatePreview(general.dateFormat)}
            </span>
          </p>
          {errors.dateFormat && (
            <p role="alert" className="type-caption font-medium text-error-text">
              {errors.dateFormat}
            </p>
          )}
        </div>
      </div>

      {/* Platform Description */}
      <div className={compact ? 'mt-3.5' : 'mt-4'}>
        <label
          htmlFor="admin-platform-description"
          className="type-small font-semibold text-ink"
        >
          Platform Description
        </label>
        <textarea
          id="admin-platform-description"
          rows={3}
          maxLength={500}
          value={general.platformDescription}
          aria-invalid={Boolean(errors.platformDescription)}
          aria-describedby="admin-platform-description-count"
          onChange={(event) =>
            onChange((prev) => ({
              ...prev,
              platformDescription: event.target.value.slice(0, 500),
            }))
          }
          placeholder="Describe your interview preparation platform..."
          className={`mt-1.5 w-full resize-y rounded-control border bg-canvas px-3.5 py-2.5 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
            errors.platformDescription
              ? 'border-error'
              : 'border-border hover:border-brand/50'
          }`}
        />
        <div className="mt-1 flex items-center justify-between gap-2">
          {errors.platformDescription ? (
            <p role="alert" className="type-caption font-medium text-error-text">
              {errors.platformDescription}
            </p>
          ) : (
            <span className="type-caption text-ink-muted">
              Shown in administrative metadata previews only.
            </span>
          )}
          <span
            id="admin-platform-description-count"
            className="shrink-0 font-mono type-caption text-ink-muted tabular-nums"
          >
            {general.platformDescription.length} / 500
          </span>
        </div>
      </div>

      {/* Maintenance Mode */}
      <div className="mt-4 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <label
              htmlFor="admin-maintenance-mode"
              className="type-small font-semibold text-ink cursor-pointer"
            >
              Maintenance Mode
            </label>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Temporarily disable learner access to the platform for maintenance or updates.
            </p>
          </div>
          <ToggleSwitch
            id="admin-maintenance-mode"
            checked={general.maintenanceMode}
            ariaLabel="Toggle maintenance mode"
            onChange={(checked) =>
              onChange((prev) => ({
                ...prev,
                maintenanceMode: checked,
              }))
            }
          />
        </div>

        {general.maintenanceMode && (
          <div
            role="status"
            className="mt-3 flex items-start gap-2.5 rounded-control border border-warning/35 bg-warning-bg px-3.5 py-2.5"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-warning-text"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p className="type-caption font-medium text-warning-text">
              Maintenance Mode is a demo setting in the current UI-first phase. Learner access will not be affected.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

interface ContentReviewPreferencesCardProps {
  contentReview: AdminContentReviewSettings;
  errors: AdminSettingsValidationErrors;
  compact?: boolean;
  onChange: (
    updater: (prev: AdminContentReviewSettings) => AdminContentReviewSettings,
  ) => void;
}

export function ContentReviewPreferencesCard({
  contentReview,
  errors,
  compact = false,
  onChange,
}: ContentReviewPreferencesCardProps) {
  return (
    <section
      id="settings-content-review"
      aria-labelledby="settings-content-review-heading"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
        <Layers className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
        <h2
          id="settings-content-review-heading"
          className="type-h3 font-bold text-ink"
        >
          Content &amp; Review Preferences
        </h2>
      </div>

      <div className={`mt-4 flex flex-col ${compact ? 'gap-3.5' : 'gap-4'}`}>
        {/* Default Content Status */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span
            id="admin-default-content-status-label"
            className="type-small font-semibold text-ink"
          >
            Default Content Status
          </span>
          <div className="w-full sm:w-56">
            <SelectDropdown
              id="admin-default-content-status"
              ariaLabelledBy="admin-default-content-status-label"
              value={contentReview.defaultContentStatus}
              options={ADMIN_CONTENT_STATUS_OPTIONS}
              align="right"
              className="w-full"
              onChange={(nextStatus) =>
                onChange((prev) => ({
                  ...prev,
                  defaultContentStatus: nextStatus,
                }))
              }
            />
            {errors.defaultContentStatus && (
              <p role="alert" className="mt-1 type-caption font-medium text-error-text">
                {errors.defaultContentStatus}
              </p>
            )}
          </div>
        </div>

        {/* Require Approval Before Publishing */}
        <div className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="admin-require-approval"
                className="type-small font-semibold text-ink cursor-pointer"
              >
                Require Approval Before Publishing
              </label>
              <SettingsInfoTooltip
                label="About Require Approval Before Publishing"
                text="UI preference preview only. Enforces editorial sign-off prior to learner publication when backend rules are connected."
              />
            </div>
            <p className="mt-0.5 type-caption text-ink-secondary">
              All new or imported content must be reviewed and approved before publishing.
            </p>
          </div>
          <ToggleSwitch
            id="admin-require-approval"
            checked={contentReview.requireApprovalBeforePublishing}
            ariaLabel="Toggle require approval before publishing"
            onChange={(checked) =>
              onChange((prev) => ({
                ...prev,
                requireApprovalBeforePublishing: checked,
              }))
            }
          />
        </div>

        {/* Auto-assign Reviews */}
        <div className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="admin-auto-assign-reviews"
                className="type-small font-semibold text-ink cursor-pointer"
              >
                Auto-assign Reviews
              </label>
              <SettingsInfoTooltip
                label="About Auto-assign Reviews"
                text="UI preference only. No automatic reviewer assignment algorithm runs in this UI-first phase."
              />
            </div>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Automatically assign new submissions to an available reviewer.
            </p>
          </div>
          <ToggleSwitch
            id="admin-auto-assign-reviews"
            checked={contentReview.autoAssignReviews}
            ariaLabel="Toggle auto-assign reviews"
            onChange={(checked) =>
              onChange((prev) => ({
                ...prev,
                autoAssignReviews: checked,
              }))
            }
          />
        </div>

        {/* Review Reminder */}
        <div className="flex flex-col gap-2 border-t border-border pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5">
            <span
              id="admin-review-reminder-label"
              className="type-small font-semibold text-ink"
            >
              Review Reminder
            </span>
            <SettingsInfoTooltip
              label="About Review Reminder"
              text="Mock interval preference only. No background jobs or email reminders are scheduled."
            />
          </div>
          <div className="w-full sm:w-56">
            <SelectDropdown
              id="admin-review-reminder"
              ariaLabelledBy="admin-review-reminder-label"
              value={reviewReminderDaysToOption(
                contentReview.reviewReminderDays,
              )}
              options={ADMIN_REVIEW_REMINDER_OPTIONS}
              align="right"
              className="w-full"
              onChange={(option) =>
                onChange((prev) => ({
                  ...prev,
                  reviewReminderDays: optionToReviewReminderDays(option),
                }))
              }
            />
            {errors.reviewReminderDays && (
              <p role="alert" className="mt-1 type-caption font-medium text-error-text">
                {errors.reviewReminderDays}
              </p>
            )}
          </div>
        </div>

        {/* Default Question Difficulty */}
        <div className="flex flex-col gap-2 border-t border-border pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <span
            id="admin-question-difficulty-label"
            className="type-small font-semibold text-ink"
          >
            Default Question Difficulty
          </span>
          <div className="w-full sm:w-56">
            <SelectDropdown
              id="admin-question-difficulty"
              ariaLabelledBy="admin-question-difficulty-label"
              value={contentReview.defaultQuestionDifficulty}
              options={ADMIN_QUESTION_DIFFICULTY_OPTIONS}
              align="right"
              className="w-full"
              onChange={(nextDifficulty) =>
                onChange((prev) => ({
                  ...prev,
                  defaultQuestionDifficulty: nextDifficulty,
                }))
              }
            />
            {errors.defaultQuestionDifficulty && (
              <p role="alert" className="mt-1 type-caption font-medium text-error-text">
                {errors.defaultQuestionDifficulty}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface NotificationsCardProps {
  notifications: AdminNotificationSettings;
  compact?: boolean;
  onChange: (
    updater: (prev: AdminNotificationSettings) => AdminNotificationSettings,
  ) => void;
}

export function NotificationsCard({
  notifications,
  compact = false,
  onChange,
}: NotificationsCardProps) {
  const rows: {
    id: string;
    key: keyof AdminNotificationSettings;
    label: string;
    description: string;
  }[] = [
    {
      id: 'admin-notif-email',
      key: 'emailNotifications',
      label: 'Email Notifications',
      description: 'Receive important admin notifications via email.',
    },
    {
      id: 'admin-notif-submission',
      key: 'newContentSubmission',
      label: 'New Content Submission',
      description: 'Get notified when new content is submitted for review.',
    },
    {
      id: 'admin-notif-decision',
      key: 'reviewDecisionAlerts',
      label: 'Review Decision Alerts',
      description: 'Get notified when content is approved or rejected.',
    },
    {
      id: 'admin-notif-weekly',
      key: 'weeklySummary',
      label: 'Weekly Summary',
      description: 'Receive a weekly summary of content and review activity.',
    },
  ];

  return (
    <section
      id="settings-notifications"
      aria-labelledby="settings-notifications-heading"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
        <Bell className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
        <h2
          id="settings-notifications-heading"
          className="type-h3 font-bold text-ink"
        >
          Notifications
        </h2>
      </div>

      <div className="mt-3 divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0"
          >
            <div className="min-w-0">
              <label
                htmlFor={row.id}
                className="type-small font-semibold text-ink cursor-pointer"
              >
                {row.label}
              </label>
              <p className="mt-0.5 type-caption text-ink-secondary">
                {row.description}
              </p>
            </div>
            <ToggleSwitch
              id={row.id}
              checked={notifications[row.key]}
              ariaLabel={`Toggle ${row.label}`}
              onChange={(checked) =>
                onChange((prev) => ({
                  ...prev,
                  [row.key]: checked,
                }))
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

interface AppearanceCardProps {
  appearance: AdminAppearanceSettings;
  mounted: boolean;
  compact?: boolean;
  onSelectTheme: (theme: AdminTheme) => void;
  onToggleCompactLayout: (compactLayout: boolean) => void;
}

const THEME_OPTIONS: {
  value: AdminTheme;
  label: string;
  icon: typeof Sun;
}[] = [
  {value: 'light', label: 'Light', icon: Sun},
  {value: 'dark', label: 'Dark', icon: Moon},
  {value: 'system', label: 'System', icon: Monitor},
];

export function AppearanceCard({
  appearance,
  mounted,
  compact = false,
  onSelectTheme,
  onToggleCompactLayout,
}: AppearanceCardProps) {
  const activeTheme: AdminTheme = mounted ? appearance.theme : 'light';

  return (
    <section
      id="settings-appearance"
      aria-labelledby="settings-appearance-heading"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
        <Palette className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
        <h2
          id="settings-appearance-heading"
          className="type-h3 font-bold text-ink"
        >
          Appearance
        </h2>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <div>
          <span
            id="admin-theme-group-label"
            className="type-small font-semibold text-ink"
          >
            Admin Theme
          </span>
          <div
            role="radiogroup"
            aria-labelledby="admin-theme-group-label"
            className="mt-2 grid grid-cols-3 rounded-control border border-border bg-canvas p-1"
          >
            {THEME_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = activeTheme === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectTheme(option.value)}
                  className={[
                    'inline-flex min-h-control items-center justify-center gap-1.5 rounded-control px-2.5 py-2 type-small font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                    isSelected
                      ? 'bg-brand text-brand-foreground shadow-header'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 type-caption text-ink-secondary">
            Choose how the admin panel looks for your account.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
          <div className="min-w-0">
            <label
              htmlFor="admin-compact-layout"
              className="type-small font-semibold text-ink cursor-pointer"
            >
              Compact Layout
            </label>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Use a more compact layout with reduced spacing.
            </p>
          </div>
          <ToggleSwitch
            id="admin-compact-layout"
            checked={appearance.compactLayout}
            ariaLabel="Toggle compact layout"
            onChange={onToggleCompactLayout}
          />
        </div>
      </div>
    </section>
  );
}
