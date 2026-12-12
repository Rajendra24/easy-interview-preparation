'use client';

import {
  Briefcase,
  Calendar,
  LogOut,
  Mail,
  ShieldAlert,
  Target,
  User,
  UserCheck,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {SettingsPreferenceRow} from '@/components/settings/SettingsPreferenceRow';
import type {SettingsAccountSummary} from '@/types/settings';

interface AccountSettingsPanelProps {
  account: SettingsAccountSummary;
  onPlaceholderAction: (message: string) => void;
}

export function AccountSettingsPanel({
  account,
  onPlaceholderAction,
}: AccountSettingsPanelProps) {
  const details = [
    {
      label: 'Full Name',
      value: account.fullName,
      icon: <User className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Email Address',
      value: account.email,
      icon: <Mail className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'User Type',
      value: account.userTypeLabel,
      icon: <UserCheck className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Role / Goal',
      value: account.preparationGoal,
      icon: <Target className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Experience (Optional)',
      value: account.experience,
      icon: <Briefcase className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Member Since',
      value: account.joinedDate,
      icon: <Calendar className="h-4 w-4" strokeWidth={1.85} />,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
            <User className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <div>
            <h2 className="type-h4 text-ink">Account</h2>
            <p className="mt-0.5 type-caption text-ink-secondary">
              Review your account identity, active learning track, and session options.
            </p>
          </div>
        </div>

        <ButtonLink href="/profile" variant="primary">
          Manage Profile
        </ButtonLink>
      </div>

      {/* Account Identity Summary Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {details.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-control border border-border/70 bg-canvas/50 p-3.5"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
            >
              {item.icon}
            </span>
            <div className="min-w-0">
              <p className="type-caption text-ink-muted">{item.label}</p>
              <p className="truncate type-small font-semibold text-ink">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Session & Account Management Placeholders (No Subscriptions / Payments in MVP v1) */}
      <div className="flex flex-col gap-3 border-t border-border pt-5">
        <SettingsPreferenceRow
          icon={<LogOut className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="warning"
          title="Sign Out Other Devices"
          description="End active learning sessions on other browsers once authentication backend is enabled."
          control={
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                onPlaceholderAction(
                  'Remote session sign-out requires live authentication backend integration and is not active in this UI preview.',
                )
              }
            >
              Sign Out All
            </Button>
          }
        />

        <SettingsPreferenceRow
          icon={<ShieldAlert className="h-icon-sm w-icon-sm" strokeWidth={1.85} />}
          iconTone="accent"
          title="Account Deactivation"
          description="Request temporary deactivation or permanent removal of your account."
          badge="Coming Soon"
          control={
            <Button type="button" variant="secondary" disabled>
              Unavailable in Preview
            </Button>
          }
        />
      </div>
    </div>
  );
}
