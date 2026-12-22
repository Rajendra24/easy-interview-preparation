import type {Metadata} from 'next';
import {LearnView} from '@/components/learn/LearnView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getLearnPageData} from '@/services/learnService';

export const metadata: Metadata = {
  title: 'Learn JavaScript | Easy Interview Preparation',
  description:
    'Build your JavaScript skills step by step with a structured 10-section Beginner curriculum, English/Hinglish support, and section-based doubt assistance.',
};

export default function LearnPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getLearnPageData(isMockData);
  return <LearnView data={data} />;
}
