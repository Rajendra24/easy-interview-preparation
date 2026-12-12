'use client';

import Link from 'next/link';
import {useState, type FormEvent} from 'react';
import {ArrowRight, Lock, Mail, User} from 'lucide-react';
import {AlertBanner, type AlertTone} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {FormField} from '@/components/ui/FormField';

interface SignupErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: string;
}

export function SignupForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: AlertTone;
    message: string;
  } | null>(null);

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

    window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        tone: 'info',
        message: `Account form validated for ${fullName.trim()}. Connect your backend authentication service to complete registration.`,
      });
    }, 500);
  }

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="type-h2 text-ink">Create Your Account</h1>
        <p className="mt-1.5 type-small text-ink-secondary">
          Start your interview preparation journey today.
        </p>
      </div>

      {feedback && (
        <div className="mt-field-gap">
          <AlertBanner tone={feedback.tone} message={feedback.message} />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 flex flex-col gap-field-gap"
      >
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
            <p role="alert" className="type-caption text-error">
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

      <p className="mt-6 text-center type-small text-ink-secondary">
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
