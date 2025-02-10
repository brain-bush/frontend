import type { DefaultProps } from '@/shared/types';
import { ConfigProvider } from 'antd';

export const UserInfoConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {},
        components: {
          Button: {
            defaultBg: '#757575',
            defaultHoverBg: '#757575',
            defaultActiveBg: '#757575',
            defaultColor: '#fff',
            defaultHoverColor: '#fff',
            defaultActiveColor: '#fff',
            defaultHoverBorderColor: 'none',
            defaultActiveBorderColor: 'none',
            colorTextDisabled: '#a6a5a8',
          },
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
