'use client';

import Link from 'next/link';
import {useMemo, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Layers,
  Lock,
  Mail,
  Target,
  User,
  Users,
} from 'lucide-react';
import {AlertBanner, type AlertTone} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {DividerWithText} from '@/components/ui/DividerWithText';
import {FormField} from '@/components/ui/FormField';
import {GoogleAuthButton} from '@/components/ui/GoogleAuthButton';
import {
  SelectDropdown,
  type SelectDropdownOption,
} from '@/components/ui/SelectDropdown';
import {
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';

interface SignupErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  categoryId?: string;
  learningPathId?: string;
  focusSubjectId?: string;
  acceptedTerms?: string;
}

const SKIP_FOCUS_VALUE = '__none__';

export function SignupForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Learning hierarchy IDs (Category -> Subcategory -> Learning Path -> optional Subject Focus Area)
  const [categoryId, setCategoryId] = useState('');
  const [learningPathId, setLearningPathId] = useState('');
  const [focusSubjectId, setFocusSubjectId] = useState('');

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: AlertTone;
    message: string;
  } | null>(null);

  const subjectCatalog = useMemo(
    () => LEARN_MOCK_DATA.subjectCatalog ?? {},
    [],
  );

  // Valid Categories (I am a)
  const categoryOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      LEARN_CATEGORIES.map((category) => ({
        value: category.id,
        label: category.name,
      })),
    [],
  );

  // Valid Subcategory IDs belonging to the selected Category
  const validSubcategoryIds = useMemo(() => {
    if (!categoryId) return new Set<string>();
    return new Set(
      LEARN_SUBCATEGORIES.filter((sub) => sub.categoryId === categoryId).map(
        (sub) => sub.id,
      ),
    );
  }, [categoryId]);

  // Valid Learning Paths mapped under the selected Category & its Subcategories
  const availablePaths = useMemo(() => {
    if (!categoryId) return [];
    return LEARN_PATH_CATALOG.filter(
      (path) =>
        path.categoryId === categoryId &&
        validSubcategoryIds.has(path.subcategoryId),
    );
  }, [categoryId, validSubcategoryIds]);

  const pathOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      availablePaths.map((path) => ({
        value: path.id,
        label: path.name,
        badge: path.subcategoryName,
      })),
    [availablePaths],
  );

  const selectedPath = useMemo(
    () => availablePaths.find((path) => path.id === learningPathId) ?? null,
    [availablePaths, learningPathId],
  );

  // Valid Focus Areas reused directly from the selected Learning Path's mapped Subject Master IDs
  const availableFocusSubjects = useMemo(() => {
    if (!selectedPath) return [];
    return selectedPath.subjectIds
      .map((id) => subjectCatalog[id])
      .filter((subject): subject is NonNullable<typeof subject> =>
        Boolean(subject),
      );
  }, [selectedPath, subjectCatalog]);

  const focusOptions = useMemo<SelectDropdownOption<string>[]>(() => {
    if (availableFocusSubjects.length === 0) return [];
    return [
      {value: SKIP_FOCUS_VALUE, label: 'No preference (Optional)'},
      ...availableFocusSubjects.map((subject) => ({
        value: subject.adminSubjectId ?? subject.id,
        label: subject.name,
      })),
    ];
  }, [availableFocusSubjects]);

  const selectedCategory = useMemo(
    () => LEARN_CATEGORIES.find((item) => item.id === categoryId) ?? null,
    [categoryId],
  );

  const selectedFocusSubject = useMemo(() => {
    if (!focusSubjectId) return null;
    return (
      availableFocusSubjects.find(
        (item) => (item.adminSubjectId ?? item.id) === focusSubjectId,
      ) ?? null
    );
  }, [availableFocusSubjects, focusSubjectId]);

  function handleCategoryChange(nextCategoryId: string) {
    setCategoryId(nextCategoryId);
    setFeedback(null);

    const nextValidSubIds = new Set(
      LEARN_SUBCATEGORIES.filter((sub) => sub.categoryId === nextCategoryId).map(
        (sub) => sub.id,
      ),
    );
    const nextValidPaths = LEARN_PATH_CATALOG.filter(
      (path) =>
        path.categoryId === nextCategoryId &&
        nextValidSubIds.has(path.subcategoryId),
    );

    const currentPathStillValid = nextValidPaths.some(
      (path) => path.id === learningPathId,
    );
    if (!currentPathStillValid) {
      setLearningPathId('');
      setFocusSubjectId('');
    } else if (focusSubjectId) {
      const keptPath = nextValidPaths.find((path) => path.id === learningPathId);
      if (!keptPath || !keptPath.subjectIds.includes(focusSubjectId)) {
        setFocusSubjectId('');
      }
    }

    setErrors((prev) => ({
      ...prev,
      categoryId: undefined,
      learningPathId: undefined,
      focusSubjectId: undefined,
    }));
  }

  function handleLearningPathChange(nextPathId: string) {
    setLearningPathId(nextPathId);
    setFeedback(null);

    const nextPath =
      availablePaths.find((path) => path.id === nextPathId) ?? null;
    if (
      focusSubjectId &&
      (!nextPath || !nextPath.subjectIds.includes(focusSubjectId))
    ) {
      setFocusSubjectId('');
    }

    setErrors((prev) => ({
      ...prev,
      learningPathId: undefined,
      focusSubjectId: undefined,
    }));
  }

  function handleFocusSubjectChange(nextValue: string) {
    setFeedback(null);
    setFocusSubjectId(nextValue === SKIP_FOCUS_VALUE ? '' : nextValue);
    if (errors.focusSubjectId) {
      setErrors((prev) => ({...prev, focusSubjectId: undefined}));
    }
  }

  function validate(): SignupErrors {
    const nextErrors: SignupErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please create a password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please re-enter your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!categoryId || !selectedCategory) {
      nextErrors.categoryId = 'Please select your profile type.';
    }

    if (categoryId && availablePaths.length === 0) {
      nextErrors.learningPathId =
        'No learning paths are available for this profile type.';
    } else if (!learningPathId || !selectedPath) {
      nextErrors.learningPathId = 'Please select a learning path.';
    } else if (
      focusSubjectId &&
      !selectedPath.subjectIds.includes(focusSubjectId)
    ) {
      nextErrors.focusSubjectId =
        'Selected focus area does not belong to this learning path.';
    }

    if (!acceptedTerms) {
      nextErrors.acceptedTerms =
        'Please agree to the Terms of Service and Privacy Policy to continue.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const normalizedName = fullName.trim();
    const resolvedContextLabel = [
      selectedCategory?.name,
      selectedPath?.subcategoryName,
      selectedPath?.name,
      selectedFocusSubject?.name,
    ]
      .filter(Boolean)
      .join(' › ');

    window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        tone: 'info',
        message: `Account details and learning preferences (${resolvedContextLabel}) validated for ${normalizedName}. Backend registration (/api/auth/signup) is not connected yet, so no account was created.`,
      });
    }, 400);
  }

  function handleGoogleSignup() {
    setFeedback(null);
    setIsGoogleLoading(true);
    window.setTimeout(() => {
      setIsGoogleLoading(false);
      setFeedback({
        tone: 'info',
        message:
          'Google Sign-Up is not connected to an OAuth provider yet. Once configured, Google users will complete their learning preferences before entering the dashboard.',
      });
    }, 400);
  }

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="type-h2 text-ink">Create Your Account</h1>
        <p className="mt-1 type-small text-ink-secondary">
          Set up your account and personalize your learning experience.
        </p>
      </div>

      {feedback && (
        <div className="mt-4">
          <AlertBanner tone={feedback.tone} message={feedback.message} />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 flex flex-col gap-5"
      >
        {/* Section 1: Account Details */}
        <section aria-labelledby="signup-section-account" className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-brand type-caption font-bold text-brand-foreground"
            >
              1
            </span>
            <h2
              id="signup-section-account"
              className="shrink-0 type-small font-bold text-ink"
            >
              Account Details
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <FormField
              label="Full Name"
              showRequiredMark
              labelIcon={<User className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="Enter your full name"
              value={fullName}
              error={errors.fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) {
                  setErrors((prev) => ({...prev, fullName: undefined}));
                }
              }}
            />

            <FormField
              label="Email Address"
              showRequiredMark
              labelIcon={<Mail className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              error={errors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({...prev, email: undefined}));
                }
              }}
            />

            <FormField
              label="Password"
              showRequiredMark
              labelIcon={<Lock className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              error={errors.password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({...prev, password: undefined}));
                }
              }}
            />

            <FormField
              label="Confirm Password"
              showRequiredMark
              labelIcon={<Lock className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              error={errors.confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword) {
                  setErrors((prev) => ({...prev, confirmPassword: undefined}));
                }
              }}
            />
          </div>
        </section>

        {/* Section 2: Your Learning Preference */}
        <section
          aria-labelledby="signup-section-preferences"
          className="flex flex-col gap-3.5"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-brand type-caption font-bold text-brand-foreground"
            >
              2
            </span>
            <h2
              id="signup-section-preferences"
              className="shrink-0 type-small font-bold text-ink"
            >
              Your Learning Preference
            </h2>
            <p className="type-caption text-ink-secondary">
              Help us personalize your content and practice tests.
            </p>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* Card 1: I am a (Category) */}
            <div className="flex flex-col gap-2.5 rounded-card-compact border border-brand/20 bg-brand-soft/60 p-3">
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-surface text-brand shadow-header"
                >
                  <Users className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div className="min-w-0">
                  <label
                    id="signup-profile-type-label"
                    htmlFor="signup-profile-type"
                    className="block type-caption font-bold text-ink"
                  >
                    I am a <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <p className="type-caption text-ink-secondary leading-tight">
                    Select your profile type
                  </p>
                </div>
              </div>

              <SelectDropdown
                id="signup-profile-type"
                ariaLabelledBy="signup-profile-type-label"
                value={categoryId}
                options={categoryOptions}
                placeholder="Choose profile type"
                align="left"
                className="w-full"
                triggerClassName="bg-surface"
                onChange={handleCategoryChange}
              />

              {errors.categoryId && (
                <p
                  role="alert"
                  className="inline-flex items-start gap-1 type-caption text-error-text"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{errors.categoryId}</span>
                </p>
              )}
            </div>

            {/* Card 2: Learning Path */}
            <div className="flex flex-col gap-2.5 rounded-card-compact border border-brand-secondary/20 bg-secondary-soft/60 p-3">
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-surface text-brand-secondary-text shadow-header"
                >
                  <Layers className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div className="min-w-0">
                  <label
                    id="signup-learning-path-label"
                    htmlFor="signup-learning-path"
                    className="block type-caption font-bold text-ink"
                  >
                    Learning Path <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <p className="type-caption text-ink-secondary leading-tight">
                    Choose your main learning area
                  </p>
                </div>
              </div>

              <SelectDropdown
                id="signup-learning-path"
                ariaLabelledBy="signup-learning-path-label"
                value={learningPathId}
                options={pathOptions}
                placeholder={
                  !categoryId
                    ? 'Select learning path'
                    : pathOptions.length === 0
                      ? 'No paths available'
                      : 'Select learning path'
                }
                disabled={!categoryId || pathOptions.length === 0}
                align="left"
                className="w-full"
                triggerClassName="bg-surface"
                onChange={handleLearningPathChange}
              />

              {categoryId && pathOptions.length === 0 && !errors.learningPathId && (
                <p className="type-caption text-ink-secondary">
                  No learning paths are available for this profile type.
                </p>
              )}

              {errors.learningPathId && (
                <p
                  role="alert"
                  className="inline-flex items-start gap-1 type-caption text-error-text"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{errors.learningPathId}</span>
                </p>
              )}
            </div>

            {/* Card 3: Focus Area (Optional) */}
            <div className="flex flex-col gap-2.5 rounded-card-compact border border-success/25 bg-success-bg/70 p-3">
              <div className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-surface text-success-text shadow-header"
                >
                  <Target className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div className="min-w-0">
                  <label
                    id="signup-focus-area-label"
                    htmlFor="signup-focus-area"
                    className="block type-caption font-bold text-ink"
                  >
                    Focus Area (Optional)
                  </label>
                  <p className="type-caption text-ink-secondary leading-tight">
                    Pick a focus area within the path
                  </p>
                </div>
              </div>

              <SelectDropdown
                id="signup-focus-area"
                ariaLabelledBy="signup-focus-area-label"
                value={focusSubjectId}
                options={focusOptions}
                placeholder={
                  !selectedPath
                    ? 'Select focus area'
                    : focusOptions.length === 0
                      ? 'No focus areas'
                      : 'Select focus area'
                }
                disabled={!selectedPath || focusOptions.length === 0}
                align="right"
                className="w-full"
                triggerClassName="bg-surface"
                onChange={handleFocusSubjectChange}
              />

              {errors.focusSubjectId && (
                <p
                  role="alert"
                  className="inline-flex items-start gap-1 type-caption text-error-text"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{errors.focusSubjectId}</span>
                </p>
              )}
            </div>
          </div>

          {selectedPath && (
            <p className="type-caption text-ink-secondary">
              Selected track:{' '}
              <span className="font-semibold text-ink">
                {selectedPath.subcategoryName}
              </span>{' '}
              &bull; {selectedPath.name}. These preferences are defaults—you can
              explore other learning paths anytime.
            </p>
          )}
        </section>

        {/* Terms of Service & Privacy Policy Agreement */}
        <div className="flex flex-col gap-1">
          <label className="inline-flex items-start gap-2.5 type-small text-ink cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (errors.acceptedTerms) {
                  setErrors((prev) => ({...prev, acceptedTerms: undefined}));
                }
              }}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border border-border accent-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            <span>
              I agree to the{' '}
              <button
                type="button"
                onClick={() =>
                  setFeedback({
                    tone: 'info',
                    message:
                      'Terms of Service document will be linked here once published.',
                  })
                }
                className="font-medium text-brand hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() =>
                  setFeedback({
                    tone: 'info',
                    message:
                      'Privacy Policy document will be linked here once published.',
                  })
                }
                className="font-medium text-brand hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>
          {errors.acceptedTerms && (
            <p role="alert" className="type-caption text-error-text">
              {errors.acceptedTerms}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          rightIcon={
            <ArrowRight
              className="h-icon-sm w-icon-sm"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
        >
          Create Account
        </Button>
      </form>

      <div className="my-5">
        <DividerWithText text="or" />
      </div>

      <GoogleAuthButton
        label="Sign up with Google"
        isLoading={isGoogleLoading}
        onClick={handleGoogleSignup}
      />

      <p className="mt-5 text-center type-small text-ink-secondary">
        Already have an account?{' '}
        <Link
          href="/login"
          className="font-semibold text-brand hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
