'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {Code2, Menu, Moon, Sun, X} from 'lucide-react';
import {useAuth} from '@/components/auth/AuthProvider';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {useTheme} from './ThemeProvider';

const NAV_LINKS = [
  {label: 'Home', href: '/'},
  {label: 'Features', href: '/#features'},
  {label: 'How It Works', href: '/#how-it-works'},
] as const;

export function Header() {
  const pathname = usePathname();
  const {theme, mounted, toggleTheme} = useTheme();
  const {isAuthenticated} = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = mounted && theme === 'dark';
  const themeLabel = mounted
    ? isDark
      ? 'Switch to light mode'
      : 'Switch to dark mode'
    : 'Toggle color theme';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/95 shadow-header backdrop-blur-sm transition-colors duration-200 ease-out">
      <div className="app-container flex h-header-mobile items-center justify-between gap-4 sm:h-header-tablet lg:h-header-desktop">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-control transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header"
          >
            <Code2 className="h-icon-md w-icon-md" strokeWidth={2} />
          </span>
          <span className="type-small sm:type-h4 font-bold text-ink hover:text-brand transition-colors duration-200 ease-out">
            Easy Interview Preparation
          </span>
        </Link>

        {/* Zone 2: Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isHomeActive = item.href === '/' && pathname === '/';
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`type-small font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                  isHomeActive
                    ? 'font-semibold text-brand'
                    : 'text-ink-secondary hover:text-brand'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Auth Actions + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control border border-border bg-surface text-ink hover:bg-subtle hover:border-brand/40 hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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

          <div className="hidden md:flex items-center gap-2.5">
            {isAuthenticated ? (
              <ButtonLink href="/dashboard" variant="primary" size="md">
                Dashboard
              </ButtonLink>
            ) : (
              <>
                <ButtonLink href="/login" variant="ghost" size="md">
                  Login
                </ButtonLink>
                <ButtonLink href="/signup" variant="primary" size="md">
                  Get Started
                </ButtonLink>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control border border-border bg-surface text-ink hover:bg-subtle hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Drawer (<768px) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-surface md:hidden"
        >
          <div className="app-container flex flex-col gap-2 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isHomeActive = item.href === '/' && pathname === '/';
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-control items-center rounded-control px-3 type-small font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                      isHomeActive
                        ? 'bg-brand-soft font-semibold text-brand'
                        : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-control w-full items-center justify-center rounded-control bg-brand px-4 type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 ease-out"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex min-h-control w-full items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-ink hover:bg-subtle transition-colors duration-200 ease-out"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex min-h-control w-full items-center justify-center rounded-control bg-brand px-4 type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200 ease-out"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
