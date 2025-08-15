import type { DefaultProps } from '../types';
import { ConfigProvider } from 'antd';

export const SecondaryButtonConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Button: {
            defaultBg: '',
            defaultHoverBg: '',
            defaultActiveBg: '',
            defaultColor: '',
            defaultHoverColor: '',
            defaultActiveColor: '',
            defaultHoverBorderColor: '',
            defaultBorderColor: '',
            defaultActiveBorderColor: '',
          },
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
