import type { TextProps } from 'antd/es/typography/Text';

export type TimerProps = TextProps & {
  start: Date;
  end: Date;
  onEnd?: VoidFunction;
};
