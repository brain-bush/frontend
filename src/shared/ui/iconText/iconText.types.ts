import type { FlexProps } from 'antd';

export interface IconTextProps extends Omit<FlexProps, 'children'> {
  icon: React.ReactNode;
  text: string;
  children?: React.ReactNode;
}
