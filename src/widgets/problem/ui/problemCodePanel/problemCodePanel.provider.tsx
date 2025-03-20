import type { DefaultProps } from '@/shared/types';
import { ConfigProvider } from 'antd';

export const ProblemCodePanelConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {},
        components: {
          Button: {
            colorPrimary: '#555555',
          },
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
