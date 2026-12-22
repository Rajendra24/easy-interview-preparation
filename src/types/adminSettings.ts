import type {ThemePreference} from '@/components/ThemeProvider';

export type AdminTheme = ThemePreference;

export type AdminSettingsSectionId =
  | 'general'
  | 'profile'
  | 'security'
  | 'notifications'
  | 'content-review'
  | 'appearance';

export type AdminDefaultLanguage = 'english' | 'hindi';

export type AdminTimeZoneId =
  | 'Asia/Kolkata'
  | 'UTC'
  | 'America/New_York'
  | 'America/Los_Angeles';

export type AdminDateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';

export type AdminDefaultContentStatus = 'draft' | 'in_review';

export type AdminQuestionDifficulty =
  | 'beginner'
  | 'intermediate'
  | 'advanced';

export type AdminReviewReminderValue = 'disabled' | '1' | '3' | '7';

export type AdminSessionTimeoutValue = '15' | '30' | '60' | '120';

export interface AdminGeneralSettings {
  platformName: string;
  supportEmail: string;
  defaultLanguage: AdminDefaultLanguage;
  timeZone: AdminTimeZoneId;
  dateFormat: AdminDateFormat;
  platformDescription: string;
  maintenanceMode: boolean;
}

export interface AdminProfileSettings {
  fullName: string;
  email: string;
  roleLabel: string;
  contactNumber: string;
  bio: string;
}

export interface AdminSecurityPreferenceSettings {
  sessionTimeoutMinutes: AdminSessionTimeoutValue;
  loginNotifications: boolean;
}

export interface AdminContentReviewSettings {
  defaultContentStatus: AdminDefaultContentStatus;
  requireApprovalBeforePublishing: boolean;
  autoAssignReviews: boolean;
  reviewReminderDays: number | null;
  defaultQuestionDifficulty: AdminQuestionDifficulty;
}

export interface AdminNotificationSettings {
  emailNotifications: boolean;
  newContentSubmission: boolean;
  reviewDecisionAlerts: boolean;
  weeklySummary: boolean;
}

export interface AdminAppearanceSettings {
  theme: AdminTheme;
  compactLayout: boolean;
}

export interface AdminSettings {
  general: AdminGeneralSettings;
  profile: AdminProfileSettings;
  security: AdminSecurityPreferenceSettings;
  contentReview: AdminContentReviewSettings;
  notifications: AdminNotificationSettings;
  appearance: AdminAppearanceSettings;
  lastUpdatedAt: string;
}

export type AdminSettingsValidationErrors = Partial<{
  platformName: string;
  supportEmail: string;
  defaultLanguage: string;
  timeZone: string;
  dateFormat: string;
  platformDescription: string;
  fullName: string;
  profileEmail: string;
  contactNumber: string;
  profileBio: string;
  sessionTimeoutMinutes: string;
  defaultContentStatus: string;
  reviewReminderDays: string;
  defaultQuestionDifficulty: string;
}>;

export interface AdminSettingsNavItem {
  id: AdminSettingsSectionId;
  label: string;
}

export interface AdminQuickTipItem {
  id: string;
  title: string;
  description: string;
}

export interface AdminPasswordFormState {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export type AdminPasswordValidationErrors = Partial<
  Record<keyof AdminPasswordFormState, string>
>;
