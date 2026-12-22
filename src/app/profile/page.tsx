import type {Metadata} from 'next';
import {ProfileView} from '@/components/profile/ProfileView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getProfilePageData} from '@/services/profileService';

export const metadata: Metadata = {
  title: 'My Profile | Easy Interview Preparation',
  description:
    'Manage your account details, review JavaScript Beginner learning progress and achievements, and update study preferences.',
};

export default function ProfilePage() {
  const isMockData = IS_MOCK_DATA;
  const data = getProfilePageData(isMockData);
  return <ProfileView data={data} isMockData={isMockData} />;
}
