import type { DefaultProps } from '@/shared/types';
import { ConfigProvider } from 'antd';

export const BackToContestLinkConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider theme={{ token: { fontSize: 16 } }}>
      {children}
    </ConfigProvider>
  );
};
