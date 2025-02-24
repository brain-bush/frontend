import type { DefaultProps } from '../../types';

export type GeneralLayoutProps = DefaultProps & {
  sider?: React.ReactNode;
  siderType?: 'left' | 'right';
  width?: 'xl-2' | 'xl';
};
