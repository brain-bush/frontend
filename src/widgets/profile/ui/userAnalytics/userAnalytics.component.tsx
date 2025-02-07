import { Flex } from 'antd';
import type { UserAnalyticsProps } from './userAnalytics.types';
import { UserActivity } from '@/features/profile';

export const UserAnalytics = ({ className }: UserAnalyticsProps) => {
  return (
    <Flex vertical align="center" className={className}>
      <UserActivity />
    </Flex>
  );
};
