'use client';

import {useEffect, useMemo, useState} from 'react';
import {Info, X} from 'lucide-react';
import {useAuth} from '@/components/auth/AuthProvider';
import {useWorkspace} from '@/components/layout';
import {ExplorePathsModal} from '@/components/learn/ExplorePathsModal';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {SelectDropdownOption} from '@/components/ui/SelectDropdown';
import {loadPracticeState} from '@/lib/practiceStorage';
import {buildProgressContextViewData} from '@/lib/progressContext';
import {getAllTopicRevisionProgress} from '@/lib/revisionStorage';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {StoredTestRecord} from '@/types/practice';
import type {
  ProfileAchievementItem,
  ProfileDetails,
  ProfilePageData,
  ProfileProgressSummary,
  ProfileStatItem,
  ProfileTabId,
  RecentActivityItem,
  StudyPreferencesState,
} from '@/types/profile';
import type {TopicRevisionProgressRecord} from '@/types/revision';
import {ChangePasswordPanel} from './ChangePasswordPanel';
import {EditProfilePanel} from './EditProfilePanel';
import {LearningProfilePanel} from './LearningProfilePanel';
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
  isMockData?: boolean;
}

export function ProfileView({data, isMockData = true}: ProfileViewProps) {
  const {user: authUser} = useAuth();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [activeTab, setActiveTab] = useState<ProfileTabId>('overview');
  const [exploreModalOpen, setExploreModalOpen] = useState(false);
  const [practiceRecords, setPracticeRecords] = useState<
    Record<string, StoredTestRecord>
  >({});
  const [revisionProgressMap, setRevisionProgressMap] = useState<
    Record<string, TopicRevisionProgressRecord>
  >({});

  const [profileState, setProfileState] = useState<ProfileDetails>(() => {
    if (!isMockData && authUser) {
      return {
        ...data.profile,
        fullName: authUser.name,
        email: authUser.email,
        initial: authUser.initial,
      };
    }
    return data.profile;
  });

  useEffect(() => {
    if (!isMockData && authUser) {
      setProfileState((prev) => ({
        ...prev,
        fullName: authUser.name,
        email: authUser.email,
        initial: authUser.initial,
      }));
    }
  }, [isMockData, authUser]);

  useEffect(() => {
    setPracticeRecords(loadPracticeState(isMockData));
    setRevisionProgressMap(getAllTopicRevisionProgress());
  }, [isMockData]);

  const learningPaths = data.learningPaths ?? [];
  const subjectCatalog = data.subjectCatalog ?? {};
  const categoriesMaster = data.categoriesMaster ?? [];
  const subcategoriesMaster = data.subcategoriesMaster ?? [];
  const hasContextConfig = learningPaths.length > 0;

  const {
    enrolledPathIds,
    enrolledPaths,
    activePath,
    mappedSubjects,
    selectedSubjectAdminId,
    selectedSubject,
    selectPath,
    selectOrEnrollPath,
    unenrollPath,
  } = useSharedLearningContext({
    learningPaths,
    subjectCatalog,
    userContext: data.userContext,
  });

  const savedCategoryName = useMemo(() => {
    if (!profileState.categoryId) return '';
    return (
      categoriesMaster.find((cat) => cat.id === profileState.categoryId)?.name ??
      ''
    );
  }, [categoriesMaster, profileState.categoryId]);

  const savedSubcategoryName = useMemo(() => {
    if (!profileState.subcategoryId) return '';
    const sub = subcategoriesMaster.find(
      (item) => item.id === profileState.subcategoryId,
    );
    if (!sub) return '';
    if (profileState.categoryId && sub.categoryId !== profileState.categoryId) {
      return '';
    }
    return sub.name;
  }, [subcategoriesMaster, profileState.categoryId, profileState.subcategoryId]);

  // Subject-scoped metrics derived via the SAME helper as /progress so values always match.
  const {contextStats, contextProgress} = useMemo<{
    contextStats: ProfileStatItem[];
    contextProgress: ProfileProgressSummary;
  }>(() => {
    if (!hasContextConfig || !selectedSubjectAdminId) {
      return {
        contextStats: data.stats,
        contextProgress: data.progress,
      };
    }

    const view = buildProgressContextViewData({
      learningPathId: activePath?.id ?? '',
      adminSubjectId: selectedSubjectAdminId,
      practiceRecords,
      revisionProgressMap,
      isMockData,
    });

    const b = view.overallBreakdown;
    return {
      contextStats: [
        {
          id: 'topics',
          value: String(b.totalTopics),
          label: 'Topics',
          tone: 'brand',
        },
        {
          id: 'tests',
          value: String(b.totalTests),
          label: 'Practice Tests',
          tone: 'success',
        },
        {
          id: 'questions',
          value: String(b.questionsPracticed),
          label: 'Questions Practiced',
          tone: 'info',
        },
        {
          id: 'score',
          value: `${b.overallScorePercent}%`,
          label: 'Overall Score',
          tone: 'warning',
        },
      ],
      contextProgress: {
        overallPercent: b.overallPercent,
        topicsCompleted: b.topicsCompleted,
        totalTopics: b.totalTopics,
        testsCompleted: b.testsCompleted,
        totalTests: b.totalTests,
        questionsPracticed: b.questionsPracticed,
      },
    };
  }, [
    hasContextConfig,
    activePath?.id,
    selectedSubjectAdminId,
    practiceRecords,
    revisionProgressMap,
    isMockData,
    data.stats,
    data.progress,
  ]);

  const subjectPreferenceOptions = useMemo<SelectDropdownOption<string>[]>(() => {
    if (mappedSubjects.length > 0) {
      return mappedSubjects.map((subject) => ({
        value: subject.adminSubjectId ?? subject.id,
        label: subject.name,
      }));
    }
    const allCatalogSubjects = Object.values(subjectCatalog);
    if (allCatalogSubjects.length > 0) {
      return allCatalogSubjects.map((subject) => ({
        value: subject.adminSubjectId ?? subject.id,
        label: subject.name,
      }));
    }
    return [{value: 'subject-002', label: 'JavaScript'}];
  }, [mappedSubjects, subjectCatalog]);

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
        `${next.questionLevel === 'intermediate' ? 'Intermediate' : 'Advanced'} track is Coming Soon. Beginner content is currently available — independent of your professional experience.`,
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

  function handleSelectEnrolledPath(pathId: string) {
    const target = enrolledPaths.find((path) => path.id === pathId);
    if (!target) return;
    selectPath(pathId);
    notify(`Switched active Learning Path to ${target.name}.`);
  }

  function handleSelectOrEnrollPath(pathId: string) {
    const result = selectOrEnrollPath(pathId);
    if (result.path) {
      notify(
        result.enrolledNow
          ? `Added and switched to ${result.path.name}.`
          : `Switched Learning Path to ${result.path.name}.`,
      );
    }
    setExploreModalOpen(false);
  }

  function handleUnenrollPath(pathId: string) {
    const removed = unenrollPath(pathId);
    if (removed) {
      notify(`Removed ${removed.name} from your Learning Paths.`);
    }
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
        activePathName={activePath?.name}
        onOpenLearningPaths={() => {
          setActiveTab('learning-profile');
          clearNotice();
        }}
      />

      {/* Row 3: Profile Navigation Tabs (5 tabs) */}
      <ProfileTabs
        tabs={data.tabs}
        activeTab={activeTab}
        onSelectTab={(tabId) => {
          setActiveTab(tabId);
          clearNotice();
        }}
      />

      {/* Tab Panel: Overview (Preserved + aligned to active Learning Context) */}
      {activeTab === 'overview' && (
        <div
          id="profile-panel-overview"
          role="tabpanel"
          aria-labelledby="profile-tab-overview"
          className="flex flex-col gap-5 lg:gap-6"
        >
          <ProfileStatsGrid stats={contextStats} />

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <PersonalInfoCard
                profile={profileState}
                onEditClick={() => setActiveTab('edit-profile')}
              />
            </div>

            <div className="lg:col-span-4">
              <ProfileLearningProgressCard progress={contextProgress} />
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
                subjectOptions={subjectPreferenceOptions}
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

      {/* Tab Panel: Learning Profile (New) */}
      {activeTab === 'learning-profile' && (
        <div
          id="profile-panel-learning-profile"
          role="tabpanel"
          aria-labelledby="profile-tab-learning-profile"
        >
          <LearningProfilePanel
            categoryName={savedCategoryName}
            subcategoryName={savedSubcategoryName}
            activePath={activePath}
            selectedSubject={selectedSubject}
            enrolledPaths={enrolledPaths}
            subjectCatalog={subjectCatalog}
            stats={contextStats}
            progress={contextProgress}
            achievements={data.achievements}
            onEditLearningProfile={() => {
              setActiveTab('edit-profile');
              clearNotice();
            }}
            onOpenExplorePaths={() => setExploreModalOpen(true)}
            onSelectEnrolledPath={handleSelectEnrolledPath}
            onSelectAchievement={handleSelectAchievement}
          />
        </div>
      )}

      {/* Tab Panel: Edit Profile (Preserved + Category/Subcategory selectors) */}
      {activeTab === 'edit-profile' && (
        <div
          id="profile-panel-edit-profile"
          role="tabpanel"
          aria-labelledby="profile-tab-edit-profile"
        >
          <EditProfilePanel
            profile={profileState}
            userTypeOptions={data.userTypeOptions}
            categoriesMaster={categoriesMaster}
            subcategoriesMaster={subcategoriesMaster}
            onEditAvatar={handleEditAvatar}
            onPlaceholderSave={handlePlaceholderSaveProfile}
            onCancel={() => setActiveTab('overview')}
          />
        </div>
      )}

      {/* Tab Panel: Change Password (Preserved Unchanged) */}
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

      {/* Tab Panel: Preferences (Preserved) */}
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
              subjectOptions={subjectPreferenceOptions}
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
                    {activePath?.name ?? 'No active Learning Path'}
                  </strong>
                  {selectedSubject ? ` · ${selectedSubject.name}` : ''} is your currently selected Learning Context, with English and Hinglish study options.
                </p>
                <p>
                  Your professional experience and user type are purely informational and never restrict which learning difficulty level you choose.
                </p>
                <div className="rounded-control border border-border bg-canvas/60 px-3.5 py-2.5 type-caption text-ink-muted">
                  Default Topic preference stays separate from your active Learning Context until you switch explicitly.
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      )}

      {/* Shared Explore Paths Modal */}
      {hasContextConfig && (
        <ExplorePathsModal
          isOpen={exploreModalOpen}
          onClose={() => setExploreModalOpen(false)}
          signupCategoryId={
            profileState.categoryId || data.userContext?.signupCategoryId || ''
          }
          categories={categoriesMaster}
          subcategories={subcategoriesMaster}
          learningPaths={learningPaths}
          subjectCatalog={subjectCatalog}
          enrolledPathIds={enrolledPathIds}
          activePathId={activePath?.id ?? ''}
          onSelectOrEnrollPath={handleSelectOrEnrollPath}
          onUnenrollPath={handleUnenrollPath}
        />
      )}
    </div>
  );
}
