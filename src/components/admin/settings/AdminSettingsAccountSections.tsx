'use client';

import {useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Lock,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {ADMIN_PROFILE} from '@/data/adminDashboard';
import {
  ADMIN_SESSION_TIMEOUT_OPTIONS,
  validatePasswordForm,
} from '@/data/adminSettings';
import type {
  AdminPasswordFormState,
  AdminPasswordValidationErrors,
  AdminProfileSettings,
  AdminSecurityPreferenceSettings,
  AdminSettingsValidationErrors,
} from '@/types/adminSettings';

interface AdminProfileSectionProps {
  profile: AdminProfileSettings;
  errors: AdminSettingsValidationErrors;
  compact?: boolean;
  onChange: (updater: (prev: AdminProfileSettings) => AdminProfileSettings) => void;
}

export function AdminProfileSection({
  profile,
  errors,
  compact = false,
  onChange,
}: AdminProfileSectionProps) {
  const displayInitial =
    profile.fullName.trim().charAt(0).toUpperCase() || ADMIN_PROFILE.initial;

  return (
    <section
      id="settings-profile"
      aria-labelledby="settings-profile-heading"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
        <User className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
        <h2 id="settings-profile-heading" className="type-h3 font-bold text-ink">
          Admin Profile
        </h2>
      </div>

      {/* Avatar Header Summary */}
      <div className="mt-4 flex flex-col gap-4 rounded-card-compact border border-border bg-canvas/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-pill bg-brand type-h3 font-bold text-brand-foreground shadow-header"
          >
            {displayInitial}
          </div>
          <div className="min-w-0">
            <p className="truncate type-body font-bold text-ink">
              {profile.fullName.trim() || ADMIN_PROFILE.name}
            </p>
            <p className="truncate type-caption text-ink-secondary">
              {profile.email.trim() || ADMIN_PROFILE.email}
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-3 py-1 type-caption font-semibold text-brand">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{profile.roleLabel}</span>
        </span>
      </div>

      {/* Editable & Read-only Fields */}
      <div className={`mt-4 grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-3.5' : 'gap-4'}`}>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-profile-full-name"
            className="type-small font-semibold text-ink"
          >
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id="admin-profile-full-name"
            type="text"
            value={profile.fullName}
            maxLength={80}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? 'admin-profile-full-name-error' : undefined
            }
            onChange={(event) =>
              onChange((prev) => ({
                ...prev,
                fullName: event.target.value,
              }))
            }
            placeholder="Admin"
            className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              errors.fullName
                ? 'border-error'
                : 'border-border hover:border-brand/50'
            }`}
          />
          {errors.fullName && (
            <p
              id="admin-profile-full-name-error"
              role="alert"
              className="type-caption font-medium text-error-text"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-profile-email"
            className="type-small font-semibold text-ink"
          >
            Email Address <span className="text-error">*</span>
          </label>
          <input
            id="admin-profile-email"
            type="email"
            value={profile.email}
            maxLength={254}
            aria-invalid={Boolean(errors.profileEmail)}
            aria-describedby={
              errors.profileEmail ? 'admin-profile-email-error' : undefined
            }
            onChange={(event) =>
              onChange((prev) => ({
                ...prev,
                email: event.target.value,
              }))
            }
            placeholder="admin@eip.com"
            className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              errors.profileEmail
                ? 'border-error'
                : 'border-border hover:border-brand/50'
            }`}
          />
          {errors.profileEmail && (
            <p
              id="admin-profile-email-error"
              role="alert"
              className="type-caption font-medium text-error-text"
            >
              {errors.profileEmail}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-profile-role"
            className="type-small font-semibold text-ink"
          >
            Admin Role
          </label>
          <div className="relative">
            <input
              id="admin-profile-role"
              type="text"
              readOnly
              disabled
              value={profile.roleLabel}
              aria-readonly="true"
              className="min-h-control w-full cursor-not-allowed rounded-control border border-border bg-subtle/60 px-3.5 py-2 pr-9 type-small font-medium text-ink-secondary"
            />
            <Lock
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </div>
          <p className="type-caption text-ink-muted">
            Read-only role assignment. Role permissions cannot be changed here.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-profile-contact"
            className="type-small font-semibold text-ink"
          >
            Contact Number
          </label>
          <input
            id="admin-profile-contact"
            type="tel"
            value={profile.contactNumber}
            maxLength={20}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={
              errors.contactNumber ? 'admin-profile-contact-error' : undefined
            }
            onChange={(event) =>
              onChange((prev) => ({
                ...prev,
                contactNumber: event.target.value,
              }))
            }
            placeholder="Optional (+91 00000 00000)"
            className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              errors.contactNumber
                ? 'border-error'
                : 'border-border hover:border-brand/50'
            }`}
          />
          {errors.contactNumber && (
            <p
              id="admin-profile-contact-error"
              role="alert"
              className="type-caption font-medium text-error-text"
            >
              {errors.contactNumber}
            </p>
          )}
        </div>
      </div>

      <div className={compact ? 'mt-3.5' : 'mt-4'}>
        <label
          htmlFor="admin-profile-bio"
          className="type-small font-semibold text-ink"
        >
          Profile Description
        </label>
        <textarea
          id="admin-profile-bio"
          rows={3}
          maxLength={300}
          value={profile.bio}
          aria-invalid={Boolean(errors.profileBio)}
          aria-describedby="admin-profile-bio-count"
          onChange={(event) =>
            onChange((prev) => ({
              ...prev,
              bio: event.target.value.slice(0, 300),
            }))
          }
          placeholder="Brief description of your administrative responsibilities..."
          className={`mt-1.5 w-full resize-y rounded-control border bg-canvas px-3.5 py-2.5 type-small text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
            errors.profileBio
              ? 'border-error'
              : 'border-border hover:border-brand/50'
          }`}
        />
        <div className="mt-1 flex items-center justify-between gap-2">
          {errors.profileBio ? (
            <p role="alert" className="type-caption font-medium text-error-text">
              {errors.profileBio}
            </p>
          ) : (
            <span className="type-caption text-ink-muted">
              UI-only admin profile preview. Does not modify real auth records.
            </span>
          )}
          <span
            id="admin-profile-bio-count"
            className="shrink-0 font-mono type-caption text-ink-muted tabular-nums"
          >
            {profile.bio.length} / 300
          </span>
        </div>
      </div>
    </section>
  );
}

interface AdminSecuritySectionProps {
  security: AdminSecurityPreferenceSettings;
  errors: AdminSettingsValidationErrors;
  compact?: boolean;
  onChange: (
    updater: (
      prev: AdminSecurityPreferenceSettings,
    ) => AdminSecurityPreferenceSettings,
  ) => void;
}

const INITIAL_PASSWORD_FORM: AdminPasswordFormState = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

export function AdminSecuritySection({
  security,
  errors,
  compact = false,
  onChange,
}: AdminSecuritySectionProps) {
  const [passwordForm, setPasswordForm] = useState<AdminPasswordFormState>(
    INITIAL_PASSWORD_FORM,
  );
  const [passwordErrors, setPasswordErrors] =
    useState<AdminPasswordValidationErrors>({});
  const [passwordNotice, setPasswordNotice] = useState<string | null>(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validatePasswordForm(passwordForm);
    setPasswordErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPasswordNotice(null);
      return;
    }

    // UI-first rule: never log or persist passwords, and never pretend password changed.
    setPasswordForm(INITIAL_PASSWORD_FORM);
    setPasswordNotice(
      'Password changes are not available in the UI-only demo.',
    );
  }

  return (
    <div id="settings-security" className={`flex flex-col ${compact ? 'gap-4' : 'gap-5'}`}>
      {/* Card 1: Account Security */}
      <section
        aria-labelledby="settings-account-security-heading"
        className={`rounded-card border border-border bg-surface shadow-card ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
          <Shield className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <h2
            id="settings-account-security-heading"
            className="type-h3 font-bold text-ink"
          >
            Account Security
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-control border border-border bg-canvas/60 p-3.5">
            <p className="type-caption text-ink-muted">Authentication Mode</p>
            <p className="mt-1 type-small font-semibold text-ink">
              UI Demo Session
            </p>
          </div>
          <div className="rounded-control border border-border bg-canvas/60 p-3.5">
            <p className="type-caption text-ink-muted">Password Policy</p>
            <p className="mt-1 flex items-center gap-1.5 type-small font-semibold text-success-text">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>8+ Characters</span>
            </p>
          </div>
          <div className="rounded-control border border-border bg-canvas/60 p-3.5">
            <p className="type-caption text-ink-muted">Backend Enforcement</p>
            <p className="mt-1 type-small font-semibold text-ink-secondary">
              UI-Only Preview
            </p>
          </div>
        </div>
      </section>

      {/* Card 2: Password Management */}
      <section
        aria-labelledby="settings-password-heading"
        className={`rounded-card border border-border bg-surface shadow-card ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
          <KeyRound className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <h3 id="settings-password-heading" className="type-h3 font-bold text-ink">
            Password Management
          </h3>
        </div>

        <form onSubmit={handlePasswordSubmit} noValidate className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Current Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-current-password"
                className="type-small font-semibold text-ink"
              >
                Current Password
              </label>
              <div className="relative">
                <input
                  id="admin-current-password"
                  type={showCurrent ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={passwordForm.currentPassword}
                  aria-invalid={Boolean(passwordErrors.currentPassword)}
                  aria-describedby={
                    passwordErrors.currentPassword
                      ? 'admin-current-password-error'
                      : undefined
                  }
                  onChange={(event) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      currentPassword: event.target.value,
                    }))
                  }
                  placeholder="Enter current password"
                  className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 pr-10 type-small text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    passwordErrors.currentPassword
                      ? 'border-error'
                      : 'border-border hover:border-brand/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((prev) => !prev)}
                  aria-label={
                    showCurrent ? 'Hide current password' : 'Show current password'
                  }
                  className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
                >
                  {showCurrent ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <p
                  id="admin-current-password-error"
                  role="alert"
                  className="type-caption font-medium text-error-text"
                >
                  {passwordErrors.currentPassword}
                </p>
              )}
            </div>

            {/* New Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-new-password"
                className="type-small font-semibold text-ink"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="admin-new-password"
                  type={showNew ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={passwordForm.newPassword}
                  aria-invalid={Boolean(passwordErrors.newPassword)}
                  aria-describedby={
                    passwordErrors.newPassword
                      ? 'admin-new-password-error'
                      : undefined
                  }
                  onChange={(event) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      newPassword: event.target.value,
                    }))
                  }
                  placeholder="Min 8 characters"
                  className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 pr-10 type-small text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    passwordErrors.newPassword
                      ? 'border-error'
                      : 'border-border hover:border-brand/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label={showNew ? 'Hide new password' : 'Show new password'}
                  className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
                >
                  {showNew ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.newPassword && (
                <p
                  id="admin-new-password-error"
                  role="alert"
                  className="type-caption font-medium text-error-text"
                >
                  {passwordErrors.newPassword}
                </p>
              )}
            </div>

            {/* Confirm New Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-confirm-password"
                className="type-small font-semibold text-ink"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="admin-confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={passwordForm.confirmPassword}
                  aria-invalid={Boolean(passwordErrors.confirmPassword)}
                  aria-describedby={
                    passwordErrors.confirmPassword
                      ? 'admin-confirm-password-error'
                      : undefined
                  }
                  onChange={(event) =>
                    setPasswordForm((prev) => ({
                      ...prev,
                      confirmPassword: event.target.value,
                    }))
                  }
                  placeholder="Re-enter new password"
                  className={`min-h-control w-full rounded-control border bg-canvas px-3.5 py-2 pr-10 type-small text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    passwordErrors.confirmPassword
                      ? 'border-error'
                      : 'border-border hover:border-brand/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={
                    showConfirm
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
                >
                  {showConfirm ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.confirmPassword && (
                <p
                  id="admin-confirm-password-error"
                  role="alert"
                  className="type-caption font-medium text-error-text"
                >
                  {passwordErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {passwordNotice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-control border border-info/30 bg-info-bg px-3.5 py-2.5"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-info-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <p className="type-caption font-medium text-info-text">
                {passwordNotice}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
            <p className="type-caption text-ink-muted">
              Passwords are never saved in browser storage or mock settings.
            </p>
            <Button type="submit" variant="secondary" size="md">
              Validate &amp; Update Password
            </Button>
          </div>
        </form>
      </section>

      {/* Card 3: Session Preferences */}
      <section
        aria-labelledby="settings-session-heading"
        className={`rounded-card border border-border bg-surface shadow-card ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
          <Lock className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <h3 id="settings-session-heading" className="type-h3 font-bold text-ink">
            Session Preferences
          </h3>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span
                id="admin-session-timeout-label"
                className="type-small font-semibold text-ink"
              >
                Session Timeout
              </span>
              <p className="mt-0.5 type-caption text-ink-secondary">
                Mock preference for inactivity timeout duration.
              </p>
            </div>
            <div className="w-full sm:w-52">
              <SelectDropdown
                id="admin-session-timeout"
                ariaLabelledBy="admin-session-timeout-label"
                value={security.sessionTimeoutMinutes}
                options={ADMIN_SESSION_TIMEOUT_OPTIONS}
                align="right"
                className="w-full"
                onChange={(nextTimeout) =>
                  onChange((prev) => ({
                    ...prev,
                    sessionTimeoutMinutes: nextTimeout,
                  }))
                }
              />
              {errors.sessionTimeoutMinutes && (
                <p role="alert" className="mt-1 type-caption font-medium text-error-text">
                  {errors.sessionTimeoutMinutes}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
            <div className="min-w-0">
              <label
                htmlFor="admin-login-notifications"
                className="type-small font-semibold text-ink cursor-pointer"
              >
                Login Notifications
              </label>
              <p className="mt-0.5 type-caption text-ink-secondary">
                Mock preference for alerting on new admin sign-ins. Does not affect real session expiry.
              </p>
            </div>
            <ToggleSwitch
              id="admin-login-notifications"
              checked={security.loginNotifications}
              ariaLabel="Toggle login notifications"
              onChange={(checked) =>
                onChange((prev) => ({
                  ...prev,
                  loginNotifications: checked,
                }))
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
