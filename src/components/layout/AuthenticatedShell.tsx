'use client';

import {usePathname} from 'next/navigation';
import {useState, type ReactNode} from 'react';
import type {
  AppHeaderUser,
  AppNavItem,
  AppNotification,
  SidebarTrackSummary,
} from '@/types/navigation';
import {AppHeader} from './AppHeader';
import {AppSidebar} from './AppSidebar';
import {WorkspaceProvider, useWorkspace} from './WorkspaceContext';

export interface AuthenticatedShellProps {
  user: AppHeaderUser;
  navigation: AppNavItem[];
  notifications?: AppNotification[];
  trackSummary?: SidebarTrackSummary;
  searchPlaceholder?: string;
  children: ReactNode;
}

function AuthenticatedShellFrame({
  user,
  navigation,
  notifications = [],
  trackSummary,
  searchPlaceholder,
  children,
}: AuthenticatedShellProps) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const {searchQuery, setSearchQuery, notify} = useWorkspace();

  const isLessonReadingRoute =
    pathname.startsWith('/learn/') &&
    pathname.split('/').filter(Boolean).length >= 4;

  function handleSidebarNavigate(item: AppNavItem) {
    if (!item.implementedRoute) {
      notify(
        `${item.label} view is planned for the next module in our MVP roadmap.`,
      );
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200 ease-out">
      <AppHeader
        user={user}
        initialNotifications={notifications}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebarCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder={searchPlaceholder}
        onProfileAction={() =>
          notify('Profile preferences will connect to backend accounts in the API phase.')
        }
      />

      <div className="flex flex-1 min-w-0">
        <AppSidebar
          items={navigation}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileDrawerOpen}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          onNavigate={handleSidebarNavigate}
          trackSummary={trackSummary}
        />

        <main className="min-w-0 flex-1 overflow-x-hidden">
          {isLessonReadingRoute ? (
            <div className="w-full p-card-mobile sm:p-card-tablet lg:p-card-desktop">
              {children}
            </div>
          ) : (
            <div className="app-container app-main-padding">{children}</div>
          )}
        </main>
      </div>
    </div>
  );
}

/**
 * Common authenticated application shell combining AppHeader, AppSidebar,
 * and shared workspace search/notice context for post-login routes.
 */
export function AuthenticatedShell(props: AuthenticatedShellProps) {
  return (
    <WorkspaceProvider>
      <AuthenticatedShellFrame {...props} />
    </WorkspaceProvider>
  );
}
