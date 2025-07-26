'use client';

import { TabBar } from '@/shared/ui';
import { contestsTabsItems } from './constants/index';
import { useTabSearchParam } from '@/shared/hooks';
import { CONTESTS_SEARCH_PARAMS, CONTESTS_TABS } from '@/entities/contest';

export const ContestsTabsPanel = () => {
  const { activeTab, handleTabChange } = useTabSearchParam(
    CONTESTS_SEARCH_PARAMS.tab,
    CONTESTS_TABS.AVAILABLE.key
  );

  return (
    <TabBar
      activeKey={activeTab}
      onChange={handleTabChange}
      items={contestsTabsItems}
    />
  );
};
