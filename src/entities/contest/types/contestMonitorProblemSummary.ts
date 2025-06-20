import type { UppercaseLetter } from '@/shared/types';

export type ContestMonitorProblemSummary = {
  level: UppercaseLetter;
  solvers: number;
  attempters: number;
};
