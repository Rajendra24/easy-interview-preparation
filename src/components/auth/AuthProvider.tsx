'use client';

import {usePathname, useRouter} from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_AUTHENTICATED_ROUTE,
  LOGIN_ROUTE,
  isGuestOnlyRoute,
  isProtectedRoute,
  sanitizeRedirectPath,
} from '@/lib/authRoutes';
import type {AppHeaderUser} from '@/types/navigation';

export interface AuthUser extends AppHeaderUser {
  id: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
  redirectTo?: string | null;
}

export interface LoginResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<LoginResult>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<AuthUser | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_BROADCAST_CHANNEL = 'eip-auth-state';

function broadcastAuthChange(type: 'login' | 'logout') {
  if (typeof window === 'undefined') return;
  try {
    if ('BroadcastChannel' in window) {
      const channel = new BroadcastChannel(AUTH_BROADCAST_CHANNEL);
      channel.postMessage({type, ts: Date.now()});
      channel.close();
    }
  } catch {
    // Ignore environments where BroadcastChannel is unavailable
  }
}

export function AuthProvider({children}: {children: ReactNode}) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isLoggingOutRef = useRef(false);

  const refreshSession = useCallback(async (): Promise<AuthUser | null> => {
    try {
      const res = await fetch('/api/auth/session', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      });

      if (!res.ok) {
        setUser(null);
        return null;
      }

      const data = (await res.json()) as {
        authenticated?: boolean;
        user?: AuthUser | null;
      };

      const nextUser = data.authenticated && data.user ? data.user : null;
      setUser(nextUser);
      return nextUser;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('BroadcastChannel' in window)) {
      return;
    }

    const channel = new BroadcastChannel(AUTH_BROADCAST_CHANNEL);
    channel.onmessage = (event: MessageEvent<{type?: 'login' | 'logout'}>) => {
      if (event.data?.type === 'logout') {
        isLoggingOutRef.current = true;
      }
      void refreshSession();
    };

    return () => {
      channel.close();
    };
  }, [refreshSession]);

  const login = useCallback(
    async ({
      email,
      password,
      rememberMe = true,
      redirectTo,
    }: LoginCredentials): Promise<LoginResult> => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: JSON.stringify({email, password, rememberMe}),
        });

        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AuthUser;
          error?: string;
        };

        if (!res.ok || !data.authenticated || !data.user) {
          return {
            ok: false,
            error: data.error || 'Invalid email or password.',
          };
        }

        isLoggingOutRef.current = false;
        setUser(data.user);
        setIsLoading(false);
        broadcastAuthChange('login');

        const destination = sanitizeRedirectPath(
          redirectTo,
          DEFAULT_AUTHENTICATED_ROUTE,
        );
        router.replace(destination);
        return {ok: true};
      } catch {
        return {
          ok: false,
          error: 'Unable to sign in right now. Please try again.',
        };
      }
    },
    [router],
  );

  const logout = useCallback(async (): Promise<void> => {
    isLoggingOutRef.current = true;
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
    } catch {
      // Clear local session state even if network request fails
    } finally {
      setUser(null);
      setIsLoading(false);
      broadcastAuthChange('logout');
      router.replace(LOGIN_ROUTE);
    }
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
      refreshSession,
    }),
    [user, isLoading, login, logout, refreshSession],
  );

  return (
    <AuthContext.Provider value={value}>
      <AuthGuard isLoggingOutRef={isLoggingOutRef}>{children}</AuthGuard>
    </AuthContext.Provider>
  );
}

/**
 * Client-side AuthGuard complementing the server proxy:
 * immediately handles SPA transitions, browser back/forward cache, and multi-tab logout/login.
 */
function AuthGuard({
  children,
  isLoggingOutRef,
}: {
  children: ReactNode;
  isLoggingOutRef: {current: boolean};
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useContext(AuthContext);

  const isLoading = auth?.isLoading ?? true;
  const isAuthenticated = auth?.isAuthenticated ?? false;

  const shouldBlockProtected = !isLoading && !isAuthenticated && isProtectedRoute(pathname);
  const shouldBlockGuestOnly = !isLoading && isAuthenticated && isGuestOnlyRoute(pathname);

  useEffect(() => {
    if (pathname === LOGIN_ROUTE) {
      isLoggingOutRef.current = false;
    }
  }, [pathname, isLoggingOutRef]);

  useEffect(() => {
    if (shouldBlockProtected) {
      if (isLoggingOutRef.current) {
        router.replace(LOGIN_ROUTE);
        return;
      }

      const nextParam = sanitizeRedirectPath(pathname, '');
      const target = nextParam
        ? `${LOGIN_ROUTE}?next=${encodeURIComponent(nextParam)}`
        : LOGIN_ROUTE;
      router.replace(target);
      return;
    }

    if (shouldBlockGuestOnly) {
      router.replace(DEFAULT_AUTHENTICATED_ROUTE);
    }
  }, [shouldBlockProtected, shouldBlockGuestOnly, pathname, router, isLoggingOutRef]);

  if (shouldBlockProtected || shouldBlockGuestOnly) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas px-4 text-ink">
        <div className="flex items-center gap-3 rounded-card border border-border bg-surface px-5 py-4 shadow-card">
          <span
            className="h-4 w-4 animate-spin rounded-pill border-2 border-brand border-t-transparent"
            aria-hidden="true"
          />
          <p className="type-small font-medium text-ink-secondary">
            {shouldBlockProtected
              ? 'Redirecting to login...'
              : 'Redirecting to dashboard...'}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
