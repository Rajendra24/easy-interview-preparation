import type {SelectDropdownOption} from '@/components/ui/SelectDropdown';
import type {
  AdminContentReviewSettings,
  AdminDateFormat,
  AdminDefaultContentStatus,
  AdminDefaultLanguage,
  AdminPasswordFormState,
  AdminPasswordValidationErrors,
  AdminQuestionDifficulty,
  AdminQuickTipItem,
  AdminReviewReminderValue,
  AdminSessionTimeoutValue,
  AdminSettings,
  AdminSettingsNavItem,
  AdminSettingsValidationErrors,
  AdminTimeZoneId,
} from '@/types/adminSettings';

export const ADMIN_SETTINGS_STORAGE_KEY = 'eip_admin_settings_v1';

export const ADMIN_SETTINGS_NAV_ITEMS: AdminSettingsNavItem[] = [
  {id: 'general', label: 'General Settings'},
  {id: 'profile', label: 'Admin Profile'},
  {id: 'security', label: 'Security'},
  {id: 'notifications', label: 'Notifications'},
  {id: 'content-review', label: 'Content & Review'},
  {id: 'appearance', label: 'Appearance'},
];

export const ADMIN_LANGUAGE_OPTIONS: SelectDropdownOption<AdminDefaultLanguage>[] =
  [
    {value: 'english', label: 'English'},
    {value: 'hindi', label: 'Hindi'},
  ];

export const ADMIN_TIMEZONE_OPTIONS: SelectDropdownOption<AdminTimeZoneId>[] = [
  {value: 'Asia/Kolkata', label: '(GMT+05:30) India Standard Time'},
  {value: 'UTC', label: '(GMT+00:00) Coordinated Universal Time (UTC)'},
  {value: 'America/New_York', label: '(GMT-05:00) Eastern Time (US & Canada)'},
  {
    value: 'America/Los_Angeles',
    label: '(GMT-08:00) Pacific Time (US & Canada)',
  },
];

export const ADMIN_DATE_FORMAT_OPTIONS: SelectDropdownOption<AdminDateFormat>[] =
  [
    {value: 'DD/MM/YYYY', label: 'DD/MM/YYYY'},
    {value: 'MM/DD/YYYY', label: 'MM/DD/YYYY'},
    {value: 'YYYY-MM-DD', label: 'YYYY-MM-DD'},
  ];

export const ADMIN_CONTENT_STATUS_OPTIONS: SelectDropdownOption<AdminDefaultContentStatus>[] =
  [
    {value: 'draft', label: 'Draft'},
    {value: 'in_review', label: 'In Review'},
  ];

export const ADMIN_REVIEW_REMINDER_OPTIONS: SelectDropdownOption<AdminReviewReminderValue>[] =
  [
    {value: 'disabled', label: 'Disabled'},
    {value: '1', label: '1 Day'},
    {value: '3', label: '3 Days'},
    {value: '7', label: '7 Days'},
  ];

export const ADMIN_QUESTION_DIFFICULTY_OPTIONS: SelectDropdownOption<AdminQuestionDifficulty>[] =
  [
    {value: 'beginner', label: 'Beginner'},
    {value: 'intermediate', label: 'Intermediate'},
    {value: 'advanced', label: 'Advanced'},
  ];

export const ADMIN_SESSION_TIMEOUT_OPTIONS: SelectDropdownOption<AdminSessionTimeoutValue>[] =
  [
    {value: '15', label: '15 Minutes'},
    {value: '30', label: '30 Minutes'},
    {value: '60', label: '1 Hour'},
    {value: '120', label: '2 Hours'},
  ];

export const ADMIN_QUICK_TIPS_ITEMS: AdminQuickTipItem[] = [
  {
    id: 'tip-platform-details',
    title: 'Keep Platform Details Updated',
    description:
      'Maintain correct platform name, support email and description.',
  },
  {
    id: 'tip-review-approval',
    title: 'Use Review Approval',
    description:
      'Enable approval to ensure high-quality content for learners.',
  },
  {
    id: 'tip-notifications',
    title: 'Configure Notifications',
    description:
      'Turn on the notifications that are relevant for your review and content workflow.',
  },
  {
    id: 'tip-theme',
    title: 'Choose a Comfortable Theme',
    description: 'Use Light, Dark or System theme based on your preference.',
  },
];

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  general: {
    platformName: 'Easy Interview Preparation',
    supportEmail: 'support@easyinterview.com',
    defaultLanguage: 'english',
    timeZone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    platformDescription:
      'A comprehensive platform for interview preparation with structured learning paths, lessons, practice questions and real interview questions.',
    maintenanceMode: false,
  },
  profile: {
    fullName: 'Admin',
    email: 'admin@eip.com',
    roleLabel: 'Super Admin',
    contactNumber: '',
    bio: 'Manages categories, learning paths, content review workflows and Admin Panel preferences.',
  },
  security: {
    sessionTimeoutMinutes: '30',
    loginNotifications: true,
  },
  contentReview: {
    defaultContentStatus: 'draft',
    requireApprovalBeforePublishing: true,
    autoAssignReviews: false,
    reviewReminderDays: 3,
    defaultQuestionDifficulty: 'beginner',
  },
  notifications: {
    emailNotifications: true,
    newContentSubmission: true,
    reviewDecisionAlerts: true,
    weeklySummary: false,
  },
  appearance: {
    theme: 'light',
    compactLayout: false,
  },
  lastUpdatedAt: '2025-01-16T18:30:00Z',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

const VALID_LANGUAGES = new Set<string>(
  ADMIN_LANGUAGE_OPTIONS.map((item) => item.value),
);
const VALID_TIMEZONES = new Set<string>(
  ADMIN_TIMEZONE_OPTIONS.map((item) => item.value),
);
const VALID_DATE_FORMATS = new Set<string>(
  ADMIN_DATE_FORMAT_OPTIONS.map((item) => item.value),
);
const VALID_CONTENT_STATUSES = new Set<string>(
  ADMIN_CONTENT_STATUS_OPTIONS.map((item) => item.value),
);
const VALID_DIFFICULTIES = new Set<string>(
  ADMIN_QUESTION_DIFFICULTY_OPTIONS.map((item) => item.value),
);
const VALID_SESSION_TIMEOUTS = new Set<string>(
  ADMIN_SESSION_TIMEOUT_OPTIONS.map((item) => item.value),
);
const VALID_REMINDER_DAYS = new Set<number | null>([null, 1, 3, 7]);
const VALID_THEMES = new Set<string>(['light', 'dark', 'system']);

export function cloneAdminSettings(settings: AdminSettings): AdminSettings {
  return {
    general: {...settings.general},
    profile: {...settings.profile},
    security: {...settings.security},
    contentReview: {...settings.contentReview},
    notifications: {...settings.notifications},
    appearance: {...settings.appearance},
    lastUpdatedAt: settings.lastUpdatedAt,
  };
}

export function reviewReminderDaysToOption(
  days: number | null,
): AdminReviewReminderValue {
  if (days === 1) return '1';
  if (days === 3) return '3';
  if (days === 7) return '7';
  return 'disabled';
}

export function optionToReviewReminderDays(
  option: AdminReviewReminderValue,
): number | null {
  if (option === '1') return 1;
  if (option === '3') return 3;
  if (option === '7') return 7;
  return null;
}

export function formatDatePreview(dateFormat: AdminDateFormat): string {
  switch (dateFormat) {
    case 'MM/DD/YYYY':
      return '01/16/2025';
    case 'YYYY-MM-DD':
      return '2025-01-16';
    case 'DD/MM/YYYY':
    default:
      return '16/01/2025';
  }
}

export function formatSettingsLastUpdated(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return 'Jan 16, 2025, 06:30 PM';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(parsed);
}

export function sanitizeAdminSettings(settings: AdminSettings): AdminSettings {
  return {
    ...settings,
    general: {
      ...settings.general,
      platformName: settings.general.platformName.trim(),
      supportEmail: settings.general.supportEmail.trim(),
    },
    profile: {
      ...settings.profile,
      fullName: settings.profile.fullName.trim(),
      email: settings.profile.email.trim(),
      roleLabel: DEFAULT_ADMIN_SETTINGS.profile.roleLabel,
      contactNumber: settings.profile.contactNumber.trim(),
      bio: settings.profile.bio.trim(),
    },
  };
}

export function validateAdminSettings(
  settings: AdminSettings,
): AdminSettingsValidationErrors {
  const errors: AdminSettingsValidationErrors = {};
  const trimmedPlatformName = settings.general.platformName.trim();
  const trimmedSupportEmail = settings.general.supportEmail.trim();
  const trimmedFullName = settings.profile.fullName.trim();
  const trimmedProfileEmail = settings.profile.email.trim();
  const trimmedPhone = settings.profile.contactNumber.trim();

  if (!trimmedPlatformName) {
    errors.platformName = 'Platform Name is required.';
  } else if (trimmedPlatformName.length < 3) {
    errors.platformName = 'Platform Name must be at least 3 characters.';
  } else if (trimmedPlatformName.length > 100) {
    errors.platformName = 'Platform Name cannot exceed 100 characters.';
  }

  if (!trimmedSupportEmail) {
    errors.supportEmail = 'Support Email is required.';
  } else if (trimmedSupportEmail.length > 254) {
    errors.supportEmail = 'Support Email cannot exceed 254 characters.';
  } else if (!EMAIL_REGEX.test(trimmedSupportEmail)) {
    errors.supportEmail = 'Enter a valid support email address.';
  }

  if (!VALID_LANGUAGES.has(settings.general.defaultLanguage)) {
    errors.defaultLanguage = 'Select a supported default language.';
  }

  if (!VALID_TIMEZONES.has(settings.general.timeZone)) {
    errors.timeZone = 'Select a valid time zone.';
  }

  if (!VALID_DATE_FORMATS.has(settings.general.dateFormat)) {
    errors.dateFormat = 'Select a valid date format.';
  }

  if (settings.general.platformDescription.length > 500) {
    errors.platformDescription =
      'Platform Description cannot exceed 500 characters.';
  }

  if (!trimmedFullName) {
    errors.fullName = 'Full Name is required.';
  } else if (trimmedFullName.length < 2) {
    errors.fullName = 'Full Name must be at least 2 characters.';
  } else if (trimmedFullName.length > 80) {
    errors.fullName = 'Full Name cannot exceed 80 characters.';
  }

  if (!trimmedProfileEmail) {
    errors.profileEmail = 'Email Address is required.';
  } else if (trimmedProfileEmail.length > 254) {
    errors.profileEmail = 'Email Address cannot exceed 254 characters.';
  } else if (!EMAIL_REGEX.test(trimmedProfileEmail)) {
    errors.profileEmail = 'Enter a valid admin email address.';
  }

  if (trimmedPhone && !PHONE_REGEX.test(trimmedPhone)) {
    errors.contactNumber =
      'Enter a valid contact number (7 to 20 digits/symbols).';
  }

  if (settings.profile.bio.length > 300) {
    errors.profileBio = 'Profile Bio cannot exceed 300 characters.';
  }

  if (!VALID_SESSION_TIMEOUTS.has(settings.security.sessionTimeoutMinutes)) {
    errors.sessionTimeoutMinutes = 'Select a valid session timeout option.';
  }

  if (!VALID_CONTENT_STATUSES.has(settings.contentReview.defaultContentStatus)) {
    errors.defaultContentStatus = 'Select a supported default content status.';
  }

  if (!VALID_REMINDER_DAYS.has(settings.contentReview.reviewReminderDays)) {
    errors.reviewReminderDays = 'Select a valid review reminder interval.';
  }

  if (
    !VALID_DIFFICULTIES.has(settings.contentReview.defaultQuestionDifficulty)
  ) {
    errors.defaultQuestionDifficulty =
      'Select a supported default question difficulty.';
  }

  return errors;
}

export function validatePasswordForm(
  form: AdminPasswordFormState,
): AdminPasswordValidationErrors {
  const errors: AdminPasswordValidationErrors = {};

  if (!form.currentPassword) {
    errors.currentPassword = 'Enter your current password.';
  }

  if (!form.newPassword) {
    errors.newPassword = 'Enter a new password.';
  } else if (form.newPassword.length < 8) {
    errors.newPassword = 'New password must be at least 8 characters.';
  } else if (form.newPassword === form.currentPassword) {
    errors.newPassword =
      'New password must be different from the current password.';
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Confirm your new password.';
  } else if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = 'New password and confirmation do not match.';
  }

  return errors;
}

export function areAdminSettingsEqual(
  a: AdminSettings,
  b: AdminSettings,
): boolean {
  return (
    a.general.platformName === b.general.platformName &&
    a.general.supportEmail === b.general.supportEmail &&
    a.general.defaultLanguage === b.general.defaultLanguage &&
    a.general.timeZone === b.general.timeZone &&
    a.general.dateFormat === b.general.dateFormat &&
    a.general.platformDescription === b.general.platformDescription &&
    a.general.maintenanceMode === b.general.maintenanceMode &&
    a.profile.fullName === b.profile.fullName &&
    a.profile.email === b.profile.email &&
    a.profile.contactNumber === b.profile.contactNumber &&
    a.profile.bio === b.profile.bio &&
    a.security.sessionTimeoutMinutes === b.security.sessionTimeoutMinutes &&
    a.security.loginNotifications === b.security.loginNotifications &&
    a.contentReview.defaultContentStatus ===
      b.contentReview.defaultContentStatus &&
    a.contentReview.requireApprovalBeforePublishing ===
      b.contentReview.requireApprovalBeforePublishing &&
    a.contentReview.autoAssignReviews ===
      b.contentReview.autoAssignReviews &&
    a.contentReview.reviewReminderDays ===
      b.contentReview.reviewReminderDays &&
    a.contentReview.defaultQuestionDifficulty ===
      b.contentReview.defaultQuestionDifficulty &&
    a.notifications.emailNotifications ===
      b.notifications.emailNotifications &&
    a.notifications.newContentSubmission ===
      b.notifications.newContentSubmission &&
    a.notifications.reviewDecisionAlerts ===
      b.notifications.reviewDecisionAlerts &&
    a.notifications.weeklySummary === b.notifications.weeklySummary &&
    a.appearance.theme === b.appearance.theme &&
    a.appearance.compactLayout === b.appearance.compactLayout
  );
}

export function loadStoredAdminSettings(): AdminSettings | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(ADMIN_SETTINGS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminSettings>;
    if (!parsed || typeof parsed !== 'object') return null;

    const base = cloneAdminSettings(DEFAULT_ADMIN_SETTINGS);

    const general = parsed.general;
    if (general && typeof general === 'object') {
      if (typeof general.platformName === 'string') {
        base.general.platformName = general.platformName.slice(0, 100);
      }
      if (typeof general.supportEmail === 'string') {
        base.general.supportEmail = general.supportEmail.slice(0, 254);
      }
      if (
        typeof general.defaultLanguage === 'string' &&
        VALID_LANGUAGES.has(general.defaultLanguage)
      ) {
        base.general.defaultLanguage =
          general.defaultLanguage as AdminDefaultLanguage;
      }
      if (
        typeof general.timeZone === 'string' &&
        VALID_TIMEZONES.has(general.timeZone)
      ) {
        base.general.timeZone = general.timeZone as AdminTimeZoneId;
      }
      if (
        typeof general.dateFormat === 'string' &&
        VALID_DATE_FORMATS.has(general.dateFormat)
      ) {
        base.general.dateFormat = general.dateFormat as AdminDateFormat;
      }
      if (typeof general.platformDescription === 'string') {
        base.general.platformDescription =
          general.platformDescription.slice(0, 500);
      }
      if (typeof general.maintenanceMode === 'boolean') {
        base.general.maintenanceMode = general.maintenanceMode;
      }
    }

    const profile = parsed.profile;
    if (profile && typeof profile === 'object') {
      if (typeof profile.fullName === 'string') {
        base.profile.fullName = profile.fullName.slice(0, 80);
      }
      if (typeof profile.email === 'string') {
        base.profile.email = profile.email.slice(0, 254);
      }
      if (typeof profile.contactNumber === 'string') {
        base.profile.contactNumber = profile.contactNumber.slice(0, 20);
      }
      if (typeof profile.bio === 'string') {
        base.profile.bio = profile.bio.slice(0, 300);
      }
    }

    const security = parsed.security;
    if (security && typeof security === 'object') {
      if (
        typeof security.sessionTimeoutMinutes === 'string' &&
        VALID_SESSION_TIMEOUTS.has(security.sessionTimeoutMinutes)
      ) {
        base.security.sessionTimeoutMinutes =
          security.sessionTimeoutMinutes as AdminSessionTimeoutValue;
      }
      if (typeof security.loginNotifications === 'boolean') {
        base.security.loginNotifications = security.loginNotifications;
      }
    }

    const contentReview =
      parsed.contentReview as Partial<AdminContentReviewSettings> | undefined;
    if (contentReview && typeof contentReview === 'object') {
      if (
        typeof contentReview.defaultContentStatus === 'string' &&
        VALID_CONTENT_STATUSES.has(contentReview.defaultContentStatus)
      ) {
        base.contentReview.defaultContentStatus =
          contentReview.defaultContentStatus as AdminDefaultContentStatus;
      }
      if (typeof contentReview.requireApprovalBeforePublishing === 'boolean') {
        base.contentReview.requireApprovalBeforePublishing =
          contentReview.requireApprovalBeforePublishing;
      }
      if (typeof contentReview.autoAssignReviews === 'boolean') {
        base.contentReview.autoAssignReviews = contentReview.autoAssignReviews;
      }
      if (
        contentReview.reviewReminderDays === null ||
        (typeof contentReview.reviewReminderDays === 'number' &&
          VALID_REMINDER_DAYS.has(contentReview.reviewReminderDays))
      ) {
        base.contentReview.reviewReminderDays =
          contentReview.reviewReminderDays;
      }
      if (
        typeof contentReview.defaultQuestionDifficulty === 'string' &&
        VALID_DIFFICULTIES.has(contentReview.defaultQuestionDifficulty)
      ) {
        base.contentReview.defaultQuestionDifficulty =
          contentReview.defaultQuestionDifficulty as AdminQuestionDifficulty;
      }
    }

    const notifications = parsed.notifications;
    if (notifications && typeof notifications === 'object') {
      if (typeof notifications.emailNotifications === 'boolean') {
        base.notifications.emailNotifications = notifications.emailNotifications;
      }
      if (typeof notifications.newContentSubmission === 'boolean') {
        base.notifications.newContentSubmission =
          notifications.newContentSubmission;
      }
      if (typeof notifications.reviewDecisionAlerts === 'boolean') {
        base.notifications.reviewDecisionAlerts =
          notifications.reviewDecisionAlerts;
      }
      if (typeof notifications.weeklySummary === 'boolean') {
        base.notifications.weeklySummary = notifications.weeklySummary;
      }
    }

    const appearance = parsed.appearance;
    if (appearance && typeof appearance === 'object') {
      if (
        typeof appearance.theme === 'string' &&
        VALID_THEMES.has(appearance.theme)
      ) {
        base.appearance.theme = appearance.theme as AdminSettings['appearance']['theme'];
      }
      if (typeof appearance.compactLayout === 'boolean') {
        base.appearance.compactLayout = appearance.compactLayout;
      }
    }

    if (typeof parsed.lastUpdatedAt === 'string') {
      base.lastUpdatedAt = parsed.lastUpdatedAt;
    }

    return base;
  } catch {
    return null;
  }
}

export function saveStoredAdminSettings(settings: AdminSettings): boolean {
  if (typeof window === 'undefined') return false;

  try {
    // Only persist non-sensitive Admin Panel UI preferences; never store passwords or auth secrets.
    const sanitized = sanitizeAdminSettings(settings);
    window.localStorage.setItem(
      ADMIN_SETTINGS_STORAGE_KEY,
      JSON.stringify(sanitized),
    );
    return true;
  } catch {
    return false;
  }
}
