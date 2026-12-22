'use client';

import type {AdminDashboardData} from '@/types/admin';
import {AdminContentOverviewCard} from './AdminContentOverviewCard';
import {AdminContentStatusCard} from './AdminContentStatusCard';
import {AdminQuickActions} from './AdminQuickActions';
import {AdminRecentActivityCard} from './AdminRecentActivityCard';
import {AdminStatsGrid} from './AdminStatsGrid';
import {AdminWelcomeBanner} from './AdminWelcomeBanner';
import {useAdminWorkspace} from './AdminWorkspaceContext';

interface AdminDashboardViewProps {
  data: AdminDashboardData;
}

export function AdminDashboardView({data}: AdminDashboardViewProps) {
  const {notify} = useAdminWorkspace();

  return (
    <div className="flex flex-col gap-6">
      <AdminWelcomeBanner
        heading={data.welcome.heading}
        description={data.welcome.description}
        backgroundImage={data.welcome.backgroundImage}
      />

      <AdminStatsGrid
        metrics={data.metrics}
        onMetricSelect={(metric) =>
          notify(
            `${metric.label} (${metric.href}) is scheduled for the next Admin UI phase.`,
          )
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <AdminQuickActions
            actions={data.quickActions}
            onActionSelect={(action) =>
              notify(
                `${action.label} (${action.href}) is scheduled for the next Admin UI phase.`,
              )
            }
          />
        </div>

        <div className="lg:col-span-6">
          <AdminContentStatusCard
            items={data.contentStatusItems}
            onStatusSelect={(status) =>
              notify(
                `${status.label} filter (${status.href}) is scheduled for the Review & Publish UI phase.`,
              )
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <AdminRecentActivityCard
            items={data.recentActivity}
            onActivitySelect={(activity) =>
              notify(
                `Opening "${activity.title}" (${activity.href}) is scheduled for the next Admin UI phase.`,
              )
            }
            onViewAll={() =>
              notify(
                'Full activity log (/admin/import/history) is scheduled for a later Admin UI phase.',
              )
            }
          />
        </div>

        <div className="lg:col-span-6">
          <AdminContentOverviewCard
            items={data.catalogDistribution}
            onItemSelect={(item) =>
              notify(
                `${item.label} catalog view (${item.href}) is scheduled for the next Admin UI phase.`,
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
