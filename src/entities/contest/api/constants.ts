import { joinPaths } from '@/shared/lib';

export const CONTESTS_REDUCER_API_PATH = 'contestApi';

export const CONTESTS_API_PATH_BASE_SEGMENT = 'contests';

export const CONTESTS_API_PATHS = {
  CONTESTS: {
    AVAILABLE: joinPaths(CONTESTS_API_PATH_BASE_SEGMENT, 'available'),
    COMPLETED: joinPaths(CONTESTS_API_PATH_BASE_SEGMENT, 'completed'),
  },
  CONTEST: {
    INDEX: (contestId: string) =>
      joinPaths(CONTESTS_API_PATH_BASE_SEGMENT, contestId),
    PROBLEM: {
      INDEX: (contestId: string, problemLevel: string) =>
        joinPaths(CONTESTS_API_PATH_BASE_SEGMENT, contestId, problemLevel),
    },
    CHECK_SOLUTION: (contestId: string, problemLevel: string) =>
      joinPaths(
        CONTESTS_API_PATH_BASE_SEGMENT,
        contestId,
        problemLevel,
        'check-solution'
      ),
  },
} as const;
