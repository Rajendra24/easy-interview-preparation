import {NextResponse, type NextRequest} from 'next/server';
import {
  DEFAULT_AUTHENTICATED_ROUTE,
  LOGIN_ROUTE,
  isGuestOnlyRoute,
  isProtectedRoute,
  sanitizeRedirectPath,
} from '@/lib/authRoutes';
import {getSessionFromRequest} from '@/lib/authSession';

/**
 * Next.js 16 server-side Auth Guard proxy.
 * - Unauthenticated requests to any inner app route redirect to /login.
 * - Authenticated requests to /login or /signup redirect to /dashboard.
 */
export function proxy(request: NextRequest) {
  const {pathname, search} = request.nextUrl;
  const sessionUser = getSessionFromRequest(request);
  const isAuthenticated = sessionUser !== null;

  if (isProtectedRoute(pathname) && !isAuthenticated) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = LOGIN_ROUTE;
    loginUrl.search = '';

    const intendedPath = sanitizeRedirectPath(`${pathname}${search}`, '');
    if (intendedPath) {
      loginUrl.searchParams.set('next', intendedPath);
    }

    return NextResponse.redirect(loginUrl);
  }

  if (isGuestOnlyRoute(pathname) && isAuthenticated) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = DEFAULT_AUTHENTICATED_ROUTE;
    dashboardUrl.search = '';
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/learn/:path*',
    '/practice/:path*',
    '/interview/:path*',
    '/revision/:path*',
    '/progress/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/login',
    '/signup',
  ],
};
