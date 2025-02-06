import type { UserMetrics } from './metrics';
import type { User } from '@/entities/user';

export type GetUserProfileResponse = {
  user: User;
  metrics: UserMetrics;
};
