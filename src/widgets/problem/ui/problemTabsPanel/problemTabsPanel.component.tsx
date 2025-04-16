'use client';

import { Tabs } from 'antd';
import { tabsItems } from './constants';
import { ProblemTabsPanelConfigProvider } from './problemTabsPanel.providers';
import { useProblemTabSearchParam } from './hooks';
import styles from './problemTabsPanel.module.scss';

export const ProblemTabsPanel = () => {
  const { activeTab, handleTabChange } = useProblemTabSearchParam();

  return (
    <div className={styles.container}>
      <ProblemTabsPanelConfigProvider>
        <div className={styles.tabBarBg} />
        <Tabs
          activeKey={activeTab}
          onChange={handleTabChange}
          type="card"
          items={tabsItems}
        />
      </ProblemTabsPanelConfigProvider>
    </div>
  );
};
