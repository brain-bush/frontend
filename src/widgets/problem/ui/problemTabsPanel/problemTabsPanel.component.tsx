import { Tabs } from 'antd';
import { tabsItems } from './constants';
import styles from './problemTabsPanel.module.scss';
import { ProblemTabsPanelConfigProvider } from './problemTabsPanel.providers';

export const ProblemTabsPanel = () => {
  return (
    <div className={styles.container}>
      <ProblemTabsPanelConfigProvider>
        <div className={styles.tabsBg}></div>
        <Tabs
          defaultActiveKey={tabsItems![0].key}
          type="card"
          items={tabsItems}
        />
      </ProblemTabsPanelConfigProvider>
    </div>
  );
};
