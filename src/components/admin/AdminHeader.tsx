'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {Bell, Home, LogOut, Menu, Moon, Settings, Sun} from 'lucide-react';
import {useTheme} from '@/components/ThemeProvider';
import {ADMIN_NOTIFICATIONS_MOCK, ADMIN_PROFILE} from '@/data/adminDashboard';
import type {AdminNotification, AdminProfile} from '@/types/admin';

export interface AdminHeaderProps {
  title: string;
  profile?: AdminProfile;
  initialNotifications?: AdminNotification[];
  onOpenMobileMenu: () => void;
  onSettingsClick?: () => void;
}

export function AdminHeader({
  title,
  profile = ADMIN_PROFILE,
  initialNotifications = ADMIN_NOTIFICATIONS_MOCK,
  onOpenMobileMenu,
  onSettingsClick,
}: AdminHeaderProps) {
  const {theme, mounted, toggleTheme} = useTheme();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [openMenu, setOpenMenu] = useState<'notifications' | 'profile' | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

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
    <header className="sticky top-0 z-30 w-full border-b border-border bg-surface shadow-header transition-colors duration-200 ease-out">
      <div className="flex h-topbar-mobile items-center justify-between gap-4 px-4 sm:h-topbar-tablet sm:px-6 lg:h-topbar-desktop lg:px-8">
        {/* Left: Mobile Drawer Button + Page Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open admin navigation menu"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control border border-border bg-canvas text-ink transition-colors duration-200 ease-out hover:bg-subtle hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer lg:hidden"
          >
            <Menu className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <Home
              className="hidden h-icon-sm w-icon-sm shrink-0 text-ink-secondary sm:inline-block"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <h1 className="truncate type-h3 font-bold text-ink">{title}</h1>
          </div>
        </div>

        {/* Right: Theme Toggle, Notifications, Admin Profile */}
        <div
          ref={menuContainerRef}
          className="relative flex shrink-0 items-center gap-2 sm:gap-3"
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-canvas text-ink transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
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
            className="relative inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-canvas text-ink transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <Bell className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-error px-1 font-mono type-caption font-bold leading-none text-brand-accent-foreground tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Admin Avatar Trigger */}
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'profile' ? null : 'profile'))
            }
            aria-expanded={openMenu === 'profile'}
            aria-haspopup="menu"
            aria-label="Open admin profile menu"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-pill border border-border bg-subtle type-small font-bold text-ink transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            {profile.initial}
          </button>

          {/* Notifications Popover */}
          {openMenu === 'notifications' && (
            <div
              role="menu"
              aria-label="Admin notifications"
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
                      <span className="shrink-0 font-mono type-caption text-ink-muted tabular-nums">
                        {item.timeAgo}
                      </span>
                    </div>
                    <p className="mt-1 type-caption text-ink-secondary">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Profile Menu Popover */}
          {openMenu === 'profile' && (
            <div
              role="menu"
              aria-label="Admin account menu"
              className="absolute top-full right-0 mt-2 w-64 rounded-card border border-border bg-surface p-3 shadow-card"
            >
              <div className="border-b border-border px-2 pb-3">
                <p className="type-small font-semibold text-ink">{profile.name}</p>
                <p className="truncate type-caption text-ink-muted">{profile.email}</p>
                <p className="mt-1 type-caption font-medium text-brand-secondary-text">
                  {profile.roleLabel}
                </p>
              </div>

              <div className="mt-2 flex flex-col gap-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenu(null);
                    onSettingsClick?.();
                  }}
                  className="flex min-h-control w-full items-center gap-2.5 rounded-control px-2.5 text-left type-small text-ink-secondary transition-colors duration-200 ease-out hover:bg-subtle hover:text-ink cursor-pointer"
                >
                  <Settings
                    className="h-icon-sm w-icon-sm"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Admin Settings</span>
                </button>
              </div>

              <div className="mt-2 border-t border-border pt-2">
                <Link
                  href="/admin/login"
                  role="menuitem"
                  onClick={() => setOpenMenu(null)}
                  className="flex min-h-control w-full items-center gap-2.5 rounded-control px-2.5 type-small font-medium text-error-text transition-colors duration-200 ease-out hover:bg-error-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <LogOut
                    className="h-icon-sm w-icon-sm text-error"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Logout</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
