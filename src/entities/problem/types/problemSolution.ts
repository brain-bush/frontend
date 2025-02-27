import type { ProblemResources, ProblemSolutionCheckResult } from '../types';

export type ProblemSolution = {
  id: string;
  code: string;
  language: string;
  checkResult: ProblemSolutionCheckResult;
  resourcesWasted?: ProblemResources;
};
