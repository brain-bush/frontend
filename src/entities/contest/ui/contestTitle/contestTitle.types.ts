import type { TitleProps } from 'antd/es/typography/Title';

export type ContestTitleProps = TitleProps & {
  name: string;
  contestId: string | number;
};
