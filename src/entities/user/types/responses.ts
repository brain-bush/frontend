import type { UserMetrics } from './metrics';
import type { User } from './user';

export type GetUserProfileResponse = {
  user: User;
  metrics: UserMetrics;
};
