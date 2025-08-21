import type { DefaultProps } from '../../types';
import { ConfigProvider } from 'antd';

export const SuccessStickerConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorText: '#52c41a',
        },
        components: {},
      }}>
      {children}
    </ConfigProvider>
  );
};
