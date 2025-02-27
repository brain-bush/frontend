import { joinPaths } from '@/shared/lib';

export const PROBLEM_REDUCER_API_PATH = 'problemApi';

export const PROBLEM_API_PATH_BASE_SEGMENT = 'problems' as const;

export const PROBLEM_API_PATHS = {
  PROBLEM: {
    INDEX: (contestId: string, problemLevel: string) =>
      joinPaths(PROBLEM_API_PATH_BASE_SEGMENT, contestId, problemLevel),
    CHECK_SOLUTION: (contestId: string, problemLevel: string) =>
      joinPaths(
        PROBLEM_API_PATH_BASE_SEGMENT,
        contestId,
        problemLevel,
        'check-solution'
      ),
  },
} as const;
