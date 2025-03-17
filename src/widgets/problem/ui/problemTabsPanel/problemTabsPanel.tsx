import { Tabs } from 'antd';
import { tabsItems } from '../tabSelect1/items';
import styles from './problemTabsPanel.module.scss';

export const ProblemTabsPanel = () => {
  return (
    <div className={styles.container}>
      <Tabs
        defaultActiveKey={tabsItems![0].key ?? '1'}
        type="card"
        style={{ marginBottom: 32 }}
        items={tabsItems}
      />
    </div>
  );
};
