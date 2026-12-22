'use client';

import {Award, CheckCircle2, Star, Target, Trophy} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {ProfileAchievementItem} from '@/types/profile';

interface ProfileAchievementsCardProps {
  achievements: ProfileAchievementItem[];
  onSelectAchievement: (item: ProfileAchievementItem) => void;
}

const ACHIEVEMENT_ICONS: Record<ProfileAchievementItem['icon'], typeof Award> = {
  award: Award,
  target: Target,
  star: Star,
};

const ACHIEVEMENT_TONES: Record<ProfileAchievementItem['tone'], string> = {
  success: 'bg-success-bg text-success-text',
  brand: 'bg-brand-soft text-brand',
  warning: 'bg-warning-soft text-warning-text',
};

export function ProfileAchievementsCard({
  achievements,
  onSelectAchievement,
}: ProfileAchievementsCardProps) {
  return (
    <DashboardCard
      title="Achievements"
      icon={<Trophy className="h-icon-md w-icon-md text-warning-text" strokeWidth={1.75} />}
      className="h-full"
    >
      {achievements.length === 0 ? (
        <EmptyStateCard
          icon={<Trophy className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Your achievements will appear here as you progress."
          description="Complete lessons and tests to earn badges on your profile."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {achievements.map((item) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectAchievement(item)}
                  className="flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border border-border bg-canvas/50 p-3 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${ACHIEVEMENT_TONES[item.tone]}`}
                    >
                      <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="type-small font-semibold text-ink truncate">
                        {item.title}
                      </p>
                      <p className="mt-0.5 type-caption text-ink-secondary truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.unlocked && (
                    <CheckCircle2
                      className="h-icon-sm w-icon-sm shrink-0 text-success-text"
                      strokeWidth={2}
                      aria-label="Unlocked"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}
