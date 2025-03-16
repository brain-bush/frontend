import { Tabs } from 'antd';
import { tabsItems } from '../TabSelect/items';

export const ProblemTabsPanel = () => {
  return (
    <div
      style={{
        height: '100%',
        background: '#fff',
        borderRadius: '8px',
      }}>
      <Tabs
        defaultActiveKey={tabsItems![0].key ?? '1'}
        type="card"
        style={{ marginBottom: 32 }}
        items={tabsItems}
      />
    </div>
  );
};
