import type {Metadata} from 'next';
import {SettingsView} from '@/components/settings/SettingsView';
import {getSettingsPageData} from '@/services/settingsService';

export const metadata: Metadata = {
  title: 'Settings | Easy Interview Preparation',
  description:
    'Personalize your app theme, learning language, date format, notifications, privacy, and account preferences.',
};

export default function SettingsPage() {
  const data = getSettingsPageData();
  return <SettingsView data={data} />;
}
