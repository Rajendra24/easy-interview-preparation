'use client';

import {useState, type FormEvent} from 'react';
import {Lock} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {FormField} from '@/components/ui/FormField';

interface ChangePasswordPanelProps {
  onPlaceholderSubmit: () => void;
}

export function ChangePasswordPanel({
  onPlaceholderSubmit,
}: ChangePasswordPanelProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    current?: string;
    next?: string;
    confirm?: string;
  }>({});
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(
    null,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: {current?: string; next?: string; confirm?: string} = {};

    if (!currentPassword.trim()) {
      nextErrors.current = 'Please enter your current password.';
    }
    if (newPassword.length < 8) {
      nextErrors.next = 'New password must be at least 8 characters.';
    }
    if (confirmPassword !== newPassword) {
      nextErrors.confirm = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPlaceholderNotice(null);
      return;
    }

    setErrors({});
    setPlaceholderNotice(
      'Password update is not connected yet. Real password changes will be enabled during backend authentication integration.',
    );
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    onPlaceholderSubmit();
  }

  return (
    <DashboardCard
      title="Change Password"
      icon={<Lock className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      className="max-w-reading"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-field-gap" noValidate>
        <p className="type-small text-ink-secondary">
          Keep your account secure with a strong password of at least 8 characters.
        </p>

        <FormField
          type="password"
          label="Current Password"
          showRequiredMark
          labelIcon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          placeholder="Enter your current password"
          error={errors.current}
          autoComplete="current-password"
        />

        <FormField
          type="password"
          label="New Password"
          showRequiredMark
          labelIcon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          placeholder="Create a new password"
          hint="Use at least 8 characters with letters and numbers."
          error={errors.next}
          autoComplete="new-password"
        />

        <FormField
          type="password"
          label="Confirm New Password"
          showRequiredMark
          labelIcon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Re-enter your new password"
          error={errors.confirm}
          autoComplete="new-password"
        />

        {placeholderNotice && (
          <AlertBanner tone="info" message={placeholderNotice} />
        )}

        <div className="flex justify-end border-t border-border pt-4">
          <Button type="submit" variant="primary" size="md">
            Update Password
          </Button>
        </div>
      </form>
    </DashboardCard>
  );
}
