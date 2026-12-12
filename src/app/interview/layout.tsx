import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {getInterviewPageData} from '@/services/interviewService';

export default function InterviewLayout({children}: {children: ReactNode}) {
  const data = getInterviewPageData();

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
