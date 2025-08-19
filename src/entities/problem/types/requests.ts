import type { ProblemIdParams } from './problemIdParams';
import type { ProblemSolution } from './problemSolution';

export type GetProblemRequest = ProblemIdParams;

export type GetProblemsListRequest = ProblemIdParams['contestId'];

export type GetProblemSolutionsRequest = ProblemIdParams;

export type CheckProblemSolutionRequest = Pick<
  ProblemSolution,
  'contestId' | 'level' | 'code' | 'languageId' | 'date'
> & {
  isRefreshed: boolean;
};
