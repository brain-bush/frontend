import type { FlexProps } from 'antd';

export type IconTextProps = Omit<FlexProps, 'children'> & {
  icon: React.ReactNode;
  text: string;
  children?: React.ReactNode;
};
