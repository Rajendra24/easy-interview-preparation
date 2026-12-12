import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getSettingsPageData} from '@/services/settingsService';

export default function SettingsLayout({children}: {children: ReactNode}) {
  const data = getSettingsPageData();

  return (
    <AuthenticatedShell
      user={data.user}
      navigation={data.navigation}
      notifications={data.notifications}
      trackSummary={{
        label: 'Active Track',
        title: 'JavaScript Beginner',
        meta: `10 Sections · ${data.user.preferredLanguage ?? 'EN / Hinglish'}`,
      }}
    >
      {children}
    </AuthenticatedShell>
  );
}
