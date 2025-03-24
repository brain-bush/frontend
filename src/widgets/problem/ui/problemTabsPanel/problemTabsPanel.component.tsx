import { Tabs } from 'antd';
import { tabsItems } from './constants';
import { ProblemTabsPanelConfigProvider } from './problemTabsPanel.providers';
import styles from './problemTabsPanel.module.scss';

export const ProblemTabsPanel = () => {
  return (
    <div className={styles.container}>
      <ProblemTabsPanelConfigProvider>
        <div className={styles.tabBarBg} />
        <Tabs
          defaultActiveKey={tabsItems![0].key}
          type="card"
          items={tabsItems}
        />
      </ProblemTabsPanelConfigProvider>
    </div>
  );
};
