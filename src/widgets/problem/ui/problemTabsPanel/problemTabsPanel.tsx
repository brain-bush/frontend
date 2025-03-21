import { Tabs } from 'antd';
import { tabsItems } from '../tabSelect/items';
import styles from './problemTabsPanel.module.scss';

export const ProblemTabsPanel = () => {
  return (
    <div className={styles.container}>
      <Tabs
        className={styles.tabs}
        defaultActiveKey={tabsItems![0].key ?? '1'}
        type="card"
        items={tabsItems}
      />
    </div>
  );
};
