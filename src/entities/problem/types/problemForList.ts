import type { ProblemDifficulty } from './problemDifficulty';
import type { ProblemIdParams } from './problemIdParams';

export type ProblemForList = ProblemIdParams & {
  name: string;
  difficulty: ProblemDifficulty;
  isSolved: boolean;
};
