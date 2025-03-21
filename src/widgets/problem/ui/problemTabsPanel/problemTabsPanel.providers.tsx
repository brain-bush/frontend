import type { DefaultProps } from '@/shared/types';
import { ConfigProvider } from 'antd';

export const ProblemTabsPanelConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Tabs: {
            horizontalMargin: '0',
            cardBg: '#ededed',
            itemColor: '#555',
            itemSelectedColor: '#555',
            itemHoverColor: '#555',
            itemActiveColor: '#555',
          },
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
