'use client';

import {useState} from 'react';
import {Info, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {
  ProfileAchievementItem,
  ProfileDetails,
  ProfilePageData,
  ProfileTabId,
  RecentActivityItem,
  StudyPreferencesState,
} from '@/types/profile';
import {ChangePasswordPanel} from './ChangePasswordPanel';
import {EditProfilePanel} from './EditProfilePanel';
import {PersonalInfoCard} from './PersonalInfoCard';
import {ProfileAchievementsCard} from './ProfileAchievementsCard';
import {ProfileHeaderBar} from './ProfileHeaderBar';
import {ProfileLearningProgressCard} from './ProfileLearningProgressCard';
import {ProfileOverviewBanner} from './ProfileOverviewBanner';
import {ProfileStatsGrid} from './ProfileStatsGrid';
import {ProfileTabs} from './ProfileTabs';
import {RecentActivityCard} from './RecentActivityCard';
import {StudyPreferencesCard} from './StudyPreferencesCard';

interface ProfileViewProps {
  data: ProfilePageData;
}

export function ProfileView({data}: ProfileViewProps) {
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [activeTab, setActiveTab] = useState<ProfileTabId>('overview');
  const [profileState, setProfileState] = useState<ProfileDetails>(data.profile);
  const [preferences, setPreferences] = useState<StudyPreferencesState>(
    data.defaultPreferences,
  );
  const [showAllActivity, setShowAllActivity] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchingActivities = normalizedQuery
    ? data.recentActivity.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.timestamp.toLowerCase().includes(normalizedQuery),
      )
    : data.recentActivity;

  const visibleActivities = showAllActivity
    ? matchingActivities
    : matchingActivities.slice(0, 4);

  function handleEditAvatar() {
    notify(
      'Avatar upload UI is ready. File upload and profile image storage will connect in the backend integration phase.',
    );
  }

  function handleChangePreferences(
    next: StudyPreferencesState,
    changedLabel: string,
  ) {
    setPreferences(next);

    if (
      changedLabel === 'Question Level' &&
      next.questionLevel !== 'beginner'
    ) {
      notify(
        `${next.questionLevel === 'intermediate' ? 'Intermediate' : 'Advanced'} track is Coming Soon. JavaScript Beginner content is currently available for MVP v1 — independent of your professional experience.`,
      );
      return;
    }

    notify(
      `Updated ${changedLabel} preview locally. Account preference sync will connect in the backend integration phase.`,
    );
  }

  function handlePlaceholderSaveProfile(draft: ProfileDetails) {
    setProfileState(draft);
    notify(
      'Profile preview updated in this session. Saving changes permanently will connect when user account APIs are integrated.',
    );
  }

  function handleSelectAchievement(item: ProfileAchievementItem) {
    notify(`${item.title} — ${item.description}.`);
  }

  function handleSelectActivity(item: RecentActivityItem) {
    const scoreSuffix =
      item.scorePercent !== undefined ? ` (${item.scorePercent}%)` : '';
    notify(
      `${item.title}${scoreSuffix} · ${item.timestamp}. Full activity history syncs in the backend integration phase.`,
    );
  }

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs & Heading */}
      <ProfileHeaderBar />

      {/* Dismissible Info Placeholder Notice */}
      {statusMessage && (
        <div className="relative">
          <AlertBanner tone="info" message={statusMessage} />
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss notification"
            className="absolute top-1.5 right-2 inline-flex h-8 w-8 items-center justify-center rounded-control text-info-text hover:bg-surface/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Row 2: Profile Overview Banner */}
      <ProfileOverviewBanner
        profile={profileState}
        onEditAvatar={handleEditAvatar}
      />

      {/* Row 3: Profile Navigation Tabs */}
      <ProfileTabs
        tabs={data.tabs}
        activeTab={activeTab}
        onSelectTab={(tabId) => {
          setActiveTab(tabId);
          clearNotice();
        }}
      />

      {/* Tab Panel: Overview */}
      {activeTab === 'overview' && (
        <div
          id="profile-panel-overview"
          role="tabpanel"
          aria-labelledby="profile-tab-overview"
          className="flex flex-col gap-5 lg:gap-6"
        >
          <ProfileStatsGrid stats={data.stats} />

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <PersonalInfoCard
                profile={profileState}
                onEditClick={() => setActiveTab('edit-profile')}
              />
            </div>

            <div className="lg:col-span-4">
              <ProfileLearningProgressCard progress={data.progress} />
            </div>

            <div className="lg:col-span-4">
              <ProfileAchievementsCard
                achievements={data.achievements}
                onSelectAchievement={handleSelectAchievement}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <StudyPreferencesCard
                preferences={preferences}
                onChangePreferences={handleChangePreferences}
              />
            </div>

            <div className="lg:col-span-7">
              <RecentActivityCard
                activities={visibleActivities}
                totalMatchingCount={matchingActivities.length}
                showAll={showAllActivity}
                searchQuery={searchQuery}
                onToggleShowAll={() => setShowAllActivity((prev) => !prev)}
                onSelectActivity={handleSelectActivity}
                onClearSearch={() => setSearchQuery('')}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab Panel: Edit Profile */}
      {activeTab === 'edit-profile' && (
        <div
          id="profile-panel-edit-profile"
          role="tabpanel"
          aria-labelledby="profile-tab-edit-profile"
        >
          <EditProfilePanel
            profile={profileState}
            userTypeOptions={data.userTypeOptions}
            onEditAvatar={handleEditAvatar}
            onPlaceholderSave={handlePlaceholderSaveProfile}
            onCancel={() => setActiveTab('overview')}
          />
        </div>
      )}

      {/* Tab Panel: Change Password */}
      {activeTab === 'change-password' && (
        <div
          id="profile-panel-change-password"
          role="tabpanel"
          aria-labelledby="profile-tab-change-password"
        >
          <ChangePasswordPanel
            onPlaceholderSubmit={() =>
              notify(
                'Password update requires backend authentication APIs planned for the next phase.',
              )
            }
          />
        </div>
      )}

      {/* Tab Panel: Preferences */}
      {activeTab === 'preferences' && (
        <div
          id="profile-panel-preferences"
          role="tabpanel"
          aria-labelledby="profile-tab-preferences"
          className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6"
        >
          <div className="lg:col-span-7">
            <StudyPreferencesCard
              preferences={preferences}
              onChangePreferences={handleChangePreferences}
            />
          </div>

          <div className="lg:col-span-5">
            <DashboardCard
              title="Learning Track Availability"
              icon={<Info className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            >
              <div className="flex flex-col gap-3 type-small text-ink-secondary">
                <p>
                  <strong className="font-semibold text-ink">
                    JavaScript Beginner
                  </strong>{' '}
                  is the active learning track in MVP v1, with English and Hinglish study options.
                </p>
                <p>
                  Your professional experience and user type are purely informational and never restrict which learning difficulty level you choose.
                </p>
                <div className="rounded-control border border-border bg-canvas/60 px-3.5 py-2.5 type-caption text-ink-muted">
                  Intermediate and Advanced JavaScript tracks are marked Coming Soon for upcoming releases.
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      )}
    </div>
  );
}
