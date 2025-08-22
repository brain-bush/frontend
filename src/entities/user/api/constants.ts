import { joinPaths } from '@/shared/lib';

export const USER_REDUCER_API_PATH = 'userApi';

export const USER_API_PATH_BASE_SEGMENT = 'users';

export const NTOICES_API_PATH_BASE_SEGMENT = 'notices';

export const USER_TAGS = {
  USERS: 'users',
  NOTICES: 'userNotices',
  PROBLEMS: 'userProblems',
  CONTESTS: 'userContests',
} as const;

export const USER_API_PATHS = {
  NOTICES: {
    INDEX: joinPaths(NTOICES_API_PATH_BASE_SEGMENT),
    READ: joinPaths(NTOICES_API_PATH_BASE_SEGMENT, 'read'),
  },
} as const;

export const KEEP_UNUSED_DATA_FOR = 10 * 60; // 10 minutes
