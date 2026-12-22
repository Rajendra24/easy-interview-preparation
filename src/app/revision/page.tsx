import type {Metadata} from 'next';
import {RevisionView} from '@/components/revision/RevisionView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getRevisionPageData} from '@/services/revisionService';

export const metadata: Metadata = {
  title: 'Quick Revision & Weak Areas | Easy Interview Preparation',
  description:
    'Revise important JavaScript Beginner concepts, strengthen weak areas based on practice performance, and prepare faster for interviews.',
};

export default function RevisionPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getRevisionPageData(isMockData);
  return <RevisionView data={data} isMockData={isMockData} />;
}
