import type { HeaderButtonsProps } from './headerButtons.types';
import { ProfileLink } from '@/features/profile';
import { NoticesDropdown } from '@/features/notice';
import { ThemeSwitcher } from '@/shared/ui';
import { Flex } from 'antd';

export const HeaderButtons = ({ ...props }: HeaderButtonsProps) => {
  return (
    <Flex gap="40px" align="center">
      <ThemeSwitcher />
      <Flex gap="large" align="center" {...props}>
        <NoticesDropdown />
        <ProfileLink />
      </Flex>
    </Flex>
  );
};
