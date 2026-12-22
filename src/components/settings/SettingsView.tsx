'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import {useTheme, type ThemePreference} from '@/components/ThemeProvider';
import {useAuth} from '@/components/auth/AuthProvider';
import {useWorkspace} from '@/components/layout';
import {AlertBanner, type AlertTone} from '@/components/ui/AlertBanner';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {AboutSettingsPanel} from '@/components/settings/AboutSettingsPanel';
import {AccountSettingsPanel} from '@/components/settings/AccountSettingsPanel';
import {GeneralSettingsPanel} from '@/components/settings/GeneralSettingsPanel';
import {LearningSettingsPanel} from '@/components/settings/LearningSettingsPanel';
import {NotificationsSettingsPanel} from '@/components/settings/NotificationsSettingsPanel';
import {PrivacySecurityPanel} from '@/components/settings/PrivacySecurityPanel';
import {SettingsActionBar} from '@/components/settings/SettingsActionBar';
import {SettingsCategoryNav} from '@/components/settings/SettingsCategoryNav';
import {SettingsHeaderBar} from '@/components/settings/SettingsHeaderBar';
import {SettingsOverviewBanner} from '@/components/settings/SettingsOverviewBanner';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {
  AllSettingsState,
  LearningSettingsState,
  NotificationSettingsState,
  PrivacySecuritySettingsState,
  SettingsCategoryId,
  SettingsDateFormat,
  SettingsLanguage,
  SettingsPageData,
} from '@/types/settings';

interface SettingsViewProps {
  data: SettingsPageData;
  isMockData?: boolean;
}

const LANGUAGE_STORAGE_KEY = 'eip_learn_language_v1';
const DEFAULT_CONTEXT_STORAGE_KEY = 'eip_default_learning_context_v1';

interface StoredDefaultLearningContext {
  defaultLearningPathId?: string;
  defaultSubjectId?: string;
}

const CATEGORY_SEARCH_KEYWORDS: Record<SettingsCategoryId, string> = {
  general:
    'general app theme light dark system language english hinglish date time format quick preferences study reminders learning tips test performance alerts',
  notifications:
    'notifications alerts email digest reminders study tips test performance push',
  learning:
    'learning content path subject default active enrolled study preferences language beginner intermediate advanced difficulty goal hints weak topics revision',
  privacy:
    'privacy security password credentials visibility session device 2fa two factor export data',
  account:
    'account profile email name role goal experience member sign out deactivate',
  about: 'about version mvp curriculum help faq feedback terms privacy policy',
};

function cloneSettings(source: AllSettingsState): AllSettingsState {
  return {
    general: {...source.general},
    notifications: {...source.notifications},
    learning: {...source.learning},
    privacy: {...source.privacy},
  };
}

function getMappedSubjectIds(
  pathId: string,
  enrolledPaths: {id: string; subjectIds: string[]}[],
  subjectCatalog: Record<string, unknown>,
): string[] {
  const path = enrolledPaths.find((item) => item.id === pathId);
  if (!path) return [];
  return path.subjectIds.filter((id) => Boolean(subjectCatalog[id]));
}

export function SettingsView({data, isMockData = true}: SettingsViewProps) {
  const {user: authUser} = useAuth();
  const {themePreference, mounted, setThemePreference} = useTheme();
  const {searchQuery, setSearchQuery} = useWorkspace();

  const learningPaths = useMemo(
    () => data.learningPaths ?? [],
    [data.learningPaths],
  );
  const subjectCatalog = useMemo(
    () => data.subjectCatalog ?? {},
    [data.subjectCatalog],
  );

  // Read-only consumption of the shared Active Learning Context.
  // Settings never silently mutates activePath, enrollments, or progress.
  const {
    enrolledPaths,
    activePath,
    selectedSubject,
    prefsLoaded: contextPrefsLoaded,
  } = useSharedLearningContext({
    learningPaths,
    subjectCatalog,
    userContext: data.userContext,
  });

  const resolvedAccountSummary = useMemo(() => {
    if (!isMockData && authUser) {
      return {
        ...data.accountSummary,
        fullName: authUser.name,
        email: authUser.email,
      };
    }
    return data.accountSummary;
  }, [isMockData, authUser, data.accountSummary]);

  const [activeCategory, setActiveCategory] =
    useState<SettingsCategoryId>('general');
  const [appliedSettings, setAppliedSettings] = useState<AllSettingsState>(() =>
    cloneSettings(data.defaultSettings),
  );
  const [draftSettings, setDraftSettings] = useState<AllSettingsState>(() =>
    cloneSettings(data.defaultSettings),
  );
  const [notice, setNotice] = useState<{tone: AlertTone; message: string} | null>(
    null,
  );
  const [defaultPathError, setDefaultPathError] = useState<string | null>(null);
  const [defaultSubjectError, setDefaultSubjectError] = useState<string | null>(
    null,
  );

  const hasSyncedInitialTheme = useRef(false);
  const hasHydratedPrefs = useRef(false);
  const internalThemeChangeRef = useRef<ThemePreference | null>(null);

  function setNoticeMessage(message: string | null, tone: AlertTone = 'info') {
    setNotice(message ? {tone, message} : null);
  }

  // Sync initial theme from ThemeProvider once mounted, and track external header toggle changes.
  useEffect(() => {
    if (!mounted) return;

    if (!hasSyncedInitialTheme.current) {
      hasSyncedInitialTheme.current = true;
      setAppliedSettings((prev) => ({
        ...prev,
        general: {...prev.general, themePreference},
      }));
      setDraftSettings((prev) => ({
        ...prev,
        general: {...prev.general, themePreference},
      }));
      return;
    }

    if (internalThemeChangeRef.current === themePreference) {
      internalThemeChangeRef.current = null;
      return;
    }

    // External toggle (e.g., from AppHeader theme icon)
    setAppliedSettings((prev) => ({
      ...prev,
      general: {...prev.general, themePreference},
    }));
    setDraftSettings((prev) => ({
      ...prev,
      general: {...prev.general, themePreference},
    }));
  }, [mounted, themePreference]);

  // Hydrate saved shared language and Default Learning Context from localStorage once context loads.
  useEffect(() => {
    if (!contextPrefsLoaded || hasHydratedPrefs.current) return;
    hasHydratedPrefs.current = true;

    let nextLanguage: SettingsLanguage | null = null;
    let nextPathId = data.defaultSettings.learning.defaultLearningPathId;
    let nextSubjectId = data.defaultSettings.learning.defaultSubjectId;
    let invalidSavedWarning: string | null = null;

    // Validate seed defaults against current enrolled paths
    if (
      nextPathId &&
      !enrolledPaths.some((path) => path.id === nextPathId)
    ) {
      nextPathId = '';
      nextSubjectId = '';
    } else if (nextPathId) {
      const validIds = getMappedSubjectIds(
        nextPathId,
        enrolledPaths,
        subjectCatalog,
      );
      if (nextSubjectId && !validIds.includes(nextSubjectId)) {
        nextSubjectId = '';
      }
    }

    try {
      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'english' || savedLang === 'hinglish') {
        nextLanguage = savedLang;
      }

      const rawDefaults = window.localStorage.getItem(DEFAULT_CONTEXT_STORAGE_KEY);
      if (rawDefaults) {
        const parsed = JSON.parse(rawDefaults) as StoredDefaultLearningContext;
        const savedPathId =
          typeof parsed.defaultLearningPathId === 'string'
            ? parsed.defaultLearningPathId
            : '';
        const savedSubjectId =
          typeof parsed.defaultSubjectId === 'string'
            ? parsed.defaultSubjectId
            : '';

        if (!savedPathId) {
          nextPathId = '';
          nextSubjectId = '';
        } else if (enrolledPaths.some((path) => path.id === savedPathId)) {
          nextPathId = savedPathId;
          const validSubjectIds = getMappedSubjectIds(
            savedPathId,
            enrolledPaths,
            subjectCatalog,
          );
          if (savedSubjectId && validSubjectIds.includes(savedSubjectId)) {
            nextSubjectId = savedSubjectId;
          } else {
            nextSubjectId = '';
            if (validSubjectIds.length > 0 && savedSubjectId) {
              invalidSavedWarning =
                'Your previously saved default subject is no longer available for this learning path. Please select a supported subject.';
            }
          }
        } else {
          nextPathId = '';
          nextSubjectId = '';
          invalidSavedWarning =
            'Your previously saved default learning path is no longer enrolled. Choose a default learning path to personalize your experience.';
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments.
    }

    setAppliedSettings((prev) => ({
      ...prev,
      general: nextLanguage
        ? {...prev.general, language: nextLanguage}
        : prev.general,
      learning: {
        ...prev.learning,
        defaultLearningPathId: nextPathId,
        defaultSubjectId: nextSubjectId,
      },
    }));
    setDraftSettings((prev) => ({
      ...prev,
      general: nextLanguage
        ? {...prev.general, language: nextLanguage}
        : prev.general,
      learning: {
        ...prev.learning,
        defaultLearningPathId: nextPathId,
        defaultSubjectId: nextSubjectId,
      },
    }));

    if (invalidSavedWarning) {
      setDefaultPathError(invalidSavedWarning);
    }
  }, [
    contextPrefsLoaded,
    data.defaultSettings.learning.defaultLearningPathId,
    data.defaultSettings.learning.defaultSubjectId,
    enrolledPaths,
    subjectCatalog,
  ]);

  function applyThemePreview(nextTheme: ThemePreference) {
    internalThemeChangeRef.current = nextTheme;
    setThemePreference(nextTheme);
  }

  function persistSharedLanguage(nextLanguage: SettingsLanguage) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // Ignore storage write errors.
    }
  }

  function persistDefaultLearningContext(
    defaultLearningPathId: string,
    defaultSubjectId: string,
  ) {
    try {
      window.localStorage.setItem(
        DEFAULT_CONTEXT_STORAGE_KEY,
        JSON.stringify({defaultLearningPathId, defaultSubjectId}),
      );
    } catch {
      // Ignore storage write errors.
    }
  }

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return data.categories;
    return data.categories.filter((category) => {
      const haystack = `${category.title} ${category.description} ${CATEGORY_SEARCH_KEYWORDS[category.id]}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [data.categories, searchQuery]);

  // Ensure an available category is shown when search narrows the list
  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.some((item) => item.id === activeCategory)
    ) {
      setActiveCategory(filteredCategories[0].id);
    }
  }, [filteredCategories, activeCategory]);

  // Compute validated defaults respecting current enrollments for accurate Reset state
  const effectiveDefaultLearning = useMemo(() => {
    const rawPathId = data.defaultSettings.learning.defaultLearningPathId;
    const rawSubjectId = data.defaultSettings.learning.defaultSubjectId;
    const validPath = enrolledPaths.find((path) => path.id === rawPathId) ?? null;
    if (!validPath) {
      return {
        ...data.defaultSettings.learning,
        defaultLearningPathId: '',
        defaultSubjectId: '',
      };
    }
    const validSubjectIds = getMappedSubjectIds(
      validPath.id,
      enrolledPaths,
      subjectCatalog,
    );
    return {
      ...data.defaultSettings.learning,
      defaultLearningPathId: validPath.id,
      defaultSubjectId: validSubjectIds.includes(rawSubjectId) ? rawSubjectId : '',
    };
  }, [data.defaultSettings.learning, enrolledPaths, subjectCatalog]);

  // Per-category dirty checks (isolated per section)
  const dirtyByCategory: Record<SettingsCategoryId, boolean> = useMemo(() => {
    const generalDirty =
      draftSettings.general.themePreference !==
        appliedSettings.general.themePreference ||
      draftSettings.general.language !== appliedSettings.general.language ||
      draftSettings.general.dateFormat !== appliedSettings.general.dateFormat ||
      draftSettings.notifications.studyReminders !==
        appliedSettings.notifications.studyReminders ||
      draftSettings.notifications.learningTipsUpdates !==
        appliedSettings.notifications.learningTipsUpdates ||
      draftSettings.notifications.testPerformanceAlerts !==
        appliedSettings.notifications.testPerformanceAlerts;

    const notificationsDirty =
      draftSettings.notifications.studyReminders !==
        appliedSettings.notifications.studyReminders ||
      draftSettings.notifications.learningTipsUpdates !==
        appliedSettings.notifications.learningTipsUpdates ||
      draftSettings.notifications.testPerformanceAlerts !==
        appliedSettings.notifications.testPerformanceAlerts ||
      draftSettings.notifications.emailDigest !==
        appliedSettings.notifications.emailDigest ||
      draftSettings.notifications.reminderWindow !==
        appliedSettings.notifications.reminderWindow;

    const learningDirty =
      draftSettings.general.language !== appliedSettings.general.language ||
      draftSettings.learning.defaultLearningPathId !==
        appliedSettings.learning.defaultLearningPathId ||
      draftSettings.learning.defaultSubjectId !==
        appliedSettings.learning.defaultSubjectId ||
      draftSettings.learning.difficultyLevel !==
        appliedSettings.learning.difficultyLevel ||
      draftSettings.learning.dailyGoalMinutes !==
        appliedSettings.learning.dailyGoalMinutes ||
      draftSettings.learning.hinglishCodeHints !==
        appliedSettings.learning.hinglishCodeHints ||
      draftSettings.learning.autoBookmarkWeakTopics !==
        appliedSettings.learning.autoBookmarkWeakTopics;

    const privacyDirty =
      draftSettings.privacy.activityVisibility !==
        appliedSettings.privacy.activityVisibility ||
      draftSettings.privacy.rememberDeviceSession !==
        appliedSettings.privacy.rememberDeviceSession;

    return {
      general: generalDirty,
      notifications: notificationsDirty,
      learning: learningDirty,
      privacy: privacyDirty,
      account: false,
      about: false,
    };
  }, [draftSettings, appliedSettings]);

  const isAtDefaultByCategory: Record<SettingsCategoryId, boolean> =
    useMemo(() => {
      const defaults = data.defaultSettings;
      return {
        general:
          draftSettings.general.themePreference ===
            defaults.general.themePreference &&
          draftSettings.general.language === defaults.general.language &&
          draftSettings.general.dateFormat === defaults.general.dateFormat &&
          draftSettings.notifications.studyReminders ===
            defaults.notifications.studyReminders &&
          draftSettings.notifications.learningTipsUpdates ===
            defaults.notifications.learningTipsUpdates &&
          draftSettings.notifications.testPerformanceAlerts ===
            defaults.notifications.testPerformanceAlerts,
        notifications:
          draftSettings.notifications.studyReminders ===
            defaults.notifications.studyReminders &&
          draftSettings.notifications.learningTipsUpdates ===
            defaults.notifications.learningTipsUpdates &&
          draftSettings.notifications.testPerformanceAlerts ===
            defaults.notifications.testPerformanceAlerts &&
          draftSettings.notifications.emailDigest ===
            defaults.notifications.emailDigest &&
          draftSettings.notifications.reminderWindow ===
            defaults.notifications.reminderWindow,
        learning:
          draftSettings.general.language === defaults.general.language &&
          draftSettings.learning.defaultLearningPathId ===
            effectiveDefaultLearning.defaultLearningPathId &&
          draftSettings.learning.defaultSubjectId ===
            effectiveDefaultLearning.defaultSubjectId &&
          draftSettings.learning.difficultyLevel ===
            effectiveDefaultLearning.difficultyLevel &&
          draftSettings.learning.dailyGoalMinutes ===
            effectiveDefaultLearning.dailyGoalMinutes &&
          draftSettings.learning.hinglishCodeHints ===
            effectiveDefaultLearning.hinglishCodeHints &&
          draftSettings.learning.autoBookmarkWeakTopics ===
            effectiveDefaultLearning.autoBookmarkWeakTopics,
        privacy:
          draftSettings.privacy.activityVisibility ===
            defaults.privacy.activityVisibility &&
          draftSettings.privacy.rememberDeviceSession ===
            defaults.privacy.rememberDeviceSession,
        account: true,
        about: true,
      };
    }, [draftSettings, data.defaultSettings, effectiveDefaultLearning]);

  const showActionBar =
    activeCategory === 'general' ||
    activeCategory === 'notifications' ||
    activeCategory === 'learning' ||
    activeCategory === 'privacy';

  function handleThemeChange(nextTheme: ThemePreference) {
    setDraftSettings((prev) => ({
      ...prev,
      general: {...prev.general, themePreference: nextTheme},
    }));
    applyThemePreview(nextTheme);
    setNoticeMessage(null);
  }

  function handleLanguageChange(nextLanguage: SettingsLanguage) {
    setDraftSettings((prev) => ({
      ...prev,
      general: {...prev.general, language: nextLanguage},
    }));
    setNoticeMessage(null);
  }

  function handleDateFormatChange(nextFormat: SettingsDateFormat) {
    setDraftSettings((prev) => ({
      ...prev,
      general: {...prev.general, dateFormat: nextFormat},
    }));
    setNoticeMessage(null);
  }

  function handleQuickNotificationToggle(
    key: 'studyReminders' | 'learningTipsUpdates' | 'testPerformanceAlerts',
    checked: boolean,
  ) {
    setDraftSettings((prev) => ({
      ...prev,
      notifications: {...prev.notifications, [key]: checked},
    }));
    setNoticeMessage(null);
  }

  function handleUpdateNotifications(
    patch: Partial<NotificationSettingsState>,
  ) {
    setDraftSettings((prev) => ({
      ...prev,
      notifications: {...prev.notifications, ...patch},
    }));
    setNoticeMessage(null);
  }

  function handleChangeDefaultPath(nextPathId: string) {
    setDefaultPathError(null);
    const validSubjectIds = getMappedSubjectIds(
      nextPathId,
      enrolledPaths,
      subjectCatalog,
    );

    const currentSubjectId = draftSettings.learning.defaultSubjectId;
    const isCurrentSubjectValid =
      Boolean(currentSubjectId) && validSubjectIds.includes(currentSubjectId);

    setDraftSettings((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        defaultLearningPathId: nextPathId,
        defaultSubjectId: isCurrentSubjectValid ? currentSubjectId : '',
      },
    }));

    if (nextPathId && validSubjectIds.length > 0 && !isCurrentSubjectValid) {
      setDefaultSubjectError(
        'Select a default subject mapped to this learning path.',
      );
    } else {
      setDefaultSubjectError(null);
    }
    setNoticeMessage(null);
  }

  function handleChangeDefaultSubject(nextSubjectId: string) {
    setDefaultSubjectError(null);
    setDraftSettings((prev) => ({
      ...prev,
      learning: {
        ...prev.learning,
        defaultSubjectId: nextSubjectId,
      },
    }));
    setNoticeMessage(null);
  }

  function handleUpdateLearning(patch: Partial<LearningSettingsState>) {
    setDraftSettings((prev) => ({
      ...prev,
      learning: {...prev.learning, ...patch},
    }));
    if (
      patch.difficultyLevel === 'intermediate' ||
      patch.difficultyLevel === 'advanced'
    ) {
      setNoticeMessage(
        'Intermediate and Advanced tracks are marked Coming Soon. Your preference is saved without restricting access to available lessons.',
      );
      return;
    }
    setNoticeMessage(null);
  }

  function handleUpdatePrivacy(patch: Partial<PrivacySecuritySettingsState>) {
    setDraftSettings((prev) => ({
      ...prev,
      privacy: {...prev.privacy, ...patch},
    }));
    setNoticeMessage(null);
  }

  // Cancel discards ONLY unsaved edits for the currently active category
  function handleCancelActiveSection() {
    if (activeCategory === 'general') {
      setDraftSettings((prev) => ({
        ...prev,
        general: {...appliedSettings.general},
        notifications: {
          ...prev.notifications,
          studyReminders: appliedSettings.notifications.studyReminders,
          learningTipsUpdates: appliedSettings.notifications.learningTipsUpdates,
          testPerformanceAlerts:
            appliedSettings.notifications.testPerformanceAlerts,
        },
      }));
      applyThemePreview(appliedSettings.general.themePreference);
      setNoticeMessage('Unsaved General settings changes were discarded.');
      return;
    }

    if (activeCategory === 'notifications') {
      setDraftSettings((prev) => ({
        ...prev,
        notifications: {...appliedSettings.notifications},
      }));
      setNoticeMessage('Unsaved Notification settings changes were discarded.');
      return;
    }

    if (activeCategory === 'learning') {
      setDefaultPathError(null);
      setDefaultSubjectError(null);
      setDraftSettings((prev) => ({
        ...prev,
        general: {
          ...prev.general,
          language: appliedSettings.general.language,
        },
        learning: {...appliedSettings.learning},
      }));
      setNoticeMessage(
        'Unsaved Learning & Content changes were discarded.',
      );
      return;
    }

    if (activeCategory === 'privacy') {
      setDraftSettings((prev) => ({
        ...prev,
        privacy: {...appliedSettings.privacy},
      }));
      setNoticeMessage(
        'Unsaved Privacy & Security settings changes were discarded.',
      );
    }
  }

  // Reset to Default resets ONLY the active category's draft values to defaults
  function handleResetActiveSection() {
    const defaults = data.defaultSettings;

    if (activeCategory === 'general') {
      setDraftSettings((prev) => ({
        ...prev,
        general: {...defaults.general},
        notifications: {
          ...prev.notifications,
          studyReminders: defaults.notifications.studyReminders,
          learningTipsUpdates: defaults.notifications.learningTipsUpdates,
          testPerformanceAlerts: defaults.notifications.testPerformanceAlerts,
        },
      }));
      applyThemePreview(defaults.general.themePreference);
      setNoticeMessage(
        'General settings reset to default values locally. Click Save to apply or Cancel to revert.',
      );
      return;
    }

    if (activeCategory === 'notifications') {
      setDraftSettings((prev) => ({
        ...prev,
        notifications: {...defaults.notifications},
      }));
      setNoticeMessage(
        'Notification settings reset to default values locally. Click Save to apply or Cancel to revert.',
      );
      return;
    }

    if (activeCategory === 'learning') {
      setDefaultPathError(null);
      setDefaultSubjectError(null);
      setDraftSettings((prev) => ({
        ...prev,
        general: {
          ...prev.general,
          language: defaults.general.language,
        },
        learning: {...effectiveDefaultLearning},
      }));
      setNoticeMessage(
        'Learning & Content preferences reset to default values locally. Click Save to apply or Cancel to revert.',
      );
      return;
    }

    if (activeCategory === 'privacy') {
      setDraftSettings((prev) => ({
        ...prev,
        privacy: {...defaults.privacy},
      }));
      setNoticeMessage(
        'Privacy & Security preferences reset to default values locally. Click Save to apply or Cancel to revert.',
      );
    }
  }

  // Save applies ONLY the active category to local preview state (no fake backend save)
  function handleSaveActiveSection() {
    if (activeCategory === 'general') {
      setAppliedSettings((prev) => ({
        ...prev,
        general: {...draftSettings.general},
        notifications: {
          ...prev.notifications,
          studyReminders: draftSettings.notifications.studyReminders,
          learningTipsUpdates: draftSettings.notifications.learningTipsUpdates,
          testPerformanceAlerts:
            draftSettings.notifications.testPerformanceAlerts,
        },
      }));
      applyThemePreview(draftSettings.general.themePreference);
      persistSharedLanguage(draftSettings.general.language);
      setNoticeMessage(
        'General preferences are applied locally in this browser preview. Server-side account sync will be connected when backend APIs are added.',
      );
      return;
    }

    if (activeCategory === 'notifications') {
      setAppliedSettings((prev) => ({
        ...prev,
        notifications: {...draftSettings.notifications},
      }));
      setNoticeMessage(
        'Notification preferences are updated locally for this preview session. Email and alert delivery will connect in a later backend phase.',
      );
      return;
    }

    if (activeCategory === 'learning') {
      const selectedPathId = draftSettings.learning.defaultLearningPathId;
      const selectedSubId = draftSettings.learning.defaultSubjectId;

      if (selectedPathId) {
        const isEnrolled = enrolledPaths.some(
          (path) => path.id === selectedPathId,
        );
        if (!isEnrolled) {
          const msg =
            'Please choose a valid enrolled learning path before saving.';
          setDefaultPathError(msg);
          setNoticeMessage(msg, 'error');
          return;
        }

        const validSubjectIds = getMappedSubjectIds(
          selectedPathId,
          enrolledPaths,
          subjectCatalog,
        );
        if (validSubjectIds.length > 0 && !validSubjectIds.includes(selectedSubId)) {
          const msg =
            'Select a valid default subject mapped to the selected learning path before saving.';
          setDefaultSubjectError(msg);
          setNoticeMessage(msg, 'error');
          return;
        }
      }

      setDefaultPathError(null);
      setDefaultSubjectError(null);

      setAppliedSettings((prev) => ({
        ...prev,
        general: {
          ...prev.general,
          language: draftSettings.general.language,
        },
        learning: {...draftSettings.learning},
      }));
      persistSharedLanguage(draftSettings.general.language);
      persistDefaultLearningContext(selectedPathId, selectedSubId);
      setNoticeMessage(
        'Learning & Content preferences are saved locally in this browser preview. Your active learning context and progress remain unchanged.',
      );
      return;
    }

    if (activeCategory === 'privacy') {
      setAppliedSettings((prev) => ({
        ...prev,
        privacy: {...draftSettings.privacy},
      }));
      setNoticeMessage(
        'Privacy preferences are updated locally for this preview session. Account-level security enforcement will connect with backend authentication.',
      );
    }
  }

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <SettingsHeaderBar />

      <SettingsOverviewBanner />

      {notice && <AlertBanner tone={notice.tone} message={notice.message} />}

      {filteredCategories.length === 0 ? (
        <DashboardCard>
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <p className="type-small font-semibold text-ink">
              No settings matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="type-caption text-ink-secondary">
              Try searching for theme, language, reminders, learning, privacy, or account.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-1 inline-flex min-h-control items-center rounded-control border border-border bg-canvas px-4 type-small font-medium text-brand hover:bg-brand-soft transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Clear Search
            </button>
          </div>
        </DashboardCard>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Settings Category Navigation */}
          <div className="lg:col-span-4">
            <SettingsCategoryNav
              categories={filteredCategories}
              activeCategory={activeCategory}
              dirtyCategories={dirtyByCategory}
              onSelectCategory={(categoryId) => {
                setActiveCategory(categoryId);
                setNoticeMessage(null);
              }}
            />
          </div>

          {/* Right Active Settings Panel */}
          <div className="lg:col-span-8">
            <DashboardCard>
              <div
                id={`settings-panel-${activeCategory}`}
                role="tabpanel"
                aria-labelledby={`settings-tab-${activeCategory}`}
              >
                {activeCategory === 'general' && (
                  <GeneralSettingsPanel
                    general={draftSettings.general}
                    notifications={draftSettings.notifications}
                    options={data.options}
                    onChangeTheme={handleThemeChange}
                    onChangeLanguage={handleLanguageChange}
                    onChangeDateFormat={handleDateFormatChange}
                    onToggleNotification={handleQuickNotificationToggle}
                  />
                )}

                {activeCategory === 'notifications' && (
                  <NotificationsSettingsPanel
                    notifications={draftSettings.notifications}
                    options={data.options}
                    onUpdateNotifications={handleUpdateNotifications}
                  />
                )}

                {activeCategory === 'learning' && (
                  <LearningSettingsPanel
                    language={draftSettings.general.language}
                    learning={draftSettings.learning}
                    options={data.options}
                    enrolledPaths={enrolledPaths}
                    subjectCatalog={subjectCatalog}
                    activePath={activePath}
                    activeSubject={selectedSubject}
                    defaultPathError={defaultPathError}
                    defaultSubjectError={defaultSubjectError}
                    onChangeLanguage={handleLanguageChange}
                    onChangeDefaultPath={handleChangeDefaultPath}
                    onChangeDefaultSubject={handleChangeDefaultSubject}
                    onUpdateLearning={handleUpdateLearning}
                  />
                )}

                {activeCategory === 'privacy' && (
                  <PrivacySecurityPanel
                    privacy={draftSettings.privacy}
                    options={data.options}
                    onUpdatePrivacy={handleUpdatePrivacy}
                    onPlaceholderAction={(msg) => setNoticeMessage(msg)}
                  />
                )}

                {activeCategory === 'account' && (
                  <AccountSettingsPanel
                    account={resolvedAccountSummary}
                    onPlaceholderAction={(msg) => setNoticeMessage(msg)}
                  />
                )}

                {activeCategory === 'about' && (
                  <AboutSettingsPanel
                    about={data.about}
                    onPlaceholderAction={(msg) => setNoticeMessage(msg)}
                  />
                )}

                {showActionBar && (
                  <SettingsActionBar
                    hasUnsavedChanges={dirtyByCategory[activeCategory]}
                    isAtDefault={isAtDefaultByCategory[activeCategory]}
                    onResetToDefault={handleResetActiveSection}
                    onCancel={handleCancelActiveSection}
                    onSaveChanges={handleSaveActiveSection}
                  />
                )}
              </div>
            </DashboardCard>
          </div>
        </div>
      )}
    </div>
  );
}
