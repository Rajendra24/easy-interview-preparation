import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getRevisionPageData} from '@/services/revisionService';

export default function RevisionLayout({children}: {children: ReactNode}) {
  const data = getRevisionPageData();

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
