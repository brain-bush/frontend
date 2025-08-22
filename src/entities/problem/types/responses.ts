import type { Problem, ProblemForList, ProblemSolution } from '../types';

export type GetProblemResponse = Problem;

export type GetProblemsListResponse = ProblemForList[];

export type GetProblemSolutionsResponse = ProblemSolution[];

export type CheckProblemSolutionResponse = Pick<
  ProblemSolution,
  'result' | 'tests'
>;
