import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getPracticePageData} from '@/services/practiceService';

export default function PracticeLayout({children}: {children: ReactNode}) {
  const data = getPracticePageData();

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
