'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {
  Bell,
  ChevronDown,
  Code2,
  Home,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react';
import {useAuth} from '@/components/auth/AuthProvider';
import {useTheme} from '@/components/ThemeProvider';
import type {AppHeaderUser, AppNotification} from '@/types/navigation';

export interface AppHeaderProps {
  user: AppHeaderUser;
  initialNotifications?: AppNotification[];
  sidebarCollapsed: boolean;
  onToggleSidebarCollapse: () => void;
  onOpenMobileDrawer: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;
  showSearch?: boolean;
  brandHref?: string;
  brandLabel?: string;
  onProfileAction?: () => void;
  profileActionLabel?: string;
}

/**
 * Common post-login Top Header component shared across all authenticated routes
 * (Dashboard, Learn, Practice Tests, Profile, Settings, etc.).
 * Decoupled from page-specific state; supports optional controlled search and callbacks.
 */
export function AppHeader({
  user,
  initialNotifications = [],
  sidebarCollapsed,
  onToggleSidebarCollapse,
  onOpenMobileDrawer,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search topics, tests, questions...',
  showSearch = true,
  brandHref = '/',
  brandLabel = 'Easy Interview Preparation',
  onProfileAction,
  profileActionLabel = 'View Learning Track',
}: AppHeaderProps) {
  const {theme, mounted, toggleTheme} = useTheme();
  const {user: authUser, logout} = useAuth();
  const [internalSearch, setInternalSearch] = useState('');
  const [notifications, setNotifications] = useState(initialNotifications);
  const [openMenu, setOpenMenu] = useState<'notifications' | 'profile' | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  const displayUser = authUser ?? user;

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    setOpenMenu(null);
    await logout();
  }

  const activeSearchQuery = searchQuery !== undefined ? searchQuery : internalSearch;
  const handleSearchChange = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setInternalSearch(value);
    }
  };

  const isDark = mounted && theme === 'dark';
  const themeLabel = mounted
    ? isDark
      ? 'Switch to light mode'
      : 'Switch to dark mode'
    : 'Toggle color theme';
  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function markAllRead() {
    setNotifications((prev) => prev.map((item) => ({...item, unread: false})));
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface shadow-header transition-colors duration-200 ease-out">
      <div className="flex h-topbar-mobile items-center justify-between gap-3 px-4 sm:h-topbar-tablet sm:px-6 lg:h-topbar-desktop lg:px-8">
        {/* Left: Drawer / Sidebar Controls + Brand */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileDrawer}
            aria-label="Open navigation menu"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control border border-border bg-canvas text-ink hover:bg-subtle hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus lg:hidden"
          >
            <Menu className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleSidebarCollapse}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden h-control w-control shrink-0 items-center justify-center rounded-control border border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus lg:inline-flex"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <Link
            href={brandHref}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header"
            >
              <Code2 className="h-icon-md w-icon-md" strokeWidth={2} />
            </span>
            <span className="hidden type-small font-bold leading-tight text-ink sm:inline">
              {brandLabel}
            </span>
          </Link>
        </div>

        {/* Center: Search Input */}
        {showSearch && (
          <div className="hidden flex-1 max-w-md md:flex">
            <div className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <label htmlFor="app-header-search" className="sr-only">
                {searchPlaceholder}
              </label>
              <input
                id="app-header-search"
                type="search"
                value={activeSearchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="min-h-control w-full rounded-pill border border-border bg-canvas pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:border-brand"
              />
              {activeSearchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-pill text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right: Single Theme Toggle + Notifications + Profile Menu */}
        <div ref={menuContainerRef} className="relative flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-canvas text-ink hover:bg-subtle hover:border-brand/40 hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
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

          {/* Notifications Trigger */}
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'notifications' ? null : 'notifications'))
            }
            aria-expanded={openMenu === 'notifications'}
            aria-haspopup="menu"
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-canvas text-ink hover:bg-subtle hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Bell className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-error px-1 font-mono type-caption font-bold leading-none text-brand-accent-foreground tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile Trigger */}
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'profile' ? null : 'profile'))
            }
            aria-expanded={openMenu === 'profile'}
            aria-haspopup="menu"
            aria-label="Open user profile menu"
            className="inline-flex min-h-control items-center gap-1.5 rounded-pill border border-border bg-canvas pl-1 pr-2.5 transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-pill bg-brand type-small font-bold text-brand-foreground">
              {displayUser.initial}
            </span>
            <ChevronDown
              className="h-4 w-4 text-ink-secondary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

          {/* Notifications Popover */}
          {openMenu === 'notifications' && (
            <div
              role="menu"
              aria-label="Notifications list"
              className="absolute top-full right-0 mt-2 w-80 max-w-sm rounded-card border border-border bg-surface p-4 shadow-card"
            >
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <p className="type-small font-semibold text-ink">Notifications</p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="type-caption font-semibold text-brand hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {notifications.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-2.5">
                  {notifications.map((item) => (
                    <li
                      key={item.id}
                      className={`rounded-control border p-3 transition-colors duration-200 ease-out ${
                        item.unread
                          ? 'border-brand/30 bg-brand-soft'
                          : 'border-border bg-canvas/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="type-caption font-semibold text-ink">{item.title}</p>
                        <span className="shrink-0 type-caption text-ink-muted">
                          {item.timeAgo}
                        </span>
                      </div>
                      <p className="mt-1 type-caption text-ink-secondary">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 type-caption text-ink-muted">
                  You&apos;re all caught up. No new notifications.
                </p>
              )}
            </div>
          )}

          {/* Profile Menu Popover */}
          {openMenu === 'profile' && (
            <div
              role="menu"
              aria-label="User account menu"
              className="absolute top-full right-0 mt-2 w-64 rounded-card border border-border bg-surface p-3 shadow-card"
            >
              <div className="border-b border-border px-2 pb-3">
                <p className="type-small font-semibold text-ink">{displayUser.name}</p>
                <p className="type-caption text-ink-muted truncate">{displayUser.email}</p>
                <p className="mt-1 type-caption font-medium text-brand-secondary-text">
                  {displayUser.roleLabel}
                  {displayUser.preferredLanguage ? ` · ${displayUser.preferredLanguage}` : ''}
                </p>
              </div>

              <div className="mt-2 flex flex-col gap-1">
                <Link
                  href="/profile"
                  onClick={() => setOpenMenu(null)}
                  className="flex min-h-control items-center gap-2.5 rounded-control px-2.5 type-small text-ink-secondary hover:bg-subtle hover:text-ink transition-colors duration-200 ease-out"
                >
                  <User className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
                  <span>My Profile</span>
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setOpenMenu(null)}
                  className="flex min-h-control items-center gap-2.5 rounded-control px-2.5 type-small text-ink-secondary hover:bg-subtle hover:text-ink transition-colors duration-200 ease-out"
                >
                  <Settings className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
                  <span>Settings</span>
                </Link>
                <Link
                  href="/"
                  onClick={() => setOpenMenu(null)}
                  className="flex min-h-control items-center gap-2.5 rounded-control px-2.5 type-small text-ink-secondary hover:bg-subtle hover:text-ink transition-colors duration-200 ease-out"
                >
                  <Home className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
                  <span>Landing Home</span>
                </Link>
                {onProfileAction && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onProfileAction();
                    }}
                    className="flex min-h-control w-full items-center gap-2.5 rounded-control px-2.5 text-left type-small text-brand hover:bg-brand-soft transition-colors duration-200 ease-out cursor-pointer"
                  >
                    <span>{profileActionLabel}</span>
                  </button>
                )}
              </div>

              <div className="mt-2 border-t border-border pt-2">
                <button
                  type="button"
                  role="menuitem"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="flex min-h-control w-full items-center gap-2.5 rounded-control px-2.5 text-left type-small font-medium text-error-text hover:bg-error-bg transition-colors duration-200 ease-out cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <LogOut className="h-icon-sm w-icon-sm text-error" strokeWidth={1.75} aria-hidden="true" />
                  <span>{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Bar (<768px) */}
      {showSearch && (
        <div className="border-t border-border/70 px-4 py-2.5 md:hidden">
          <div className="relative flex w-full items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-icon-sm w-icon-sm text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <label htmlFor="app-header-search-mobile" className="sr-only">
              {searchPlaceholder}
            </label>
            <input
              id="app-header-search-mobile"
              type="search"
              value={activeSearchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="min-h-control w-full rounded-pill border border-border bg-canvas pl-10 pr-10 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            {activeSearchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-pill text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
