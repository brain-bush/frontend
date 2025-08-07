import type { ProblemIdParams } from './problemIdParams';
import type { ProblemSolution } from './problemSolution';

export type GetProblemRequest = ProblemIdParams;

export type GetProblemsListRequest = ProblemIdParams['contestId'];

export type GetProblemSolutionsRequest = ProblemIdParams;

export type CheckProblemSolutionRequest = Omit<
  ProblemSolution,
  'checkResult' | 'resourcesWasted'
> & {
  isRefreshed: boolean;
};
