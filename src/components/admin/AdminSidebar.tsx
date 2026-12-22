'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
import {
  BookOpen,
  CheckSquare,
  Code2,
  Folder,
  GitFork,
  Home,
  Layers,
  LogOut,
  MessageSquareText,
  Settings,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {ADMIN_PROFILE, ADMIN_SIDEBAR_NAV_ITEMS} from '@/data/adminDashboard';
import type {AdminNavId, AdminNavItem, AdminProfile} from '@/types/admin';

const ADMIN_NAV_ICONS: Record<AdminNavId, typeof Home> = {
  dashboard: Home,
  categories: Folder,
  'learning-paths': GitFork,
  subjects: Layers,
  lessons: BookOpen,
  questions: CheckSquare,
  interviews: MessageSquareText,
  import: Upload,
  review: ShieldCheck,
  settings: Settings,
};

export interface AdminSidebarProps {
  items?: AdminNavItem[];
  profile?: AdminProfile;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onPlannedRouteClick?: (item: AdminNavItem) => void;
}

function resolveActiveAdminNavId(items: AdminNavItem[], pathname: string): AdminNavId {
  if (pathname === '/admin') {
    return 'dashboard';
  }

  const matched = items.find(
    (item) =>
      item.id !== 'dashboard' &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );

  return matched?.id ?? 'dashboard';
}

export function AdminSidebar({
  items = ADMIN_SIDEBAR_NAV_ITEMS,
  profile = ADMIN_PROFILE,
  mobileOpen,
  onCloseMobile,
  onPlannedRouteClick,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const activeId = resolveActiveAdminNavId(items, pathname);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  function renderSidebarContent(isMobileDrawer: boolean) {
    return (
      <div className="flex h-full flex-col justify-between overflow-y-auto">
        <div className="flex flex-col">
          {/* Brand Header */}
          <div className="flex items-start justify-between gap-2 border-b border-border px-5 pt-5 pb-4">
            <div className="flex flex-col">
              <Link
                href="/admin"
                onClick={isMobileDrawer ? onCloseMobile : undefined}
                className="inline-flex items-center gap-3 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header"
                >
                  <Code2 className="h-icon-md w-icon-md" strokeWidth={2.2} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="type-small font-bold text-ink">
                    <span className="text-brand">Easy</span> Interview
                  </span>
                  <span className="type-small font-bold text-ink">Preparation</span>
                </span>
              </Link>

              <div className="mt-2.5 pl-13">
                <span className="inline-flex items-center rounded-pill bg-subtle px-2.5 py-0.5 type-caption font-semibold text-ink-secondary">
                  Admin Panel
                </span>
              </div>
            </div>

            {isMobileDrawer && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control text-ink-muted transition-colors duration-200 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Primary Admin Navigation */}
          <nav aria-label="Admin navigation" className="px-3 py-4">
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                const Icon = ADMIN_NAV_ICONS[item.id];
                const isActive = activeId === item.id;
                const rowClassName = [
                  'group flex min-h-control w-full items-center justify-between gap-2 rounded-control px-3 type-small whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isActive
                    ? 'bg-brand-soft font-semibold text-brand'
                    : 'font-medium text-ink-secondary hover:bg-subtle hover:text-ink',
                ].join(' ');

                const content = (
                  <>
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        className={`h-icon-sm w-icon-sm shrink-0 transition-colors duration-200 ease-out ${
                          isActive
                            ? 'text-brand'
                            : 'text-ink-secondary group-hover:text-ink'
                        }`}
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {item.badge && (
                      <span className="shrink-0 rounded-pill bg-brand-soft px-2 py-0.5 type-caption font-semibold text-brand">
                        {item.badge}
                      </span>
                    )}
                  </>
                );

                if (item.implementedRoute) {
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={isMobileDrawer ? onCloseMobile : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        className={rowClassName}
                      >
                        {content}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (isMobileDrawer) onCloseMobile();
                        onPlannedRouteClick?.(item);
                      }}
                      className={rowClassName}
                    >
                      {content}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Admin Profile & Logout Card */}
        <div className="p-3">
          <div className="flex items-center justify-between gap-2.5 rounded-card-compact border border-border bg-canvas/70 p-3 transition-colors duration-200 ease-out dark:bg-subtle/40">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-brand type-small font-bold text-brand-foreground"
              >
                {profile.initial}
              </span>
              <div className="min-w-0">
                <p className="truncate type-small font-semibold text-ink">
                  {profile.name}
                </p>
                <p className="truncate type-caption text-ink-muted">{profile.email}</p>
              </div>
            </div>

            <Link
              href="/admin/login"
              onClick={isMobileDrawer ? onCloseMobile : undefined}
              aria-label="Logout from Admin Panel"
              title="Logout"
              className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control text-ink-secondary transition-colors duration-200 ease-out hover:bg-error-bg hover:text-error-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <LogOut className="h-icon-sm w-icon-sm" strokeWidth={1.85} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Sticky Full-Height Sidebar (>= 1024px) */}
      <aside
        aria-label="Admin panel sidebar"
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-sidebar-expanded lg:shrink-0 lg:flex-col border-r border-border bg-surface transition-colors duration-200 ease-out"
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile & Tablet Slide-Over Drawer (< 1024px) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-xs flex-col border-r border-border bg-surface shadow-card">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
