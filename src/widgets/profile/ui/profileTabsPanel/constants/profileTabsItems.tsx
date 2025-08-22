import { PROFILE_TABS } from '@/features/profile';
import type { TabsProps } from 'antd';
import { ProfileContestsList } from '../../profileContestsList';
import { ProfileProblemsList } from '../../profileProblemsList';

export const profileTabsItems: TabsProps['items'] = [
  {
    ...PROFILE_TABS.CONTESTS,
    children: <ProfileContestsList />,
  },
  {
    ...PROFILE_TABS.PROBLEMS,
    children: <ProfileProblemsList />,
  },
];
