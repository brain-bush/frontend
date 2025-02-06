'use client';

import type { UserActivityProps } from './userActivity.types';
import { Flex } from 'antd';
import { ActivityCalendar, ActivityStats } from '@/entities/user/';
import { useGetUserProfileQuery } from '../../api';
import { useProfileParams } from '../../hooks';

export const UserActivity = ({ className }: UserActivityProps) => {
  const { nickname } = useProfileParams();

  const { data, isSuccess } = useGetUserProfileQuery(nickname);

  if (!isSuccess || !data) return null;

  const {
    metrics: { activity },
  } = data;

  return (
    <Flex align="center" vertical gap={20} className={className}>
      <ActivityStats stats={activity} />
      <ActivityCalendar activities={activity.activities} />
    </Flex>
  );
};
