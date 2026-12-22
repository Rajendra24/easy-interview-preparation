import type {Metadata} from 'next';
import {SettingsView} from '@/components/settings/SettingsView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getSettingsPageData} from '@/services/settingsService';

export const metadata: Metadata = {
  title: 'Settings | Easy Interview Preparation',
  description:
    'Personalize your app theme, learning language, date format, notifications, privacy, and account preferences.',
};

export default function SettingsPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getSettingsPageData(isMockData);
  return <SettingsView data={data} isMockData={isMockData} />;
}
