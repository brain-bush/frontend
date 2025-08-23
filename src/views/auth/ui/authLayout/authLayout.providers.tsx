import type { DefaultProps } from '@/shared/types';
import { ConfigProvider } from 'antd';

export const AuthLayoutConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 24,
          fontSizeHeading2: 40,
        },
        components: {
          Layout: {
            headerBg: 'var(--neutral-0)',
            bodyBg: 'var(--neutral-0)',
            footerBg: 'var(--blue-0)',
            footerPadding: 24,
          },
          Input: {
            paddingBlock: 20,
            paddingInline: 24,
          },
        },
      }}>
      {children}
    </ConfigProvider>
  );
};
