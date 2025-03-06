import { joinPaths } from '@/shared/lib';

export const CONTEST_REDUCER_API_PATH = 'contestApi';

export const CONTEST_API_PATH_BASE_SEGMENT = 'contests' as const;

export const CONTEST_API_PATHS = {
  CONTESTS_LIST: CONTEST_API_PATH_BASE_SEGMENT,
  CONTEST: {
    INDEX: (contestId: string) =>
      joinPaths(CONTEST_API_PATH_BASE_SEGMENT, contestId),
    REGISTER_USER: (contestId: string) =>
      joinPaths(CONTEST_API_PATH_BASE_SEGMENT, contestId, 'register-user'),
  },
} as const;

export const KEEP_UNUSED_DATA_FOR = {
  GLOBAL: 10 * 60, // 10 minutes
  CONTEST: 60 * 60, // 60 minutes
};

export const CONTEST_TAGS = {
  CONTEST: 'contest',
  CONTESTS_LIST: 'constestsList',
} as const;
