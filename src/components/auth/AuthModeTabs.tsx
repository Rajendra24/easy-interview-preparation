'use client';

import Link from 'next/link';

export type AuthMode = 'login' | 'signup';

interface AuthModeTabsProps {
  activeMode: AuthMode;
}

const TABS: Array<{mode: AuthMode; label: string; href: string}> = [
  {mode: 'login', label: 'Login', href: '/login'},
  {mode: 'signup', label: 'Sign Up', href: '/signup'},
];

export function AuthModeTabs({activeMode}: AuthModeTabsProps) {
  return (
    <nav
      aria-label="Authentication mode"
      className="grid grid-cols-2 gap-1 rounded-card-compact bg-subtle p-1"
    >
      {TABS.map((tab) => {
        const isActive = tab.mode === activeMode;
        return (
          <Link
            key={tab.mode}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={[
              'inline-flex min-h-control items-center justify-center rounded-control px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 ease-out',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
              isActive
                ? 'bg-brand text-brand-foreground shadow-header'
                : 'text-ink hover:text-brand',
            ].join(' ')}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
