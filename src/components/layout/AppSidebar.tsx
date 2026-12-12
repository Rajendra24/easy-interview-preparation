'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  Home,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Target,
  User,
  X,
} from 'lucide-react';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {AppNavId, AppNavItem, SidebarTrackSummary} from '@/types/navigation';

const NAV_ICONS: Record<AppNavId, typeof Home> = {
  dashboard: Home,
  learn: BookOpen,
  'practice-tests': Target,
  'interview-prep': Briefcase,
  revision: Layers,
  progress: BarChart3,
  profile: User,
  settings: Settings,
};

export interface AppSidebarProps {
  items?: AppNavItem[];
  activeItemId?: AppNavId;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNavigate?: (item: AppNavItem) => void;
  trackSummary?: SidebarTrackSummary;
  brandHref?: string;
  brandLabel?: string;
}

function resolveActiveItemId(
  items: AppNavItem[],
  pathname: string,
  activeItemId?: AppNavId,
): AppNavId | undefined {
  if (activeItemId) {
    return activeItemId;
  }

  const matched = items.find(
    (item) =>
      item.implementedRoute &&
      !item.href.startsWith('#') &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );

  return matched?.id;
}

/**
 * Common post-login Sidebar component shared across authenticated routes
 * (Dashboard, Learn, Practice Tests, Profile, Settings, etc.).
 * Supports desktop expand/collapse and a mobile/tablet slide-over drawer.
 */
export function AppSidebar({
  items = APP_SIDEBAR_NAV_ITEMS,
  activeItemId,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onNavigate,
  trackSummary,
  brandHref = '/',
  brandLabel = 'Easy Interview Prep',
}: AppSidebarProps) {
  const pathname = usePathname();
  const resolvedActiveId = resolveActiveItemId(items, pathname, activeItemId);

  const primaryItems = items.filter((item) => item.section === 'primary');
  const accountItems = items.filter((item) => item.section === 'account');

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  function handleItemSelect(item: AppNavItem) {
    onCloseMobile();
    onNavigate?.(item);
  }

  function renderNavList(list: AppNavItem[], isCompact: boolean) {
    return (
      <ul className="flex flex-col gap-1">
        {list.map((item) => {
          const Icon = NAV_ICONS[item.id];
          const isActive = resolvedActiveId === item.id;
          const commonClassName = [
            'flex min-h-control w-full items-center rounded-control type-small font-medium whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
            isCompact ? 'justify-center px-2' : 'gap-3 px-3.5',
            isActive
              ? 'bg-brand font-semibold text-brand-foreground shadow-header'
              : 'text-ink-secondary hover:bg-subtle hover:text-ink',
          ].join(' ');

          if (item.implementedRoute) {
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => handleItemSelect(item)}
                  aria-current={isActive ? 'page' : undefined}
                  title={isCompact ? item.label : undefined}
                  className={commonClassName}
                >
                  <Icon
                    className="h-icon-md w-icon-md shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </Link>
              </li>
            );
          }

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleItemSelect(item)}
                aria-current={isActive ? 'page' : undefined}
                title={isCompact ? item.label : undefined}
                className={commonClassName}
              >
                <Icon
                  className="h-icon-md w-icon-md shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {!isCompact && <span className="truncate">{item.label}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <>
      {/* Desktop Sticky Sidebar (>= 1024px) */}
      <aside
        aria-label="Application sidebar navigation"
        className={[
          'hidden lg:flex lg:flex-col lg:justify-between lg:shrink-0 border-r border-border bg-surface p-4 transition-all duration-200 ease-out',
          collapsed ? 'lg:w-sidebar-collapsed' : 'lg:w-sidebar-expanded',
        ].join(' ')}
      >
        <div className="flex flex-col gap-5">
          {primaryItems.length > 0 && (
            <nav aria-label="Primary workspace navigation">
              {renderNavList(primaryItems, collapsed)}
            </nav>
          )}

          {accountItems.length > 0 && (
            <div className="border-t border-border pt-4">
              <nav aria-label="Account navigation">
                {renderNavList(accountItems, collapsed)}
              </nav>
            </div>
          )}
        </div>

        {/* Bottom Track Summary + Collapse Toggle */}
        <div className="mt-6 flex flex-col gap-3">
          {!collapsed && trackSummary && (
            <div className="rounded-card-compact border border-border bg-brand-soft p-3.5">
              <p className="type-caption font-semibold text-brand">{trackSummary.label}</p>
              <p className="mt-1 type-small font-semibold text-ink">{trackSummary.title}</p>
              <p className="mt-0.5 type-caption text-ink-secondary">{trackSummary.meta}</p>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={[
              'flex min-h-control w-full items-center rounded-control border border-border bg-canvas type-caption font-semibold text-ink-secondary hover:bg-subtle hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              collapsed ? 'justify-center px-2' : 'justify-between px-3',
            ].join(' ')}
          >
            {!collapsed && <span>Collapse Sidebar</span>}
            {collapsed ? (
              <PanelLeftOpen
                className="h-icon-sm w-icon-sm shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <PanelLeftClose
                className="h-icon-sm w-icon-sm shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Slide-Over Drawer (< 1024px) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Application navigation drawer"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          <aside className="relative z-10 flex h-full w-72 max-w-xs flex-col justify-between border-r border-border bg-surface p-5 shadow-card">
            <div className="flex flex-col gap-5 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <Link
                  href={brandHref}
                  onClick={onCloseMobile}
                  className="inline-flex items-center gap-2.5 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground"
                  >
                    <Code2 className="h-icon-sm w-icon-sm" strokeWidth={2} />
                  </span>
                  <span className="type-small font-bold text-ink">{brandLabel}</span>
                </Link>

                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              {primaryItems.length > 0 && (
                <nav aria-label="Mobile workspace navigation">
                  {renderNavList(primaryItems, false)}
                </nav>
              )}

              {accountItems.length > 0 && (
                <div className="border-t border-border pt-4">
                  <nav aria-label="Mobile account navigation">
                    {renderNavList(accountItems, false)}
                  </nav>
                </div>
              )}
            </div>

            {trackSummary && (
              <div className="mt-4 rounded-card-compact border border-border bg-brand-soft p-3.5">
                <p className="type-caption font-semibold text-brand">{trackSummary.label}</p>
                <p className="mt-1 type-small font-semibold text-ink">{trackSummary.title}</p>
                <p className="mt-0.5 type-caption text-ink-secondary">{trackSummary.meta}</p>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
