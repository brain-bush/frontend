import type { ContestForList } from '@/entities/contest';
import type { ProblemForList } from '@/entities/problem';
import type { UserMetrics } from '@/entities/user';
import type { User } from '@/entities/user';

export type GetUserProfileResponse = {
  user: User;
  metrics: UserMetrics;
};

export type GetUserContestsResponse = ContestForList[];

export type GetUserProblemsResponse = ProblemForList[];
