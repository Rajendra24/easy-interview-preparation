'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Code2, Lock, LogIn, Mail, Moon, Sun} from 'lucide-react';
import {useTheme} from '@/components/ThemeProvider';
import {AlertBanner, type AlertTone} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {FormField} from '@/components/ui/FormField';

interface AdminLoginErrors {
  email?: string;
  password?: string;
}

interface AdminLoginFeedback {
  tone: AlertTone;
  message: string;
}

export function AdminLoginCard() {
  const {theme, mounted, toggleTheme} = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<AdminLoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<AdminLoginFeedback | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isDark = mounted && theme === 'dark';
  const themeLabel = mounted
    ? isDark
      ? 'Switch to light mode'
      : 'Switch to dark mode'
    : 'Toggle color theme';

  function validate(): AdminLoginErrors {
    const nextErrors: AdminLoginErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your admin email address.';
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

    const submittedEmail = email.trim();

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        tone: 'success',
        message: `UI preview signed in as ${submittedEmail}. Backend authentication and the Admin Dashboard will be connected in a later phase.`,
      });
      timerRef.current = null;
    }, 350);
  }

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-subtle px-4 py-10 text-ink transition-colors duration-200 ease-out dark:bg-canvas sm:px-6">
      <div className="fixed top-4 right-4 z-10 sm:top-6 sm:right-6">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="inline-flex h-control w-control items-center justify-center rounded-control border border-border bg-surface text-ink shadow-header transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
        >
          <Sun
            className="hidden h-icon-md w-icon-md text-brand-accent dark:block"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <Moon
            className="block h-icon-md w-icon-md dark:hidden"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      <section
        aria-labelledby="admin-login-heading"
        className="w-full max-w-md rounded-card border border-border bg-surface p-6 shadow-card transition-colors duration-200 ease-out sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand text-brand-foreground shadow-header"
          >
            <Code2 className="h-6 w-6" strokeWidth={2.25} />
          </div>

          <p className="mt-4 type-h2 font-bold text-ink">
            <span className="text-brand">Easy</span> Interview Preparation
          </p>

          <p className="mt-1 type-small text-ink-secondary">
            Learn &bull; Practice &bull; Prepare
          </p>
        </div>

        <div
          className="my-6 flex items-center"
          role="separator"
          aria-label="Admin Panel"
        >
          <div className="flex-1 border-t border-border transition-colors duration-200 ease-out" />
          <span className="mx-3 rounded-pill bg-brand-soft px-3.5 py-1 type-caption font-semibold text-brand transition-colors duration-200 ease-out">
            Admin Panel
          </span>
          <div className="flex-1 border-t border-border transition-colors duration-200 ease-out" />
        </div>

        <div className="text-center">
          <h1 id="admin-login-heading" className="type-h1 text-ink">
            Admin Login
          </h1>
          <p className="mt-1.5 type-small text-ink-secondary">
            Sign in to manage content and the platform.
          </p>
        </div>

        {feedback && (
          <div className="mt-5">
            <AlertBanner tone={feedback.tone} message={feedback.message} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-field-gap">
          <FormField
            label="Email"
            leftIcon={<Mail className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
            type="email"
            name="email"
            autoComplete="username"
            placeholder="Enter admin email"
            value={email}
            error={errors.email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
              if (feedback) setFeedback(null);
            }}
          />

          <FormField
            label="Password"
            leftIcon={<Lock className="h-icon-sm w-icon-sm" strokeWidth={1.75} />}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter password"
            value={password}
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({...prev, password: undefined}));
              if (feedback) setFeedback(null);
            }}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            leftIcon={
              <LogIn className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
            }
            className="mt-1"
          >
            Login
          </Button>
        </form>
      </section>
    </main>
  );
}
