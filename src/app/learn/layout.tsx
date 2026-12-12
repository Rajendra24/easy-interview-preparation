import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getLearnPageData} from '@/services/learnService';

export default function LearnLayout({children}: {children: ReactNode}) {
  const data = getLearnPageData();

  return (
    <AuthenticatedShell
      user={data.user}
      navigation={data.navigation}
      notifications={data.notifications}
      trackSummary={{
        label: 'Active Track',
        title: `${data.subject.subjectName} Beginner`,
        meta: `${data.subject.totalSections} Sections · ${data.user.preferredLanguage ?? 'EN / Hinglish'}`,
      }}
    >
      {children}
    </AuthenticatedShell>
  );
}
