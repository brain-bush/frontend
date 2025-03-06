import type { ProblemIdParams } from './problemIdParams';

export type ProblemForList = ProblemIdParams & {
  name: string;
  difficulty: number;
  isSolved: boolean;
};
