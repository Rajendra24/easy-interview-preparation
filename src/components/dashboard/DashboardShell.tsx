'use client';

import {useState, type ReactNode} from 'react';
import {AppHeader, AppSidebar} from '@/components/layout';
import type {
  DashboardNavItem,
  DashboardNotification,
  DashboardUser,
} from '@/types/dashboard';
import {DashboardProvider, useDashboard} from './DashboardContext';

interface DashboardShellProps {
  user: DashboardUser;
  navigation: DashboardNavItem[];
  notifications: DashboardNotification[];
  children: ReactNode;
}

function DashboardShellFrame({
  user,
  navigation,
  notifications,
  children,
}: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const {
    activeNav,
    setActiveNav,
    trackSummary,
    searchQuery,
    setSearchQuery,
    notify,
  } = useDashboard();

  function handleSidebarNavigate(item: DashboardNavItem) {
    setActiveNav(item.id);

    if (item.href.startsWith('#')) {
      const targetId = item.href.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      return;
    }

    if (!item.implementedRoute) {
      notify(
        `${item.label} view is planned for the next module. Staying on the Dashboard overview for MVP v1.`,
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
        onProfileAction={() =>
          notify('Profile preferences will connect to backend accounts in the API phase.')
        }
      />

      <div className="flex flex-1 min-w-0">
        <AppSidebar
          items={navigation}
          activeItemId={activeNav}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileDrawerOpen}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          onNavigate={handleSidebarNavigate}
          trackSummary={
            trackSummary ?? {
              label: 'Active Track',
              title: 'Choose Learning Path',
              meta: user.preferredLanguage,
            }
          }
        />

        <main className="min-w-0 flex-1 overflow-x-hidden">
          <div className="app-container app-main-padding">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function DashboardShell(props: DashboardShellProps) {
  return (
    <DashboardProvider>
      <DashboardShellFrame {...props} />
    </DashboardProvider>
  );
}
