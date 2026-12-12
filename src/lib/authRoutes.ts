/**
 * Shared route protection definitions used by both the server-side Next.js proxy
 * and the client-side AuthGuard so route rules stay 100% consistent.
 */

export const PROTECTED_ROUTE_PREFIXES = [
  '/dashboard',
  '/learn',
  '/practice',
  '/interview',
  '/revision',
  '/progress',
  '/profile',
  '/settings',
] as const;

export const GUEST_ONLY_ROUTE_PREFIXES = ['/login', '/signup'] as const;

export const DEFAULT_AUTHENTICATED_ROUTE = '/dashboard';
export const LOGIN_ROUTE = '/login';

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isGuestOnlyRoute(pathname: string): boolean {
  return GUEST_ONLY_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Ensures post-login redirects only target safe internal app paths
 * and never allow open redirects or loops back to guest auth screens.
 */
export function sanitizeRedirectPath(
  target: string | null | undefined,
  fallback: string = DEFAULT_AUTHENTICATED_ROUTE,
): string {
  if (!target || typeof target !== 'string') {
    return fallback;
  }

  const trimmed = target.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.includes('\\') ||
    /[\r\n]/.test(trimmed)
  ) {
    return fallback;
  }

  const pathnameOnly = trimmed.split('?')[0]?.split('#')[0] ?? '';
  if (isGuestOnlyRoute(pathnameOnly) || pathnameOnly === '/') {
    return fallback;
  }

  return trimmed;
}
