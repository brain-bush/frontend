import { USER_API_PATH_BASE_SEGMENT } from '@/entities/user';
import { joinPaths } from '@/shared/lib';

export const USER_PROFILE_API_PATHS = {
  PROFILE: (nickname: string) =>
    joinPaths(USER_API_PATH_BASE_SEGMENT, 'profile', nickname),
  CONTESTS: joinPaths(USER_API_PATH_BASE_SEGMENT, 'contests'),
  PROBLEMS: joinPaths(USER_API_PATH_BASE_SEGMENT, 'problems'),
} as const;
