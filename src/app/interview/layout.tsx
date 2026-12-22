import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getInterviewPageData} from '@/services/interviewService';

export default function InterviewLayout({children}: {children: ReactNode}) {
  const isMockData = IS_MOCK_DATA;
  const data = getInterviewPageData(isMockData);

  return (
    <AuthenticatedShell
      user={data.user}
      navigation={data.navigation}
      notifications={data.notifications}
      trackSummary={
        isMockData
          ? {
              label: 'Active Track',
              title: 'JavaScript Beginner',
              meta: `10 Sections · ${data.user.preferredLanguage ?? 'EN / Hinglish'}`,
            }
          : {
              label: 'Active Track',
              title: 'No track selected',
              meta: 'Connect data to begin',
            }
      }
    >
      {children}
    </AuthenticatedShell>
  );
}
