import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getProgressPageData} from '@/services/progressService';

export default function ProgressLayout({children}: {children: ReactNode}) {
  const isMockData = IS_MOCK_DATA;
  const data = getProgressPageData(isMockData);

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
