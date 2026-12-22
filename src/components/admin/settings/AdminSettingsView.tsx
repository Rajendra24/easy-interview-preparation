'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Home,
  RotateCcw,
  Save,
} from 'lucide-react';
import {useTheme} from '@/components/ThemeProvider';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {Button} from '@/components/ui/Button';
import {
  DEFAULT_ADMIN_SETTINGS,
  areAdminSettingsEqual,
  cloneAdminSettings,
  loadStoredAdminSettings,
  sanitizeAdminSettings,
  saveStoredAdminSettings,
  validateAdminSettings,
} from '@/data/adminSettings';
import type {
  AdminSettings,
  AdminSettingsSectionId,
  AdminSettingsValidationErrors,
  AdminTheme,
} from '@/types/adminSettings';
import {
  AdminProfileSection,
  AdminSecuritySection,
} from './AdminSettingsAccountSections';
import {
  AppearanceCard,
  ContentReviewPreferencesCard,
  GeneralSettingsCard,
  NotificationsCard,
} from './AdminSettingsGeneralSections';
import {AdminSettingsConfirmDialog} from './AdminSettingsModals';
import {AdminSettingsNavigation} from './AdminSettingsNavigation';
import {AdminSettingsSidePanels} from './AdminSettingsSidePanels';

export function AdminSettingsView() {
  const router = useRouter();
  const {theme, themePreference, mounted, setThemePreference} = useTheme();
  const {notify} = useAdminWorkspace();

  const [activeSection, setActiveSection] =
    useState<AdminSettingsSectionId>('general');
  const [savedSnapshot, setSavedSnapshot] = useState<AdminSettings>(() =>
    cloneAdminSettings(DEFAULT_ADMIN_SETTINGS),
  );
  const [draftSettings, setDraftSettings] = useState<AdminSettings>(() =>
    cloneAdminSettings(DEFAULT_ADMIN_SETTINGS),
  );
  const [errors, setErrors] = useState<AdminSettingsValidationErrors>({});
  const [hydrated, setHydrated] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  // Hydrate browser-local non-sensitive preferences and sync with ThemeProvider after mount.
  useEffect(() => {
    if (!mounted || hydrated) return;

    const stored = loadStoredAdminSettings();
    const initial = stored ?? cloneAdminSettings(DEFAULT_ADMIN_SETTINGS);
    const activeThemePref: AdminTheme =
      themePreference === 'dark' ||
      themePreference === 'light' ||
      themePreference === 'system'
        ? themePreference
        : initial.appearance.theme;

    const hydratedSettings: AdminSettings = {
      ...initial,
      appearance: {
        ...initial.appearance,
        theme: activeThemePref,
      },
    };

    setSavedSnapshot(cloneAdminSettings(hydratedSettings));
    setDraftSettings(cloneAdminSettings(hydratedSettings));
    setHydrated(true);
  }, [mounted, hydrated, themePreference]);

  // Keep Appearance > Admin Theme synchronized when the header theme toggle changes externally.
  useEffect(() => {
    if (!hydrated || !mounted) return;
    setDraftSettings((prev) => {
      if (prev.appearance.theme === themePreference) return prev;
      return {
        ...prev,
        appearance: {
          ...prev.appearance,
          theme: themePreference,
        },
      };
    });
  }, [themePreference, hydrated, mounted]);

  const hasUnsavedChanges = useMemo(
    () => !areAdminSettingsEqual(draftSettings, savedSnapshot),
    [draftSettings, savedSnapshot],
  );

  // Warn before closing or reloading the browser tab with unsaved changes.
  useEffect(() => {
    if (!hasUnsavedChanges) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Intercept internal link clicks when unsaved changes exist.
  useEffect(() => {
    if (!hasUnsavedChanges) return;

    function handleDocumentLinkClick(event: globalThis.MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hrefAttr = anchor.getAttribute('href');
      if (!hrefAttr || hrefAttr.startsWith('#')) return;

      const nextUrl = new URL(anchor.href, window.location.href);
      if (
        nextUrl.origin === window.location.origin &&
        nextUrl.pathname === window.location.pathname &&
        nextUrl.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      setPendingHref(`${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    }

    document.addEventListener('click', handleDocumentLinkClick, true);
    return () =>
      document.removeEventListener('click', handleDocumentLinkClick, true);
  }, [hasUnsavedChanges]);

  function handleSaveChanges() {
    const nextErrors = validateAdminSettings(draftSettings);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (
        nextErrors.platformName ||
        nextErrors.supportEmail ||
        nextErrors.defaultLanguage ||
        nextErrors.timeZone ||
        nextErrors.dateFormat ||
        nextErrors.platformDescription
      ) {
        setActiveSection('general');
      } else if (
        nextErrors.fullName ||
        nextErrors.profileEmail ||
        nextErrors.contactNumber ||
        nextErrors.profileBio
      ) {
        setActiveSection('profile');
      } else if (nextErrors.sessionTimeoutMinutes) {
        setActiveSection('security');
      } else if (
        nextErrors.defaultContentStatus ||
        nextErrors.reviewReminderDays ||
        nextErrors.defaultQuestionDifficulty
      ) {
        setActiveSection('content-review');
      }

      notify('Please fix the highlighted validation errors before saving.');
      return;
    }

    const sanitized = sanitizeAdminSettings({
      ...draftSettings,
      lastUpdatedAt: new Date().toISOString(),
    });

    setThemePreference(sanitized.appearance.theme);
    const persisted = saveStoredAdminSettings(sanitized);

    setSavedSnapshot(cloneAdminSettings(sanitized));
    setDraftSettings(cloneAdminSettings(sanitized));
    setErrors({});

    notify(
      persisted
        ? 'Settings saved to browser-local storage (UI-only mode; no backend database updated).'
        : 'Settings updated for this session (UI-only mode).',
    );
  }

  function handleConfirmReset() {
    const restored = cloneAdminSettings(savedSnapshot);
    setDraftSettings(restored);
    setErrors({});
    setThemePreference(restored.appearance.theme);
    setIsResetDialogOpen(false);
    notify('Unsaved settings changes have been discarded.');
  }

  function handleThemeChange(nextTheme: AdminTheme) {
    setThemePreference(nextTheme);
    setDraftSettings((prev) => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        theme: nextTheme,
      },
    }));
  }

  function handleCompactToggle(compactLayout: boolean) {
    setDraftSettings((prev) => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        compactLayout,
      },
    }));
  }

  function handleBreadcrumbClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    if (!hasUnsavedChanges) return;
    event.preventDefault();
    setPendingHref(href);
  }

  function handleConfirmLeave() {
    const target = pendingHref;
    setPendingHref(null);
    setThemePreference(savedSnapshot.appearance.theme);
    setDraftSettings(cloneAdminSettings(savedSnapshot));
    if (target) {
      router.push(target);
    }
  }

  const isCompact = draftSettings.appearance.compactLayout;
  const errorCount = Object.keys(errors).length;

  return (
    <div
      data-compact-layout={isCompact ? 'true' : 'false'}
      className={`flex flex-col ${isCompact ? 'gap-4' : 'gap-5 sm:gap-6'}`}
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 type-small">
        <Link
          href="/admin"
          onClick={(event) => handleBreadcrumbClick(event, '/admin')}
          className="inline-flex items-center gap-1.5 font-medium text-ink-secondary transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-control"
        >
          <Home className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
          <span>Admin</span>
        </Link>
        <ChevronRight
          className="h-4 w-4 shrink-0 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span aria-current="page" className="font-semibold text-ink">
          Settings
        </span>
      </nav>

      {/* Page Heading & Header Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="type-h1 font-bold text-ink">Admin Settings</h1>
          <p className="mt-1 type-body text-ink-secondary">
            Manage your admin profile, platform preferences and content review settings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <Button
            type="button"
            variant="secondary"
            size="md"
            disabled={!hasUnsavedChanges}
            leftIcon={<RotateCcw className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
            onClick={() => setIsResetDialogOpen(true)}
          >
            Reset Changes
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            leftIcon={<Save className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
            onClick={handleSaveChanges}
          >
            Save Changes
          </Button>
        </div>
      </div>

      {/* Unsaved Changes & Validation Notice */}
      {(hasUnsavedChanges || errorCount > 0) && (
        <div
          role="status"
          aria-live="polite"
          className={`flex flex-wrap items-center justify-between gap-3 rounded-card-compact border px-4 py-3 ${
            errorCount > 0
              ? 'border-error/30 bg-error-bg text-error-text'
              : 'border-warning/35 bg-warning-bg text-warning-text'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <p className="type-small font-medium">
              {errorCount > 0
                ? `Please resolve ${errorCount} validation ${
                    errorCount === 1 ? 'issue' : 'issues'
                  } before saving.`
                : 'You have unsaved settings changes.'}
            </p>
          </div>
          {hasUnsavedChanges && (
            <button
              type="button"
              onClick={() => setIsResetDialogOpen(true)}
              className="type-caption font-semibold underline underline-offset-2 hover:opacity-80 cursor-pointer"
            >
              Discard unsaved changes
            </button>
          )}
        </div>
      )}

      {/* Main Three-Column Layout */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 ${isCompact ? 'gap-4' : 'gap-5'}`}>
        {/* Left Column — Settings Navigation */}
        <div className="lg:col-span-3 xl:col-span-2">
          <div className="lg:sticky lg:top-20">
            <AdminSettingsNavigation
              activeSection={activeSection}
              onSelectSection={setActiveSection}
              compact={isCompact}
            />
          </div>
        </div>

        {/* Center Column — Settings Forms */}
        <div className={`lg:col-span-9 xl:col-span-7 flex flex-col ${isCompact ? 'gap-4' : 'gap-5'}`}>
          {activeSection === 'general' && (
            <>
              <GeneralSettingsCard
                general={draftSettings.general}
                errors={errors}
                compact={isCompact}
                onChange={(updater) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    general: updater(prev.general),
                  }))
                }
              />

              <ContentReviewPreferencesCard
                contentReview={draftSettings.contentReview}
                errors={errors}
                compact={isCompact}
                onChange={(updater) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    contentReview: updater(prev.contentReview),
                  }))
                }
              />

              <div className={`grid grid-cols-1 md:grid-cols-2 ${isCompact ? 'gap-4' : 'gap-5'}`}>
                <NotificationsCard
                  notifications={draftSettings.notifications}
                  compact={isCompact}
                  onChange={(updater) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      notifications: updater(prev.notifications),
                    }))
                  }
                />

                <AppearanceCard
                  appearance={draftSettings.appearance}
                  mounted={mounted}
                  compact={isCompact}
                  onSelectTheme={handleThemeChange}
                  onToggleCompactLayout={handleCompactToggle}
                />
              </div>
            </>
          )}

          {activeSection === 'profile' && (
            <AdminProfileSection
              profile={draftSettings.profile}
              errors={errors}
              compact={isCompact}
              onChange={(updater) =>
                setDraftSettings((prev) => ({
                  ...prev,
                  profile: updater(prev.profile),
                }))
              }
            />
          )}

          {activeSection === 'security' && (
            <AdminSecuritySection
              security={draftSettings.security}
              errors={errors}
              compact={isCompact}
              onChange={(updater) =>
                setDraftSettings((prev) => ({
                  ...prev,
                  security: updater(prev.security),
                }))
              }
            />
          )}

          {activeSection === 'notifications' && (
            <>
              <NotificationsCard
                notifications={draftSettings.notifications}
                compact={isCompact}
                onChange={(updater) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    notifications: updater(prev.notifications),
                  }))
                }
              />
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  leftIcon={<ArrowLeft className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
                  onClick={() => setActiveSection('general')}
                >
                  View All Platform Settings
                </Button>
              </div>
            </>
          )}

          {activeSection === 'content-review' && (
            <>
              <ContentReviewPreferencesCard
                contentReview={draftSettings.contentReview}
                errors={errors}
                compact={isCompact}
                onChange={(updater) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    contentReview: updater(prev.contentReview),
                  }))
                }
              />
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  leftIcon={<ArrowLeft className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
                  onClick={() => setActiveSection('general')}
                >
                  View All Platform Settings
                </Button>
              </div>
            </>
          )}

          {activeSection === 'appearance' && (
            <>
              <AppearanceCard
                appearance={draftSettings.appearance}
                mounted={mounted}
                compact={isCompact}
                onSelectTheme={handleThemeChange}
                onToggleCompactLayout={handleCompactToggle}
              />
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  leftIcon={<ArrowLeft className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
                  onClick={() => setActiveSection('general')}
                >
                  View All Platform Settings
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Right Column — Settings Overview & Quick Tips */}
        <div className="lg:col-span-12 xl:col-span-3">
          <AdminSettingsSidePanels
            roleLabel={draftSettings.profile.roleLabel}
            maintenanceMode={draftSettings.general.maintenanceMode}
            themePreference={draftSettings.appearance.theme}
            resolvedTheme={theme}
            mounted={mounted}
            lastUpdatedAt={draftSettings.lastUpdatedAt}
            compact={isCompact}
          />
        </div>
      </div>

      {/* Reset Changes Confirmation Dialog */}
      <AdminSettingsConfirmDialog
        isOpen={isResetDialogOpen}
        title="Reset Unsaved Changes?"
        description="This will discard your unsaved changes across all settings sections and restore your most recently saved preferences."
        confirmLabel="Reset Changes"
        cancelLabel="Keep Editing"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetDialogOpen(false)}
      />

      {/* Unsaved Navigation Confirmation Dialog */}
      <AdminSettingsConfirmDialog
        isOpen={pendingHref !== null}
        title="Unsaved Settings Changes"
        description="You have unsaved changes on Admin Settings. Leaving this page now will discard those edits."
        confirmLabel="Discard & Leave"
        cancelLabel="Stay Here"
        onConfirm={handleConfirmLeave}
        onCancel={() => setPendingHref(null)}
      />
    </div>
  );
}
