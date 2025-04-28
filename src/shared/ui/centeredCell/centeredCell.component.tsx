import type { CenteredCellProps } from './centeredCell.types';
import { Flex } from 'antd';

export const CenteredCell = ({ children, ...props }: CenteredCellProps) => {
  return (
    <Flex align="center" justify="center" {...props}>
      {children}
    </Flex>
  );
};
