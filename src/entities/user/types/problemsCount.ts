import type { ProblemsProgress } from './problemsProgress';

export type ProblemsCount = {
  total: number;
  totalSolved: number;
  attempts: number;
  easy: ProblemsProgress;
  medium: ProblemsProgress;
  hard: ProblemsProgress;
};
