import type {
  ProblemSolutionCheckResult,
  ProblemResources,
  Problem,
  ProblemForList,
  ProblemSolution,
} from "../types";

export type GetProblemResponse = Problem;

export type GetProblemsListResponse = ProblemForList[];

export type GetProblemSolutionsResponse = ProblemSolution[];

export type CheckProblemSolutionResponse = {
  result: ProblemSolutionCheckResult;
  resourcesWasted?: ProblemResources;
};
