'use client';

import type { UserActivityProps } from './userActivity.types';
import { Flex } from 'antd';
import { ActivityCalendar, ActivityStats } from '@/entities/user/';
import { useGetUserProfileQuery } from '../../api';
import { useProfileParams } from '../../hooks';
import styles from './userActivity.module.scss';
import { cn } from '@/shared/lib';

export const UserActivity = ({ className }: UserActivityProps) => {
  const { nickname } = useProfileParams();

  const { data, isSuccess } = useGetUserProfileQuery(nickname);

  if (!isSuccess || !data) return null;

  const {
    metrics: { activity },
  } = data;

  const stats = {
    maxSeries: activity.maxSeries,
    totalSent: activity.totalSent,
    totalActiveDays: activity.totalActiveDays,
  };

  return (
    <Flex
      align="center"
      vertical
      gap={20}
      className={cn(styles.container, className)}>
      <ActivityStats stats={stats} />
      <ActivityCalendar activities={activity.activities} />
    </Flex>
  );
};
