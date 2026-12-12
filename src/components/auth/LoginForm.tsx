'use client';

import Link from 'next/link';
import {useState, type FormEvent} from 'react';
import {ArrowRight, Lock, Mail} from 'lucide-react';
import {useAuth} from '@/components/auth/AuthProvider';
import {AlertBanner, type AlertTone} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {DividerWithText} from '@/components/ui/DividerWithText';
import {FormField} from '@/components/ui/FormField';
import {GoogleAuthButton} from '@/components/ui/GoogleAuthButton';

interface LoginErrors {
  email?: string;
  password?: string;
}

export function LoginForm() {
  const {login} = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [feedback, setFeedback] = useState<{tone: AlertTone; message: string} | null>(null);

  function validate(): LoginErrors {
    const nextErrors: LoginErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const nextParam =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('next')
        : null;

    const result = await login({
      email: email.trim(),
      password,
      rememberMe,
      redirectTo: nextParam,
    });

    if (!result.ok) {
      setIsSubmitting(false);
      setFeedback({
        tone: 'error',
        message: result.error || 'Invalid email or password.',
      });
    }
  }

  function handleForgotPassword() {
    const trimmedEmail = email.trim();
    if (trimmedEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({
        tone: 'info',
        message: `Password reset instructions will be sent to ${trimmedEmail} once auth API is connected.`,
      });
    } else {
      setErrors((prev) => ({
        ...prev,
        email: 'Enter your email address first to request a password reset.',
      }));
    }
  }

  function handleGoogleAuth() {
    setFeedback(null);
    setIsGoogleLoading(true);
    window.setTimeout(() => {
      setIsGoogleLoading(false);
      setFeedback({
        tone: 'info',
        message: 'Google Sign-In is ready to wire up when backend authentication is added.',
      });
    }, 450);
  }

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="type-h2 text-ink">Welcome Back!</h1>
        <p className="mt-1.5 type-small text-ink-secondary">
          Login to continue your interview preparation journey.
        </p>
      </div>

      {feedback && (
        <div className="mt-field-gap">
          <AlertBanner tone={feedback.tone} message={feedback.message} />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-field-gap">
        <FormField
          label="Email Address"
          labelIcon={<Mail className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          error={errors.email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
          }}
        />

        <div className="flex flex-col">
          <FormField
            label="Password"
            labelIcon={<Lock className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({...prev, password: undefined}));
            }}
          />

          <div className="mt-3 flex items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 type-small text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded-sm border border-border accent-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="type-small font-medium text-brand hover:underline rounded-sm transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          rightIcon={
            <ArrowRight className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
          }
        >
          Login
        </Button>
      </form>

      <div className="my-6">
        <DividerWithText text="OR" />
      </div>

      <GoogleAuthButton
        label="Continue with Google"
        isLoading={isGoogleLoading}
        onClick={handleGoogleAuth}
      />

      <p className="mt-6 text-center type-small text-ink-secondary">
        Don&apos;t have an account?{' '}
        <Link
          href="/signup"
          className="font-semibold text-brand hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}
