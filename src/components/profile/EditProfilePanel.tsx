'use client';

import {useState, type FormEvent} from 'react';
import {
  Briefcase,
  Camera,
  GraduationCap,
  Mail,
  Target,
  User,
  Users,
} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {FormField} from '@/components/ui/FormField';
import {RoleOptionCard} from '@/components/ui/RoleOptionCard';
import type {
  ProfileDetails,
  ProfileUserType,
  UserTypeOption,
} from '@/types/profile';

interface EditProfilePanelProps {
  profile: ProfileDetails;
  userTypeOptions: UserTypeOption[];
  onEditAvatar: () => void;
  onPlaceholderSave: (draft: ProfileDetails) => void;
  onCancel: () => void;
}

function renderRoleIcon(id: ProfileUserType) {
  switch (id) {
    case 'student-fresher':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-brand-soft text-brand">
          <GraduationCap className="h-icon-md w-icon-md" strokeWidth={1.75} />
        </span>
      );
    case 'working-professional':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-accent-soft text-brand-accent-text">
          <Briefcase className="h-icon-md w-icon-md" strokeWidth={1.75} />
        </span>
      );
    case 'trainee-intern':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-secondary-soft text-brand-secondary-text">
          <Users className="h-icon-md w-icon-md" strokeWidth={1.75} />
        </span>
      );
  }
}

export function EditProfilePanel({
  profile,
  userTypeOptions,
  onEditAvatar,
  onPlaceholderSave,
  onCancel,
}: EditProfilePanelProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [userType, setUserType] = useState<ProfileUserType>(profile.userType);
  const [preparationGoal, setPreparationGoal] = useState(profile.preparationGoal);
  const [experience, setExperience] = useState(profile.experience);
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();

    if (trimmedName.length < 2) {
      setNameError('Please enter your full name (at least 2 characters).');
      return;
    }

    setNameError(undefined);
    const matchedOption = userTypeOptions.find((opt) => opt.id === userType);
    const nextDraft: ProfileDetails = {
      ...profile,
      fullName: trimmedName,
      initial: trimmedName.charAt(0).toUpperCase(),
      userType,
      userTypeLabel: matchedOption?.title ?? profile.userTypeLabel,
      preparationGoal: preparationGoal.trim() || 'JavaScript Learner',
      experience: experience.trim(),
    };

    setSubmittedNote(
      'Preview fields validated locally. Persistent profile updates will connect when account backend APIs are enabled.',
    );
    onPlaceholderSave(nextDraft);
  }

  return (
    <DashboardCard
      title="Edit Profile"
      icon={<User className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {/* Avatar Preview & Placeholder Upload Control */}
        <div className="flex flex-col gap-4 rounded-card-compact border border-border bg-canvas/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-pill bg-brand type-h2 font-bold text-brand-foreground"
            >
              {fullName.trim().charAt(0).toUpperCase() || profile.initial}
            </span>
            <div>
              <p className="type-small font-semibold text-ink">Profile Photo</p>
              <p className="mt-0.5 type-caption text-ink-secondary">
                Avatar upload will be enabled in the account storage phase.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={onEditAvatar}
            leftIcon={<Camera className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
          >
            Change Avatar
          </Button>
        </div>

        {/* Name, Email, Goal & Optional Experience */}
        <div className="grid grid-cols-1 gap-field-gap md:grid-cols-2">
          <FormField
            label="Full Name"
            showRequiredMark
            labelIcon={<User className="h-4 w-4" strokeWidth={1.75} />}
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              if (nameError) {
                setNameError(undefined);
              }
            }}
            placeholder="Enter your full name"
            error={nameError}
          />

          <FormField
            label="Email Address"
            labelIcon={<Mail className="h-4 w-4" strokeWidth={1.75} />}
            value={profile.email}
            disabled
            hint="Account email changes require backend verification."
          />

          <FormField
            label="Role / Preparation Goal"
            labelIcon={<Target className="h-4 w-4" strokeWidth={1.75} />}
            value={preparationGoal}
            onChange={(event) => setPreparationGoal(event.target.value)}
            placeholder="e.g., Frontend Developer, Software Engineer"
          />

          <FormField
            label="Professional Experience (Optional)"
            labelIcon={<Briefcase className="h-4 w-4" strokeWidth={1.75} />}
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            placeholder="e.g., Fresher, 1–2 Years, 2–4 Years"
            hint="Optional — your experience never restricts learning difficulty."
          />
        </div>

        {/* User Type Selector (Reusing RoleOptionCard) */}
        <fieldset className="flex flex-col gap-3">
          <legend className="type-small font-semibold text-ink">
            I am a...
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {userTypeOptions.map((option) => (
              <RoleOptionCard
                key={option.id}
                name="profile-user-type"
                value={option.id}
                title={option.title}
                description={option.description}
                icon={renderRoleIcon(option.id)}
                selected={userType === option.id}
                onSelect={(val) => setUserType(val as ProfileUserType)}
              />
            ))}
          </div>
        </fieldset>

        {submittedNote && <AlertBanner tone="info" message={submittedNote} />}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
          <Button variant="secondary" size="md" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Save Changes
          </Button>
        </div>
      </form>
    </DashboardCard>
  );
}
