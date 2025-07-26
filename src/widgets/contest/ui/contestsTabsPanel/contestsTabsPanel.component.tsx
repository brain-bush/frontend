'use client';

import { TabBar } from '@/shared/ui';
import { contestsTabsItems } from './constants/index';
import { useContetsTabSearchParam } from '@/entities/contest';

export const ContestsTabsPanel = () => {
  const { activeTab, handleTabChange } = useContetsTabSearchParam();

  return (
    <TabBar
      activeKey={activeTab}
      onChange={handleTabChange}
      items={contestsTabsItems}
    />
  );
};
