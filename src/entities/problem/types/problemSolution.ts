import type { ISODate } from '@/shared/types';
import type {
  ProblemIdParams,
  ProblemResources,
  ProblemSolutionCheckResult,
} from '../types';

export type ProblemSolution = ProblemIdParams & {
  date: ISODate;
  code: string;
  language: string;
  checkResult: ProblemSolutionCheckResult;
  resourcesWasted?: ProblemResources;
};
