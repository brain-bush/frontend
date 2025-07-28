'use client';

import { TabBar } from '@/shared/ui';
import { useTabSearchParam } from '@/shared/hooks';
import { CONTESTS_SEARCH_PARAMS, CONTESTS_TABS } from '@/entities/contest';
import { useContestsTabsItems } from '@/features/contest';
import { ContestsTabItemContainer } from './ui';

export const ContestsTabsPanel = () => {
  const { activeTab, handleTabChange } = useTabSearchParam(
    CONTESTS_SEARCH_PARAMS.tab,
    CONTESTS_TABS.AVAILABLE.key
  );

  const contestsTabsItems = useContestsTabsItems({
    TabContainer: ContestsTabItemContainer,
  });

  return (
    <TabBar
      activeKey={activeTab}
      onChange={handleTabChange}
      items={contestsTabsItems}
    />
  );
};
