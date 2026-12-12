import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getProgressPageData} from '@/services/progressService';

export default function ProgressLayout({children}: {children: ReactNode}) {
  const data = getProgressPageData();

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
