import type { ProblemForList } from '@/entities/problem';
import type { ContestForList } from '../types';

export type Contest = ContestForList & {
  problems: ProblemForList[];
  // здесь будут еще поля
};
