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
import {
  SelectDropdown,
  type SelectDropdownOption,
} from '@/components/ui/SelectDropdown';
import type {
  LearnCategoryOption,
  LearnSubcategoryOption,
} from '@/types/learn';
import type {
  ProfileDetails,
  ProfileUserType,
  UserTypeOption,
} from '@/types/profile';

interface EditProfilePanelProps {
  profile: ProfileDetails;
  userTypeOptions: UserTypeOption[];
  categoriesMaster?: LearnCategoryOption[];
  subcategoriesMaster?: LearnSubcategoryOption[];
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
  categoriesMaster = [],
  subcategoriesMaster = [],
  onEditAvatar,
  onPlaceholderSave,
  onCancel,
}: EditProfilePanelProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [userType, setUserType] = useState<ProfileUserType>(profile.userType);
  const [preparationGoal, setPreparationGoal] = useState(profile.preparationGoal);
  const [experience, setExperience] = useState(profile.experience);
  const [categoryId, setCategoryId] = useState(profile.categoryId ?? '');
  const [subcategoryId, setSubcategoryId] = useState(profile.subcategoryId ?? '');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [subcategoryError, setSubcategoryError] = useState<string | undefined>(
    undefined,
  );
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const hasLearningMasters =
    categoriesMaster.length > 0 && subcategoriesMaster.length > 0;

  const categoryOptions: SelectDropdownOption<string>[] = categoriesMaster.map(
    (cat) => ({
      value: cat.id,
      label: cat.name,
    }),
  );

  const filteredSubcategories = subcategoriesMaster.filter(
    (sub) => sub.categoryId === categoryId,
  );

  const subcategoryOptions: SelectDropdownOption<string>[] =
    filteredSubcategories.map((sub) => ({
      value: sub.id,
      label: sub.name,
    }));

  function handleCategoryChange(nextCategoryId: string) {
    setCategoryId(nextCategoryId);
    const validSubs = subcategoriesMaster.filter(
      (sub) => sub.categoryId === nextCategoryId,
    );
    const stillValid = validSubs.some((sub) => sub.id === subcategoryId);
    if (!stillValid) {
      setSubcategoryId('');
      setSubcategoryError(
        validSubs.length > 0
          ? 'Please select a valid subcategory for this category.'
          : undefined,
      );
    } else {
      setSubcategoryError(undefined);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();

    if (trimmedName.length < 2) {
      setNameError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (
      hasLearningMasters &&
      categoryId &&
      filteredSubcategories.length > 0 &&
      !filteredSubcategories.some((sub) => sub.id === subcategoryId)
    ) {
      setSubcategoryError(
        'Please select a valid subcategory before saving your changes.',
      );
      return;
    }

    setNameError(undefined);
    setSubcategoryError(undefined);
    const matchedOption = userTypeOptions.find((opt) => opt.id === userType);
    const nextDraft: ProfileDetails = {
      ...profile,
      fullName: trimmedName,
      initial: trimmedName.charAt(0).toUpperCase(),
      userType,
      userTypeLabel: matchedOption?.title ?? profile.userTypeLabel,
      preparationGoal: preparationGoal.trim() || 'JavaScript Learner',
      experience: experience.trim(),
      categoryId: hasLearningMasters ? categoryId : profile.categoryId,
      subcategoryId: hasLearningMasters ? subcategoryId : profile.subcategoryId,
    };

    setSubmittedNote(
      'Preview fields validated locally. Your enrollments and historical progress were preserved. Persistent profile updates will connect when account backend APIs are enabled.',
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

          {hasLearningMasters && (
            <>
              <div className="flex flex-col gap-1.5">
                <label
                  id="edit-profile-category-label"
                  className="inline-flex items-center gap-1.5 type-small font-semibold text-ink"
                >
                  <Users className="h-4 w-4 text-brand" strokeWidth={1.75} aria-hidden="true" />
                  <span>Category</span>
                </label>
                <SelectDropdown
                  id="edit-profile-category"
                  ariaLabelledBy="edit-profile-category-label"
                  value={categoryId}
                  options={categoryOptions}
                  placeholder="Select category"
                  align="left"
                  className="w-full"
                  onChange={handleCategoryChange}
                />
                <p className="type-caption text-ink-muted">
                  Changing your category never removes enrolled learning paths.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  id="edit-profile-subcategory-label"
                  className="inline-flex items-center gap-1.5 type-small font-semibold text-ink"
                >
                  <GraduationCap className="h-4 w-4 text-brand" strokeWidth={1.75} aria-hidden="true" />
                  <span>Subcategory</span>
                </label>
                <SelectDropdown
                  id="edit-profile-subcategory"
                  ariaLabelledBy="edit-profile-subcategory-label"
                  value={subcategoryId}
                  options={subcategoryOptions}
                  disabled={!categoryId || subcategoryOptions.length === 0}
                  placeholder={
                    !categoryId
                      ? 'Select a category first'
                      : subcategoryOptions.length === 0
                        ? 'No subcategories available'
                        : 'Select subcategory'
                  }
                  align="left"
                  className="w-full"
                  onChange={(nextSub) => {
                    setSubcategoryId(nextSub);
                    setSubcategoryError(undefined);
                  }}
                />
                {subcategoryError ? (
                  <p role="alert" className="type-caption font-medium text-error-text">
                    {subcategoryError}
                  </p>
                ) : (
                  <p className="type-caption text-ink-muted">
                    Filtered automatically based on your selected category.
                  </p>
                )}
              </div>
            </>
          )}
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
