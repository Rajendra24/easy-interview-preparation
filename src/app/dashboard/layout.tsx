import type {ReactNode} from 'react';
import {DashboardShell} from '@/components/dashboard/DashboardShell';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getDashboardData} from '@/services/dashboardService';

export default function DashboardLayout({children}: {children: ReactNode}) {
  const isMockData = IS_MOCK_DATA;
  const data = getDashboardData(isMockData);

  return (
    <DashboardShell
      user={data.user}
      navigation={data.navigation}
      notifications={data.notifications}
    >
      {children}
    </DashboardShell>
  );
}
