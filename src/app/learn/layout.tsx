import type {ReactNode} from 'react';
import {AuthenticatedShell} from '@/components/layout';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getLearnPageData} from '@/services/learnService';

export default function LearnLayout({children}: {children: ReactNode}) {
  const isMockData = IS_MOCK_DATA;
  const data = getLearnPageData(isMockData);

  return (
    <AuthenticatedShell
      user={data.user}
      navigation={data.navigation}
      notifications={data.notifications}
      trackSummary={
        data.subject
          ? {
              label: 'Active Track',
              title: `${data.subject.subjectName} Beginner`,
              meta: `${data.subject.totalSections} Sections · ${data.user.preferredLanguage ?? 'EN / Hinglish'}`,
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
