import type { DefaultProps } from '../../types';

export type GeneralLayoutProps = DefaultProps & {
  sider?: {
    toRender?: React.ReactNode;
    type?: 'left' | 'right';
  };
  width?: 'xxl' | 'xl' | 'full';
};
