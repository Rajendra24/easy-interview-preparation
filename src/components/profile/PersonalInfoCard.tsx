'use client';

import {
  Briefcase,
  Mail,
  Pencil,
  Target,
  User,
  UserCheck,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {ProfileDetails} from '@/types/profile';

interface PersonalInfoCardProps {
  profile: ProfileDetails;
  onEditClick: () => void;
}

export function PersonalInfoCard({
  profile,
  onEditClick,
}: PersonalInfoCardProps) {
  const rows = [
    {
      id: 'name',
      label: 'Full Name',
      value: profile.fullName,
      icon: User,
    },
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      icon: Mail,
    },
    {
      id: 'user-type',
      label: 'User Type',
      value: profile.userTypeLabel,
      icon: UserCheck,
    },
    {
      id: 'goal',
      label: 'Role / Goal',
      value: profile.preparationGoal,
      icon: Target,
    },
    {
      id: 'experience',
      label: 'Experience',
      value: profile.experience || 'Optional (Not specified)',
      icon: Briefcase,
    },
  ];

  return (
    <DashboardCard
      title="Personal Information"
      icon={<User className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <dl className="flex flex-col divide-y divide-border/80">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <dt className="inline-flex shrink-0 items-center gap-2 type-caption font-medium text-ink-secondary">
                <Icon className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden="true" />
                <span>{row.label}</span>
              </dt>
              <dd className="min-w-0 truncate text-right type-small font-semibold text-ink">
                {row.value}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-4 pt-1">
        <Button
          variant="secondary"
          size="md"
          fullWidth
          onClick={onEditClick}
          leftIcon={<Pencil className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
        >
          Edit Profile
        </Button>
      </div>
    </DashboardCard>
  );
}
