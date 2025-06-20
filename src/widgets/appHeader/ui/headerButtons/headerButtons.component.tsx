import type { HeaderButtonsProps } from './headerButtons.types';
import { ProfileLink } from '@/features/profile';
import { NoticesDropdown } from '@/features/notice';
import { Flex } from 'antd';

export const HeaderButtons = ({ ...props }: HeaderButtonsProps) => {
  return (
    <Flex gap="large" align="center" {...props}>
      <NoticesDropdown />
      <ProfileLink />
    </Flex>
  );
};
