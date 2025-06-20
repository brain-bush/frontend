import { BASE_WS_API_URL } from "@/shared/api";
import { joinPaths } from "@/shared/lib";
import type { UppercaseLetter } from "@/shared/types";

export const PROBLEM_REDUCER_API_PATH = "problemApi";

export const PROBLEM_API_PATH_BASE_SEGMENT = "problems" as const;

export const PROBLEM_API_PATHS = {
  PROBLEM: (contestId: string, problemLevel: UppercaseLetter) =>
    joinPaths(PROBLEM_API_PATH_BASE_SEGMENT, contestId, problemLevel),

  PROBLEMS_LIST: (contestId: string) =>
    joinPaths(PROBLEM_API_PATH_BASE_SEGMENT, contestId),

  SOLUTIONS: (contestId: string, problemLevel: UppercaseLetter) =>
    joinPaths(
      PROBLEM_API_PATH_BASE_SEGMENT,
      contestId,
      problemLevel,
      "solutions",
    ),

  CHECK_SOLUTION_WS: (contestId: string, problemLevel: UppercaseLetter) =>
    joinPaths(
      BASE_WS_API_URL,
      PROBLEM_API_PATH_BASE_SEGMENT,
      contestId,
      problemLevel,
      "check-solution",
    ),
} as const;

export const KEEP_UNUSED_DATA_FOR = {
  GLOBAL: 10 * 60, // 10 minutes
  PROBLEM: 30 * 60, // 30 minutes
  PROBLEMS_LIST: 30 * 60, // 30 minutes
};

export const PROBLEM_TAGS = {
  PROBLEM: "problem",
  PROBLEMS_LIST: "problemsList",
  PROBLEM_SOLUTIONS: "problemSolutions",
} as const;
