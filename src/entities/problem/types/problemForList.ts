import type { ISODate } from '@/shared/types';
import type { ProblemDifficulty } from './problemDifficulty';
import type { ProblemIdParams } from './problemIdParams';
import type { ProblemSolutionCheckResult } from './problemSolutionCheckResult';

export type ProblemForList = ProblemIdParams & {
  name: string;
  difficulty: ProblemDifficulty;
  isSolved: boolean;
  userStats?: {
    bestCheckResult?: ProblemSolutionCheckResult;
    solvedAt?: ISODate;
  };
};
