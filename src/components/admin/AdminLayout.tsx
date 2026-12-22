'use client';

import {usePathname, useRouter} from 'next/navigation';
import {useState, type ReactNode} from 'react';
import {X} from 'lucide-react';
import {
  ADMIN_NOTIFICATIONS_MOCK,
  ADMIN_PROFILE,
  ADMIN_SIDEBAR_NAV_ITEMS,
  resolveAdminPageTitle,
} from '@/data/adminDashboard';
import type {AdminNavItem, AdminNotification, AdminProfile} from '@/types/admin';
import {AdminHeader} from './AdminHeader';
import {AdminSidebar} from './AdminSidebar';
import {AdminWorkspaceProvider, useAdminWorkspace} from './AdminWorkspaceContext';

export interface AdminLayoutProps {
  pageTitle?: string;
  profile?: AdminProfile;
  notifications?: AdminNotification[];
  children: ReactNode;
}

function AdminLayoutFrame({
  pageTitle,
  profile = ADMIN_PROFILE,
  notifications = ADMIN_NOTIFICATIONS_MOCK,
  children,
}: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {notice, notify, clearNotice} = useAdminWorkspace();

  const resolvedTitle = pageTitle ?? resolveAdminPageTitle(pathname);

  function handlePlannedRouteClick(item: AdminNavItem) {
    notify(
      `${item.label} (${item.href}) is scheduled for the next Admin UI build step.`,
    );
  }

  return (
    <div className="flex min-h-screen bg-canvas text-ink transition-colors duration-200 ease-out">
      <AdminSidebar
        items={ADMIN_SIDEBAR_NAV_ITEMS}
        profile={profile}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onPlannedRouteClick={handlePlannedRouteClick}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title={resolvedTitle}
          profile={profile}
          initialNotifications={notifications}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSettingsClick={() => router.push('/admin/settings')}
        />

        <main className="min-w-0 flex-1 overflow-x-hidden">
          <div className="app-container app-main-padding">{children}</div>
        </main>
      </div>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-center gap-3 rounded-card-compact border border-border bg-surface px-4 py-3 shadow-card sm:right-6 sm:bottom-6"
        >
          <p className="type-small text-ink">{notice}</p>
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss notification"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-ink-muted transition-colors duration-200 ease-out hover:bg-subtle hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Reusable Admin Layout shell wrapping protected Admin Panel pages.
 * Automatically bypasses the sidebar/header shell on /admin/login so the
 * login screen preserves its minimal standalone layout.
 */
export function AdminLayout(props: AdminLayoutProps) {
  const pathname = usePathname();
  const isAdminLoginRoute =
    pathname === '/admin/login' || pathname.startsWith('/admin/login/');

  if (isAdminLoginRoute) {
    return <>{props.children}</>;
  }

  return (
    <AdminWorkspaceProvider>
      <AdminLayoutFrame {...props} />
    </AdminWorkspaceProvider>
  );
}
