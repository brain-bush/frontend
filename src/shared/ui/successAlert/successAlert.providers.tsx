import type { DefaultProps } from '../../types';
import { ConfigProvider } from 'antd';

export const SuccessAlertConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorText: '#52c41a',
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
