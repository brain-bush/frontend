'use client';

import { TabBar } from '@/shared/ui';
import { useTabSearchParam } from '@/shared/hooks';
import {
  PROFILE_SEARCH_PARAMS,
  PROFILE_TABS,
  useIsCurrentUser,
} from '@/features/profile';
import { profileTabsItems } from './constants';

export const ProfileTabsPanel = () => {
  const { activeTab, handleTabChange } = useTabSearchParam(
    PROFILE_SEARCH_PARAMS.tab,
    PROFILE_TABS.CONTESTS.key
  );

  const isCurrentUser = useIsCurrentUser();
  if (!isCurrentUser) return null;

  return (
    <TabBar
      activeKey={activeTab}
      onChange={handleTabChange}
      items={profileTabsItems}
    />
  );
};
