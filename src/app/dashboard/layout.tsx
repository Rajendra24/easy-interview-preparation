import type {ReactNode} from 'react';
import {DashboardShell} from '@/components/dashboard/DashboardShell';
import {getDashboardData} from '@/services/dashboardService';

export default function DashboardLayout({children}: {children: ReactNode}) {
  const data = getDashboardData();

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
