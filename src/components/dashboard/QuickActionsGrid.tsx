'use client';

import {BookOpen, Briefcase, ChevronRight, Target, Zap} from 'lucide-react';
import type {DashboardTone, QuickActionItem} from '@/types/dashboard';

const ACTION_ICONS: Record<QuickActionItem['icon'], typeof BookOpen> = {
  learn: BookOpen,
  practice: Target,
  interview: Briefcase,
  revision: Zap,
};

const TONE_SURFACE: Record<DashboardTone, {card: string; iconBox: string; arrow: string}> = {
  brand: {
    card: 'bg-brand-soft border-brand/20 hover:border-brand/50',
    iconBox: 'bg-brand text-brand-foreground',
    arrow: 'text-brand',
  },
  accent: {
    card: 'bg-accent-soft border-brand-accent/20 hover:border-brand-accent/50',
    iconBox: 'bg-brand-accent text-brand-accent-foreground',
    arrow: 'text-brand-accent-text',
  },
  info: {
    card: 'bg-info-bg border-info/20 hover:border-info/50',
    iconBox: 'bg-info text-brand-accent-foreground',
    arrow: 'text-info-text',
  },
  secondary: {
    card: 'bg-secondary-soft border-brand-secondary/25 hover:border-brand-secondary/55',
    iconBox: 'bg-brand-secondary text-brand-foreground',
    arrow: 'text-brand-secondary-text',
  },
};

interface QuickActionsGridProps {
  items: QuickActionItem[];
  onActionSelect: (item: QuickActionItem) => void;
}

export function QuickActionsGrid({items, onActionSelect}: QuickActionsGridProps) {
  return (
    <section id="quick-actions" aria-label="Quick actions" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 lg:gap-6">
        {items.map((item) => {
          const Icon = ACTION_ICONS[item.icon];
          const tone = TONE_SURFACE[item.tone];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onActionSelect(item)}
              className={`group flex min-h-control w-full items-center justify-between gap-3 rounded-card border p-card-mobile text-left transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${tone.card}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card-compact ${tone.iconBox}`}
                >
                  <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate type-small font-semibold text-ink">{item.title}</p>
                  <p className="truncate type-caption text-ink-secondary">{item.subtitle}</p>
                </div>
              </div>

              <ChevronRight
                className={`h-icon-sm w-icon-sm shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 ${tone.arrow}`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
