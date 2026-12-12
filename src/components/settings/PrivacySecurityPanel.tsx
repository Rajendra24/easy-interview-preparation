'use client';

import {
  Download,
  EyeOff,
  KeyRound,
  Lock,
  MonitorCheck,
  Shield,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {ToggleSwitch} from '@/components/ui/ToggleSwitch';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import type {
  PrivacySecuritySettingsState,
  SettingsActivityVisibility,
  SettingsOptionsCatalog,
} from '@/types/settings';

interface PrivacySecurityPanelProps {
  privacy: PrivacySecuritySettingsState;
  options: SettingsOptionsCatalog;
  onUpdatePrivacy: (patch: Partial<PrivacySecuritySettingsState>) => void;
  onPlaceholderAction: (message: string) => void;
}

export function PrivacySecurityPanel({
  privacy,
  options,
  onUpdatePrivacy,
  onPlaceholderAction,
}: PrivacySecurityPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
          <Shield className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div>
          <h2 className="type-h4 text-ink">Privacy &amp; Security</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Manage login security controls, learning visibility, and personal data options.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <SettingsPreferenceRow
          icon={<KeyRound className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="brand"
          title="Password & Login Credentials"
          description="Review or update your password from the Profile security section."
          control={
            <ButtonLink href="/profile" variant="secondary">
              Open Profile
            </ButtonLink>
          }
        />

        <SettingsPreferenceRow
          icon={<EyeOff className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="info"
          title="Learning Activity Visibility"
          description="Control who can view your topic progress and test history."
          htmlFor="settings-privacy-visibility"
          control={
            <SelectDropdown
              id="settings-privacy-visibility"
              ariaLabel="Learning activity visibility"
              value={privacy.activityVisibility}
              options={options.visibilityOptions}
              onChange={(next: SettingsActivityVisibility) =>
                onUpdatePrivacy({activityVisibility: next})
              }
              className="w-full sm:w-52"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<MonitorCheck className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="success"
          title="Keep Me Signed In on This Browser"
          description="Stay signed in on trusted personal devices between study sessions."
          htmlFor="settings-privacy-session"
          control={
            <ToggleSwitch
              id="settings-privacy-session"
              checked={privacy.rememberDeviceSession}
              onChange={(checked) =>
                onUpdatePrivacy({rememberDeviceSession: checked})
              }
              ariaLabel="Toggle keep me signed in on this browser"
            />
          }
        />

        <SettingsPreferenceRow
          icon={<Lock className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="warning"
          title="Two-Factor Authentication (2FA)"
          description="Add an extra verification step when signing in to your account."
          badge="Coming Soon"
          control={
            <Button type="button" variant="secondary" disabled>
              Not Available Yet
            </Button>
          }
        />

        <SettingsPreferenceRow
          icon={<Download className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="secondary"
          title="Export Learning Data"
          description="Download a summary of your completed lessons and practice scores."
          badge="Coming Soon"
          control={
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                onPlaceholderAction(
                  'Learning data export will be available once backend account storage is connected.',
                )
              }
            >
              Request Export
            </Button>
          }
        />
      </div>
    </div>
  );
}
