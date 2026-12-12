'use client';

import Link from 'next/link';
import {
  BarChart3,
  ChevronRight,
  ClipboardList,
  Home,
  Layers,
  TrendingUp,
} from 'lucide-react';
import type {HistoryTabId} from '@/types/progress';

interface ProgressHistoryHeaderProps {
  activeTab: HistoryTabId;
  onSelectTab: (tab: HistoryTabId) => void;
}

const TABS: {id: HistoryTabId; label: string; icon: typeof BarChart3}[] = [
  {id: 'overview', label: 'Overview', icon: BarChart3},
  {id: 'history', label: 'Test History', icon: ClipboardList},
  {id: 'topics', label: 'Topic Performance', icon: Layers},
  {id: 'improvement', label: 'Improvement', icon: TrendingUp},
];

export function ProgressHistoryHeader({
  activeTab,
  onSelectTab,
}: ProgressHistoryHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb: Dashboard > Progress > Test History & Performance */}
      <nav
        aria-label="Test history breadcrumb"
        className="flex flex-wrap items-center gap-1.5 type-small text-ink-secondary"
      >
        <Link
          href="/dashboard"
          aria-label="Dashboard home"
          className="inline-flex items-center gap-1.5 rounded-control p-0.5 font-medium text-ink-secondary hover:text-brand transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          <span>Dashboard</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <Link
          href="/progress"
          className="font-medium text-ink-secondary hover:text-brand transition-colors duration-200"
        >
          Progress
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          Test History &amp; Performance
        </span>
      </nav>

      {/* Title & Description */}
      <header className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-brand/25 bg-brand-soft text-brand"
        >
          <BarChart3 className="h-6 w-6" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <h1 className="type-h1 text-ink">Test History &amp; Performance</h1>
          <p className="mt-1 type-small text-ink-secondary">
            Track your test attempts, scores, and improvement over time.
          </p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Progress history sections"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={[
                'inline-flex min-h-control shrink-0 items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isActive
                  ? 'border-brand bg-brand text-brand-foreground shadow-card'
                  : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
