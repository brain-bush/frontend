import type { HeaderButtonsProps } from './headerButtons.types';
import { ProfileLink } from '@/features/profile';
import { Flex } from 'antd';

export const HeaderButtons = ({ ...props }: HeaderButtonsProps) => {
  return (
    <Flex gap="large" align="center" {...props}>
      <ProfileLink />
    </Flex>
  );
};
