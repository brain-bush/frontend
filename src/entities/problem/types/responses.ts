import type { ProblemSolutionCheckResult, ProblemResources } from '../types';

export type CheckProblemSolutionResponse = {
  result: ProblemSolutionCheckResult;
  resourcesWasted?: ProblemResources;
};
