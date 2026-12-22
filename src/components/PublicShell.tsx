'use client';

import {usePathname} from 'next/navigation';
import type {ReactNode} from 'react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';

const SHELL_BYPASS_ROUTE_PREFIXES = [
  '/dashboard',
  '/learn',
  '/practice',
  '/interview',
  '/revision',
  '/progress',
  '/profile',
  '/settings',
  '/admin',
];

const AUTH_HEADER_ONLY_PREFIXES = ['/login', '/signup'];

export function PublicShell({children}: {children: ReactNode}) {
  const pathname = usePathname();

  const shouldBypassPublicShell = SHELL_BYPASS_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (shouldBypassPublicShell) {
    return <>{children}</>;
  }

  const isAuthRoute = AUTH_HEADER_ONLY_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (isAuthRoute) {
    return (
      <div className="flex min-h-screen flex-col bg-surface text-ink transition-colors duration-200 ease-out">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200 ease-out">
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
