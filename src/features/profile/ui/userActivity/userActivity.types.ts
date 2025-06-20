import type { Activity } from '@/entities/user';
import type { DefaultProps } from '@/shared/types';

export type UserActivityProps = DefaultProps & {
  activity: Activity;
};
