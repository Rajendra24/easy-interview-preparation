'use client';

import {Calendar, ChevronRight, Layers, Pencil} from 'lucide-react';
import type {ProfileDetails} from '@/types/profile';

interface ProfileOverviewBannerProps {
  profile: ProfileDetails;
  onEditAvatar: () => void;
  activePathName?: string;
  onOpenLearningPaths?: () => void;
}

export function ProfileOverviewBanner({
  profile,
  onEditAvatar,
  activePathName,
  onOpenLearningPaths,
}: ProfileOverviewBannerProps) {
  const pathTitle = activePathName || 'No active path';

  return (
    <section
      aria-label="User profile overview"
      className="dashboard-welcome-surface rounded-card border border-border p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Avatar + User Identity */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative shrink-0">
            <span
              aria-hidden="true"
              className="inline-flex h-20 w-20 items-center justify-center rounded-pill bg-brand type-h1 font-bold text-brand-foreground shadow-card"
            >
              {profile.initial}
            </span>

            <button
              type="button"
              onClick={onEditAvatar}
              aria-label="Edit profile avatar"
              title="Edit profile avatar"
              className="absolute -right-1 -bottom-1 inline-flex h-8 w-8 items-center justify-center rounded-pill border-2 border-surface bg-surface text-brand shadow-header hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="min-w-0">
            <h2 className="type-h2 text-ink truncate">{profile.fullName}</h2>

            <div className="mt-1 flex flex-wrap items-center gap-2 type-small text-ink-secondary">
              <span>{profile.preparationGoal}</span>
              <span aria-hidden="true" className="text-ink-muted">
                ·
              </span>
              <span>{profile.userTypeLabel}</span>
            </div>

            <p className="mt-1.5 inline-flex items-center gap-1.5 type-caption text-ink-muted">
              <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Joined {profile.joinedDate}</span>
            </p>
          </div>
        </div>

        {/* Right: Active Learning Path Summary */}
        {onOpenLearningPaths ? (
          <button
            type="button"
            onClick={onOpenLearningPaths}
            aria-label={`Active Learning Path: ${pathTitle}. Open Learning Profile`}
            className="hidden items-center gap-3 rounded-card-compact border border-brand/20 bg-surface/85 px-4 py-3 text-left shadow-header transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:flex"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="truncate type-small font-semibold text-ink">
                {pathTitle}
              </span>
              <span className="truncate type-caption text-ink-muted">
                Active Learning Path
              </span>
            </div>
            <ChevronRight className="h-icon-sm w-icon-sm shrink-0 text-ink-muted" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : (
          <div
            aria-label={`Active Learning Path: ${pathTitle}`}
            className="hidden items-center gap-3 rounded-card-compact border border-brand/20 bg-surface/85 px-4 py-3 shadow-header md:flex"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Layers className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="truncate type-small font-semibold text-ink">
                {pathTitle}
              </span>
              <span className="truncate type-caption text-ink-muted">
                Active Learning Path
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
